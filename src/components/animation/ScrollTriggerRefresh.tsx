'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Keeps scroll reveal positions in step with the real page height.
 *
 * The footer stays mounted between pages, so its reveal positions were measured on the
 * previous page. Images, fonts and carousels also change the height after load. Without a
 * refresh, some footer sections wait for a scroll position that no longer exists and stay
 * hidden until the page is reloaded.
 */
const ScrollTriggerRefresh = () => {
  const pathname = usePathname();

  // new page: measure again once it has rendered and settled
  useEffect(() => {
    const timers = [50, 400, 1200].map((ms) => window.setTimeout(() => ScrollTrigger.refresh(), ms));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [pathname]);

  // page height changes (images, fonts, accordions): measure again, debounced
  useEffect(() => {
    let timer = 0;
    let lastHeight = document.documentElement.scrollHeight;

    const refresh = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };

    const observer = new ResizeObserver(() => {
      const height = document.documentElement.scrollHeight;
      if (Math.abs(height - lastHeight) < 2) return;
      lastHeight = height;
      refresh();
    });
    observer.observe(document.body);

    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh).catch(() => undefined);

    return () => {
      observer.disconnect();
      window.removeEventListener('load', refresh);
      window.clearTimeout(timer);
    };
  }, []);

  return null;
};

export default ScrollTriggerRefresh;
