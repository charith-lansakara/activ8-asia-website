'use client';
import { ReactLenis, useLenis } from 'lenis/react';
import { usePathname } from 'next/navigation';
import { ReactNode, useEffect, useRef } from 'react';

interface SmoothScrollingProps {
  children: ReactNode;
}

type LenisInstance = ReturnType<typeof useLenis>;

/** clears the fixed navbar */
const HASH_OFFSET = -110;

const getHashTarget = (hash: string): HTMLElement | null => {
  try {
    return document.getElementById(decodeURIComponent(hash.replace(/^#/, '')));
  } catch {
    return null;
  }
};

/** scroll to #id once it exists (the new page may still be rendering), retrying for ~1s */
const scrollToHash = (hash: string, lenis: LenisInstance, attempt = 0) => {
  const target = getHashTarget(hash);
  if (!target) {
    if (attempt < 20) window.setTimeout(() => scrollToHash(hash, lenis, attempt + 1), 50);
    return;
  }
  window.requestAnimationFrame(() => {
    if (lenis) lenis.scrollTo(target, { offset: HASH_OFFSET });
    else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
};

const SmoothScrollProvider = ({ children }: Readonly<SmoothScrollingProps>) => {
  const pathname = usePathname();
  const previousPathnameRef = useRef<string>(pathname);
  const isInitialRender = useRef(true);

  const lenis = useLenis();

  useEffect(() => {
    const changedPage = !isInitialRender.current && previousPathnameRef.current !== pathname;
    const hash = typeof window !== 'undefined' ? window.location.hash : '';

    if (hash) {
      // arrived with a #section (e.g. footer office links): go there instead of the top
      if (changedPage) lenis?.scrollTo(0, { immediate: true });
      scrollToHash(hash, lenis);
    } else if (changedPage) {
      // Only scroll to top if pathname actually changed (navigation), not on initial render or reload
      lenis?.scrollTo(0, { immediate: true });
    }

    // Update refs
    previousPathnameRef.current = pathname;
    isInitialRender.current = false;
  }, [pathname, lenis]);

  useEffect(() => {
    // same-page links to a #section (Next.js Link doesn't hand these to Lenis)
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
      if (!anchor || anchor.target === '_blank' || anchor.classList.contains('lenis-scroll-to')) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || !url.hash) return;
      const samePage = url.pathname.replace(/\/$/, '') === window.location.pathname.replace(/\/$/, '');
      if (!samePage || !getHashTarget(url.hash)) return;
      e.preventDefault();
      window.history.pushState(null, '', url.hash);
      scrollToHash(url.hash, lenis);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [lenis]);

  useEffect(() => {
    if (!lenis) {
      return;
    }

    const handleClick = (ele: Element) => {
      lenis.scrollTo(ele.getAttribute('href') ?? '', {
        offset: -100,
      });
    };

    const elements = document.querySelectorAll('.lenis-scroll-to');
    const clickHandler = (e: Event) => handleClick(e.target as Element);

    elements.forEach((ele) => {
      ele.addEventListener('click', clickHandler);
    });

    return () => {
      elements.forEach((ele) => {
        ele.removeEventListener('click', clickHandler);
      });
    };
  }, [lenis, pathname]);

  return (
    <ReactLenis root options={{ duration: 1.1 }}>
      {children}
    </ReactLenis>
  );
};

export default SmoothScrollProvider;
