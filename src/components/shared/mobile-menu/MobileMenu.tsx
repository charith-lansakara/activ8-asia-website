'use client';

import { useMobileMenuContext } from '@/context/MobileMenuContext';
import { cn } from '@/utils/cn';
import mainLogo from '@public/images/shared/light-logo.png';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MouseEvent, useEffect, useRef, useState } from 'react';
import ThemeToggle from '../theme/ThemeToggle';
import type { NavIconKey } from '../navbar/data';
import NavIcon from '../navbar/NavIcon';
import MenuCloseButton from './MenuCloseButton';
import MobileMenuAccordion from './MobileMenuItem';

/* ------------------------------------------------------------------ */
/* Types (optional fields keep older menu data working)               */
/* ------------------------------------------------------------------ */

export interface MobileMenuItem {
  id: string;
  label: string;
  href: string;
  description?: string;
  icon?: NavIconKey;
  /** Nested links, e.g. a solution pillar and its services */
  children?: MobileMenuItem[];
}

export interface MobileMenuSection {
  id: string;
  title: string;
  icon?: NavIconKey;
  items: MobileMenuItem[];
}

export interface MobileMenuGroup {
  id: string;
  title: string;
  submenu: MobileMenuItem[];
  icon?: NavIconKey;
  description?: string;
  /** Hub page for the whole group, shown as an "Explore" link */
  href?: string;
  hrefLabel?: string;
  /** Grouped rendering (e.g. industries by sector). Falls back to `submenu`. */
  sections?: MobileMenuSection[];
  /** Word used for nested counts, e.g. "4 industries" (default "services") */
  childNoun?: string;
}

/** Link click handler: closes the menu and handles same-page #anchors */
type NavHandler = (e?: MouseEvent<HTMLAnchorElement>) => void;

interface MobileMenuProps {
  menuData: MobileMenuGroup[];
  cta?: { label: string; href: string };
}

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

const MOBILE_KEYFRAMES = `@keyframes a8MobIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}`;
const stagger = (i: number) => ({ animation: `a8MobIn .45s cubic-bezier(.22,1,.36,1) ${120 + i * 60}ms both` });

const normalize = (href: string) => href.split(/[?#]/)[0].replace(/\/+$/, '') || '/';

// anchor links (e.g. /industries/x/#industry-y) are never the "current page"
const isExact = (pathname: string, href: string) => !href.includes('#') && normalize(pathname) === normalize(href);

const isWithin = (pathname: string, href: string) => {
  const p = normalize(pathname);
  const h = normalize(href);
  return h !== '/' && (p === h || p.startsWith(`${h}/`));
};

const groupContainsPath = (group: MobileMenuGroup, pathname: string) =>
  (group.href && isWithin(pathname, group.href)) ||
  group.submenu.some((item) => isWithin(pathname, item.href) || item.children?.some((c) => isWithin(pathname, c.href)));

/* ------------------------------------------------------------------ */
/* Link rows                                                          */
/* ------------------------------------------------------------------ */

const HubLink = ({ href, label, onNavigate }: { href: string; label: string; onNavigate: NavHandler }) => (
  <Link
    href={href}
    onClick={onNavigate}
    className="group/hub text-tagline-2 text-brand-secondary-dark bg-brand-secondary-50 hover:bg-brand-primary mb-2 flex items-center justify-between rounded-2xl px-4 py-3 font-semibold transition-colors duration-300 hover:text-white">
    <span>{label}</span>
    <NavIcon name="arrow" className="size-4 transition-transform duration-300 group-hover/hub:translate-x-1" />
  </Link>
);

const TileLink = ({ item, active, onNavigate }: { item: MobileMenuItem; active: boolean; onNavigate: NavHandler }) => (
  <Link
    href={item.href}
    onClick={onNavigate}
    aria-current={active ? 'page' : undefined}
    className={cn(
      'group/tile flex items-center gap-3 rounded-2xl p-2.5 transition-colors duration-300',
      active ? 'bg-brand-secondary-50' : 'hover:bg-brand-secondary-50',
    )}>
    {item.icon && (
      <span
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
          active
            ? 'bg-brand-primary text-white'
            : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover/tile:bg-brand-primary group-hover/tile:text-white',
        )}>
        <NavIcon name={item.icon} className="size-[18px]" />
      </span>
    )}
    <span className="min-w-0">
      <span
        className={cn(
          'text-tagline-2 block font-semibold transition-colors duration-300',
          active ? 'text-brand-primary' : 'text-neutral-dark group-hover/tile:text-brand-primary',
        )}>
        {item.label}
      </span>
      {item.description && (
        <span className="text-neutral-dark/55 text-tagline-3 block truncate">{item.description}</span>
      )}
    </span>
  </Link>
);

const DotLink = ({ item, active, onNavigate }: { item: MobileMenuItem; active: boolean; onNavigate: NavHandler }) => (
  <Link
    href={item.href}
    onClick={onNavigate}
    aria-current={active ? 'page' : undefined}
    className={cn(
      'group/dot text-tagline-2 flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-colors duration-300',
      active
        ? 'text-brand-primary bg-brand-secondary-50 font-semibold'
        : 'text-neutral-dark/75 hover:text-brand-primary',
    )}>
    <span
      className={cn(
        'size-1.5 shrink-0 rounded-full transition-colors duration-300',
        active ? 'bg-brand-cta' : 'bg-brand-secondary-200 group-hover/dot:bg-brand-cta',
      )}
    />
    <span>{item.label}</span>
  </Link>
);

/* Pillar with its own nested, collapsible services */
const PillarRow = ({
  item,
  pathname,
  onNavigate,
  childNoun = 'services',
}: {
  item: MobileMenuItem;
  pathname: string;
  onNavigate: NavHandler;
  childNoun?: string;
}) => {
  const within = isWithin(pathname, item.href);
  const [open, setOpen] = useState(within);
  const children = item.children ?? [];

  return (
    <div
      className={cn(
        'rounded-2xl border transition-colors duration-300',
        open ? 'border-brand-secondary-200 bg-brand-secondary-50/60' : 'border-transparent',
      )}>
      <div className="flex items-center gap-1 p-1">
        <Link
          href={item.href}
          onClick={onNavigate}
          className="group/pillar flex min-w-0 flex-1 items-center gap-3 rounded-xl p-1.5">
          {item.icon && (
            <span
              className={cn(
                'flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
                within || open ? 'bg-brand-primary text-white' : 'bg-brand-secondary-100 text-brand-secondary-dark',
              )}>
              <NavIcon name={item.icon} className="size-[18px]" />
            </span>
          )}
          <span className="min-w-0">
            <span className="text-tagline-2 text-brand-primary block leading-snug font-semibold">{item.label}</span>
            <span className="text-neutral-dark/55 text-tagline-3 block">
              {children.length} {childNoun}
            </span>
          </span>
        </Link>
        {children.length > 0 && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={`${open ? 'Hide' : 'Show'} ${item.label} ${childNoun}`}
            className={cn(
              'flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300',
              open ? 'bg-brand-primary rotate-45 text-white' : 'bg-brand-secondary-50 text-brand-secondary-dark',
            )}>
            <NavIcon name="plus" className="size-4" />
          </button>
        )}
      </div>

      <div
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}>
        <div className="min-h-0 overflow-hidden" inert={!open}>
          <ul className="space-y-0.5 px-2 pb-2">
            {children.map((child, i) => {
              const active = isExact(pathname, child.href);
              return (
                <li key={child.id}>
                  <Link
                    href={child.href}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group/svc text-tagline-2 flex items-center gap-3 rounded-xl px-2 py-2 transition-colors duration-300',
                      active
                        ? 'text-brand-primary bg-white font-semibold'
                        : 'text-neutral-dark/75 hover:text-brand-primary hover:bg-white',
                    )}>
                    <span
                      className={cn(
                        'text-tagline-3 flex size-7 shrink-0 items-center justify-center rounded-lg font-semibold transition-colors duration-300',
                        active
                          ? 'bg-brand-primary text-white'
                          : 'text-brand-secondary-dark group-hover/svc:bg-brand-primary bg-white group-hover/svc:text-white',
                      )}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-snug">{child.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Group body                                                         */
/* ------------------------------------------------------------------ */

const GroupBody = ({
  group,
  pathname,
  onNavigate,
}: {
  group: MobileMenuGroup;
  pathname: string;
  onNavigate: NavHandler;
}) => {
  const hasPillars = group.submenu.some((i) => i.children?.length);
  const hasIcons = group.submenu.some((i) => i.icon);

  return (
    <div>
      {group.href && (
        <HubLink
          href={group.href}
          label={group.hrefLabel ?? `All ${group.title.toLowerCase()}`}
          onNavigate={onNavigate}
        />
      )}

      {group.sections?.length ? (
        <div className="space-y-3">
          {group.sections.map((section) => (
            <div key={section.id}>
              <div className="flex items-center gap-2 px-2.5 pt-1 pb-1.5">
                {section.icon && <NavIcon name={section.icon} className="text-brand-secondary-dark size-4" />}
                <p className="text-brand-secondary-dark text-tagline-3 font-semibold tracking-[0.12em] uppercase">
                  {section.title}
                </p>
              </div>
              <ul>
                {section.items.map((item) => (
                  <li key={item.id}>
                    <DotLink item={item} active={isExact(pathname, item.href)} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : hasPillars ? (
        <div className="space-y-1">
          {group.submenu.map((item) => (
            <PillarRow
              key={item.id}
              item={item}
              pathname={pathname}
              onNavigate={onNavigate}
              childNoun={group.childNoun}
            />
          ))}
        </div>
      ) : (
        <ul className={cn(hasIcons ? 'space-y-0.5' : 'space-y-0')}>
          {group.submenu.map((item) => (
            <li key={item.id}>
              {hasIcons ? (
                <TileLink item={item} active={isExact(pathname, item.href)} onNavigate={onNavigate} />
              ) : (
                <DotLink item={item} active={isExact(pathname, item.href)} onNavigate={onNavigate} />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Mobile menu                                                        */
/* ------------------------------------------------------------------ */

const MobileMenu = ({ menuData, cta = { label: 'Get started', href: '/contact-us/' } }: MobileMenuProps) => {
  const { isOpen, closeMenu, activeSubmenu, toggleSubmenu } = useMobileMenuContext();
  const pathname = usePathname() ?? '/';
  const autoOpened = useRef(false);

  // Close the menu; for a #anchor on the current page, scroll once the body unlocks
  const handleNavigate: NavHandler = (e) => {
    closeMenu();
    if (!e?.currentTarget.hash) return;
    const anchor = e.currentTarget;
    const url = new URL(anchor.href);
    if (normalize(url.pathname) !== normalize(pathname)) return; // other page: Next handles the hash

    e.preventDefault();
    const target = decodeURIComponent(url.hash.slice(1));
    window.history.replaceState(null, '', url.hash);
    window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 350);
  };

  // Lock page scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMenu();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeMenu]);

  // Open the section for the current page, once per open
  useEffect(() => {
    if (!isOpen) {
      autoOpened.current = false;
      return;
    }
    if (autoOpened.current) return;
    autoOpened.current = true;
    const current = menuData.find((g) => groupContainsPath(g, pathname));
    if (current && activeSubmenu !== current.id) toggleSubmenu(current.id);
  }, [isOpen, menuData, pathname, activeSubmenu, toggleSubmenu]);

  return (
    <>
      <style>{MOBILE_KEYFRAMES}</style>

      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={cn(
          'bg-brand-primary-900/50 fixed inset-0 z-9998 backdrop-blur-sm transition-opacity duration-300 xl:hidden',
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        inert={!isOpen}
        className={cn(
          'shadow-brand fixed top-0 right-0 z-9999 flex h-dvh w-full flex-col overflow-hidden bg-white transition-[transform,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[440px] sm:rounded-l-[28px] xl:hidden',
          isOpen ? 'visible translate-x-0' : 'invisible translate-x-full',
        )}>
        {/* Header */}
        <div className="relative shrink-0 overflow-hidden bg-[image:var(--color-gradient-brand)] px-5 pt-5 pb-6 sm:px-7">
          <span
            aria-hidden="true"
            className="bg-brand-secondary/40 pointer-events-none absolute -top-16 -right-12 size-48 rounded-full blur-3xl"
          />
          <span
            aria-hidden="true"
            className="bg-brand-cta/25 pointer-events-none absolute -bottom-20 -left-10 size-40 rounded-full blur-3xl"
          />

          <div className="relative flex items-center justify-between">
            <Link href="/" onClick={closeMenu} className="inline-flex">
              <span className="sr-only">Home</span>
              <Image src={mainLogo} alt="Activ8 Asia" className="h-auto w-[150px]" />
            </Link>
            <div className="flex items-center gap-2">
              <ThemeToggle tone="dark" />
              <MenuCloseButton />
            </div>
          </div>

          <div className="relative mt-6">
            <p className="text-brand-secondary-light text-tagline-3 font-medium tracking-[0.16em] uppercase">Explore</p>
            <p className="font-heading text-heading-6 mt-1 text-white">How can we help you today?</p>
          </div>
        </div>

        {/* Groups */}
        <nav
          aria-label="Mobile"
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6">
          <ul key={isOpen ? 'open' : 'closed'} className="space-y-2.5">
            {menuData.map((group, i) => (
              <MobileMenuAccordion
                key={group.id}
                id={group.id}
                title={group.title}
                icon={group.icon}
                description={group.description}
                highlight={groupContainsPath(group, pathname)}
                hasSubmenu={group.submenu.length > 0}
                style={isOpen ? stagger(i) : undefined}>
                <GroupBody group={group} pathname={pathname} onNavigate={handleNavigate} />
              </MobileMenuAccordion>
            ))}
          </ul>
        </nav>

        {/* Footer CTA */}
        <div className="border-brand-secondary-100 bg-brand-secondary-50/60 shrink-0 border-t px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
          <Link
            href={cta.href}
            onClick={closeMenu}
            className="group/cta bg-brand-cta shadow-cta hover:bg-brand-cta-hover text-tagline-1 flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-semibold text-white transition-colors duration-300">
            <span>{cta.label}</span>
            <NavIcon name="arrow" className="size-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
          </Link>
          <p className="text-neutral-dark/55 text-tagline-3 mt-3 text-center">
            Serving clients across the USA, UK and Australia
          </p>
        </div>
      </aside>
    </>
  );
};

MobileMenu.displayName = 'MobileMenu';
export default MobileMenu;
