'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';
import ThemeToggle from '@/components/shared/theme/ThemeToggle';
import { MobileMenuProvider } from '@/context/MobileMenuContext';
import { useNavbarScroll } from '@/hooks/useScrollHeader';
import { cn } from '@/utils/cn';
import mainLogo from '@public/images/shared/light-logo.png';
import logoIcon from '@public/images/shared/logo.png';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import MobileMenu from '../mobile-menu/MobileMenu';
import MobileMenuButton from '../mobile-menu/MobileMenuButton';
import NavIcon from './NavIcon';
import {
  buildMobileMenuData,
  companyLinks,
  industryGroups,
  navCta,
  navHubs,
  primaryNav,
  resourceLinks,
  type MenuId,
  type NavIconKey,
  type NavLinkItem,
  type SolutionPillar,
} from './data';

/* ------------------------------------------------------------------ */
/* Motion                                                             */
/* ------------------------------------------------------------------ */

const NAV_KEYFRAMES = `@keyframes a8NavIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`;
const stagger = (i: number) => ({ animation: `a8NavIn .35s ease ${i * 40}ms both` });

/* ------------------------------------------------------------------ */
/* Shared UI                                                          */
/* ------------------------------------------------------------------ */

const PillCta = ({ href, children, onClick }: { href: string; children: ReactNode; onClick: () => void }) => (
  <Link
    href={href}
    onClick={onClick}
    className="group/cta bg-brand-cta shadow-cta hover:bg-brand-cta-hover text-tagline-2 inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5">
    <span>{children}</span>
    <NavIcon name="arrow" className="size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
  </Link>
);

const TextArrow = ({
  href,
  children,
  onClick,
  tone = 'dark',
}: {
  href: string;
  children: ReactNode;
  onClick: () => void;
  tone?: 'dark' | 'light';
}) => (
  <Link
    href={href}
    onClick={onClick}
    className={cn(
      'group/arrow text-tagline-2 inline-flex items-center gap-1.5 font-medium transition-colors duration-300',
      tone === 'dark' ? 'text-brand-secondary-dark hover:text-brand-primary' : 'text-white/85 hover:text-white',
    )}>
    <span>{children}</span>
    <NavIcon name="arrow" className="size-4 transition-transform duration-300 group-hover/arrow:translate-x-1" />
  </Link>
);

const Glow = ({ className }: { className: string }) => (
  <span aria-hidden="true" className={cn('pointer-events-none absolute rounded-full blur-3xl', className)} />
);

type PanelProps = { onNavigate: () => void; solutionPillars?: SolutionPillar[] };

/* ------------------------------------------------------------------ */
/* Solutions: gradient pillar rail + live solution preview             */
/* (pillars come from data/solutions/level-2 + level-3 markdown)      */
/* ------------------------------------------------------------------ */

const toWords = (n: number) =>
  ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][n] ?? `${n}`;

const SolutionsPanel = ({ onNavigate, solutionPillars = [] }: PanelProps) => {
  const [activeId, setActiveId] = useState(solutionPillars[0]?.id ?? '');
  if (!solutionPillars.length) return null;

  const activeIndex = Math.max(
    0,
    solutionPillars.findIndex((p) => p.id === activeId),
  );
  const active = solutionPillars[activeIndex];

  return (
    <div className="grid grid-cols-12 gap-2.5">
      {/* Pillar rail */}
      <aside className="relative col-span-5 overflow-hidden rounded-[22px] bg-[image:var(--color-gradient-brand)] p-2.5">
        <Glow className="bg-brand-secondary/40 -top-16 -right-16 size-48" />
        <Glow className="bg-brand-cta/20 -bottom-20 -left-12 size-44" />

        <div className="relative px-3 pt-3 pb-4">
          <p className="text-brand-secondary-light text-tagline-3 font-medium tracking-[0.16em] uppercase">Solutions</p>
          <p className="font-heading text-heading-6 mt-1 text-white">
            {toWords(solutionPillars.length)} pillars. One partner.
          </p>
        </div>

        <ul className="relative space-y-1">
          {solutionPillars.map((pillar) => {
            const isActive = pillar.id === active.id;
            return (
              <li key={pillar.id}>
                <Link
                  href={pillar.href}
                  onClick={onNavigate}
                  onMouseEnter={() => setActiveId(pillar.id)}
                  onFocus={() => setActiveId(pillar.id)}
                  className={cn(
                    'flex items-center gap-3 rounded-2xl p-3 transition-all duration-300',
                    isActive ? 'shadow-brand bg-white' : 'hover:bg-white/10',
                  )}>
                  <span
                    className={cn(
                      'flex size-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300',
                      isActive ? 'bg-brand-primary text-white' : 'bg-white/10 text-white ring-1 ring-white/15',
                    )}>
                    <NavIcon name={pillar.icon} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        'text-tagline-2 block font-semibold transition-colors duration-300',
                        isActive ? 'text-brand-primary' : 'text-white',
                      )}>
                      {pillar.shortTitle}
                    </span>
                    <span
                      className={cn(
                        'text-tagline-3 mt-0.5 block leading-snug transition-colors duration-300',
                        isActive ? 'text-neutral-dark/65' : 'text-white/60',
                      )}>
                      {pillar.description}
                    </span>
                  </span>
                  <NavIcon
                    name="arrow"
                    className={cn(
                      'text-brand-secondary-dark size-4 shrink-0 transition-all duration-300',
                      isActive ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0',
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Solution preview */}
      <div className="col-span-7 flex flex-col px-3 pt-4 pb-1">
        <div className="flex items-start justify-between gap-4 px-1">
          <div>
            <span className="bg-brand-secondary-100 text-brand-secondary-dark text-tagline-3 inline-flex items-center gap-2 rounded-full px-3 py-1 font-medium">
              <span className="bg-brand-secondary size-1.5 rounded-full" />
              Pillar 0{activeIndex + 1} · {active.solutions.length} solutions
            </span>
            <h3 key={active.id} className="font-heading text-heading-6 text-brand-primary mt-3" style={stagger(0)}>
              {active.title}
            </h3>
          </div>
          <Link
            href={active.href}
            onClick={onNavigate}
            className="border-brand-secondary-200 text-brand-secondary-dark hover:bg-brand-primary hover:border-brand-primary text-tagline-2 shrink-0 rounded-full border px-4 py-2 font-medium transition-all duration-300 hover:text-white">
            Explore pillar
          </Link>
        </div>

        <ul key={active.id} className="mt-4 grid grid-cols-2 gap-1.5">
          {active.solutions.map((solution, i) => (
            <li key={solution.id} style={stagger(i + 1)}>
              <Link
                href={solution.href}
                onClick={onNavigate}
                className="group/item hover:border-brand-secondary-200 hover:bg-brand-secondary-50 flex items-center gap-3 rounded-2xl border border-transparent p-2.5 transition-all duration-300">
                <span className="bg-brand-secondary-50 text-brand-secondary-dark group-hover/item:bg-brand-primary text-tagline-3 flex size-8 shrink-0 items-center justify-center rounded-lg font-semibold transition-colors duration-300 group-hover/item:text-white">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-neutral-dark/80 group-hover/item:text-brand-primary text-tagline-2 leading-snug transition-colors duration-300">
                  {solution.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="bg-brand-secondary-50 mt-auto flex items-center justify-between gap-4 rounded-2xl px-4 py-3">
          <p className="text-neutral-dark/65 text-tagline-3">
            Not sure where to start? We&apos;ll map the right model.
          </p>
          <div className="flex shrink-0 items-center gap-4">
            <TextArrow href={navHubs.solutions} onClick={onNavigate}>
              All solutions
            </TextArrow>
            <PillCta href={navHubs.contact} onClick={onNavigate}>
              Talk to an expert
            </PillCta>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Industries: lifted group cards + gradient CTA band                 */
/* ------------------------------------------------------------------ */

const IndustriesPanel = ({ onNavigate }: PanelProps) => (
  <div className="space-y-2.5">
    <div className="grid grid-cols-4 gap-2.5">
      {industryGroups.map((group, gi) => (
        <div
          key={group.id}
          style={stagger(gi)}
          className="group/col border-brand-secondary-100 bg-brand-secondary-50/60 hover:border-brand-secondary-200 hover:shadow-brand rounded-[22px] border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white">
          <span className="ring-brand-secondary-200 text-brand-secondary-dark group-hover/col:bg-brand-primary group-hover/col:ring-brand-primary flex size-10 items-center justify-center rounded-xl bg-white ring-1 transition-all duration-300 group-hover/col:text-white">
            <NavIcon name={group.icon} />
          </span>
          <Link
            href={group.href}
            onClick={onNavigate}
            className="font-heading text-tagline-1 text-brand-primary hover:text-brand-secondary-dark mt-3 block font-semibold transition-colors duration-300">
            {group.title}
          </Link>
          <p className="text-neutral-dark/50 text-tagline-3">{group.items.length} industries</p>

          <div className="bg-brand-secondary-200 my-3 h-px" />

          <ul className="space-y-0.5">
            {group.items.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="group/item text-neutral-dark/70 hover:text-brand-primary text-tagline-2 flex items-center gap-2 rounded-lg py-1.5 transition-all duration-300 hover:translate-x-0.5">
                  <span className="bg-brand-secondary-200 group-hover/item:bg-brand-cta size-1.5 shrink-0 rounded-full transition-all duration-300 group-hover/item:scale-125" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div className="relative flex items-center justify-between gap-6 overflow-hidden rounded-[22px] bg-[image:var(--color-gradient-brand)] px-6 py-5">
      <Glow className="bg-brand-cta/25 -top-10 right-40 size-40" />
      <div className="relative">
        <p className="font-heading text-tagline-1 font-semibold text-white">Don&apos;t see your industry?</p>
        <p className="text-tagline-3 mt-0.5 text-white/70">
          We design custom delivery models for specialised operations.
        </p>
      </div>
      <div className="relative flex shrink-0 items-center gap-4">
        <TextArrow href={navHubs.industries} onClick={onNavigate} tone="light">
          All industries
        </TextArrow>
        <PillCta href={navHubs.contact} onClick={onNavigate}>
          Talk to us
        </PillCta>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Company & Resources: icon grid + featured gradient card            */
/* ------------------------------------------------------------------ */

interface Feature {
  eyebrow: string;
  title: string;
  text: string;
  icon: NavIconKey;
  cta: { label: string; href: string };
  secondary?: { label: string; href: string };
}

const LinkGridPanel = ({ items, feature, onNavigate }: PanelProps & { items: NavLinkItem[]; feature: Feature }) => (
  <div className="grid grid-cols-12 gap-2.5">
    <ul className="col-span-8 grid grid-cols-2 content-start gap-1">
      {items.map((item, i) => (
        <li key={item.id} style={stagger(i)}>
          <Link
            href={item.href}
            onClick={onNavigate}
            className="group/tile hover:bg-brand-secondary-50 flex items-center gap-3 rounded-2xl p-3 transition-colors duration-300">
            {item.icon && (
              <span className="bg-brand-secondary-100 text-brand-secondary-dark group-hover/tile:bg-brand-primary flex size-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover/tile:-rotate-6 group-hover/tile:text-white">
                <NavIcon name={item.icon} />
              </span>
            )}
            <span className="min-w-0">
              <span className="text-neutral-dark group-hover/tile:text-brand-primary text-tagline-2 block font-semibold transition-colors duration-300">
                {item.label}
              </span>
              {item.description && (
                <span className="text-neutral-dark/55 text-tagline-3 block truncate">{item.description}</span>
              )}
            </span>
          </Link>
        </li>
      ))}
    </ul>

    <div className="relative col-span-4 flex flex-col overflow-hidden rounded-[22px] bg-[image:var(--color-gradient-brand)] p-5">
      <Glow className="bg-brand-secondary/40 -top-12 -right-12 size-40" />
      <Glow className="bg-brand-cta/20 -bottom-14 -left-10 size-36" />
      <span className="relative flex size-11 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20">
        <NavIcon name={feature.icon} />
      </span>
      <p className="text-brand-secondary-light text-tagline-3 relative mt-4 font-medium tracking-[0.16em] uppercase">
        {feature.eyebrow}
      </p>
      <p className="font-heading text-heading-6 relative mt-1 leading-tight text-white">{feature.title}</p>
      <p className="text-tagline-3 relative mt-2 text-white/70">{feature.text}</p>
      <div className="relative mt-auto flex flex-col items-start gap-3 pt-5">
        <PillCta href={feature.cta.href} onClick={onNavigate}>
          {feature.cta.label}
        </PillCta>
        {feature.secondary && (
          <TextArrow href={feature.secondary.href} onClick={onNavigate} tone="light">
            {feature.secondary.label}
          </TextArrow>
        )}
      </div>
    </div>
  </div>
);

const CompanyPanel = ({ onNavigate }: PanelProps) => (
  <LinkGridPanel
    items={companyLinks}
    onNavigate={onNavigate}
    feature={{
      eyebrow: "We're hiring",
      title: 'Build a global CX career',
      text: 'Open roles across CX, BPO and technology teams.',
      icon: 'briefcase',
      cta: { label: 'View open roles', href: '/company/careers/' },
    }}
  />
);

const ResourcesPanel = ({ onNavigate }: PanelProps) => (
  <LinkGridPanel
    items={resourceLinks}
    onNavigate={onNavigate}
    feature={{
      eyebrow: 'From the blog',
      title: 'Insights on CX, BPO and operations',
      text: 'Practical ideas and expert advice from our delivery teams.',
      icon: 'book',
      cta: { label: 'Read the blog', href: '/resources/blog/' },
      secondary: { label: 'Industry insights', href: '/resources/blog/?category=industry' },
    }}
  />
);

const PANELS: Record<MenuId, { Component: (props: PanelProps) => ReactNode; mega: boolean }> = {
  solutions: { Component: SolutionsPanel, mega: true },
  industries: { Component: IndustriesPanel, mega: true },
  company: { Component: CompanyPanel, mega: false },
  resources: { Component: ResourcesPanel, mega: false },
};

/* ------------------------------------------------------------------ */
/* Navbar                                                             */
/* ------------------------------------------------------------------ */

interface NavbarClientProps {
  showTopNav: boolean;
  solutionPillars: SolutionPillar[];
}

const NavbarClient = ({ showTopNav, solutionPillars }: NavbarClientProps) => {
  const pathname = usePathname() ?? '/';
  const mobileMenuData = useMemo(() => buildMobileMenuData(solutionPillars), [solutionPillars]);
  const { isScrolled } = useNavbarScroll(150);

  const [mounted, setMounted] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const openPanel = useCallback(
    (id: MenuId) => {
      cancelClose();
      setOpenMenu(id);
    },
    [cancelClose],
  );

  const closePanel = useCallback(() => {
    cancelClose();
    setOpenMenu(null);
  }, [cancelClose]);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  }, [cancelClose]);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    closePanel();
  }, [pathname, closePanel]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closePanel();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      cancelClose();
    };
  }, [closePanel, cancelClose]);

  const isSectionActive = (match: string[]) => match.some((p) => pathname.startsWith(p));

  return (
    <MobileMenuProvider>
      <style>{NAV_KEYFRAMES}</style>
      <header
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        className={cn(
          'lp:max-w-[1290px]! fixed top-5 left-1/2 z-50 mx-auto hidden w-full max-w-[350px] -translate-x-1/2 rounded-full transition-all duration-500 min-[425px]:max-w-[375px] min-[500px]:max-w-[450px] sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:block xl:max-w-[1140px]',
          mounted && showTopNav ? 'top-8 md:top-12 lg:top-15' : 'top-5',
          mounted && isScrolled && 'top-2!',
        )}>
        <RevealAnimation direction="up" offset={100} delay={0.1} instant>
          <div className="rounded-full backdrop-blur-[15px]">
            <div
              className={cn(
                'bg-brand-primary/95 mx-auto flex items-center justify-between rounded-full px-2.5 py-2.5 ring-1 ring-white/10 transition-all duration-500 xl:py-0',
                (isScrolled || openMenu) && 'shadow-brand',
              )}>
              {/* Logo */}
              <div className="flex items-center justify-center xl:pb-1 xl:pl-2">
                <div className="flex items-center justify-center xl:pb-1 xl:pl-2"></div>
                <Link href="/" className="inline-flex items-center">
                  <span className="sr-only">Home</span>
                  <figure className="hidden lg:block lg:max-w-[198px]">
                    <Image src={mainLogo} alt="Activ8 Asia" className="h-auto w-full" priority />
                  </figure>
                  <figure className="block max-w-[44px] lg:hidden">
                    <Image src={logoIcon} alt="Activ8 Asia" className="block h-auto w-full" priority />
                  </figure>
                </Link>
              </div>

              {/* Desktop nav */}
              <nav aria-label="Main" className="hidden items-center xl:flex">
                <ul className="flex items-center gap-0.5">
                  {primaryNav.map((item) => {
                    const isOpen = openMenu === item.id;
                    const isActive = isSectionActive(item.match);
                    const triggerClass = cn(
                      'text-tagline-1 flex items-center gap-1 rounded-full px-4 py-2 font-normal transition-all duration-300 hover:bg-white/10 hover:text-white',
                      isOpen || isActive ? 'bg-white/10 text-white' : 'text-white/75',
                    );
                    const triggerContent = (
                      <>
                        <span>{item.label}</span>
                        <NavIcon
                          name="chevron"
                          className={cn(
                            'size-4 translate-y-px transition-transform duration-300',
                            isOpen && 'text-brand-secondary-light rotate-180',
                          )}
                        />
                      </>
                    );
                    return (
                      <li key={item.id} className="relative py-2.5" onMouseEnter={() => openPanel(item.id)}>
                        {item.linkable ? (
                          <Link
                            href={item.href}
                            aria-haspopup="true"
                            aria-expanded={isOpen}
                            aria-controls={`${item.id}-menu`}
                            aria-current={isActive ? 'page' : undefined}
                            onFocus={() => openPanel(item.id)}
                            onClick={closePanel}
                            className={triggerClass}>
                            {triggerContent}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`${item.id}-menu`}
                            onClick={() => (isOpen ? closePanel() : openPanel(item.id))}
                            className={triggerClass}>
                            {triggerContent}
                          </button>
                        )}
                        <span
                          className={cn(
                            'bg-brand-secondary-light absolute bottom-1 left-1/2 h-0.5 -translate-x-1/2 rounded-full transition-all duration-300',
                            isActive ? 'w-5 opacity-100' : isOpen ? 'w-3 opacity-60' : 'w-0 opacity-0',
                          )}
                        />
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* CTA */}
              <div className="hidden items-center justify-center gap-2 xl:flex">
                <ThemeToggle tone="dark" />
                <LinkButton href={navCta.href} btnClass="btn-md btn-v2-white hover:!bg-brand-cta-hover border-0">
                  <span>{navCta.label}</span>
                </LinkButton>
              </div>
            </div>
          </div>
        </RevealAnimation>

        {/* Desktop panels, anchored to the header so wide menus never overflow */}
        <div
          className={cn(
            'absolute inset-x-0 top-full hidden h-3 xl:block',
            openMenu ? 'pointer-events-auto' : 'pointer-events-none',
          )}>
          {primaryNav.map((item) => {
            const { Component, mega } = PANELS[item.id];
            const isOpen = openMenu === item.id;
            return (
              <div
                key={item.id}
                id={`${item.id}-menu`}
                role="region"
                aria-label={`${item.label} menu`}
                aria-hidden={!isOpen}
                className={cn(
                  'border-brand-secondary-200 shadow-brand absolute top-3 origin-top rounded-[28px] border bg-white p-2.5 transition-all duration-300 ease-out',
                  mega ? 'inset-x-0' : 'left-1/2 w-[780px] -translate-x-1/2',
                  isOpen
                    ? 'visible translate-y-0 scale-100 opacity-100'
                    : 'pointer-events-none invisible -translate-y-1 scale-[0.98] opacity-0',
                )}>
                {isOpen && <Component onNavigate={closePanel} solutionPillars={solutionPillars} />}
              </div>
            );
          })}
        </div>
      </header>
      <MobileMenuButton />
      <MobileMenu menuData={mobileMenuData} cta={navCta} />
    </MobileMenuProvider>
  );
};

NavbarClient.displayName = 'NavbarClient';
export default NavbarClient;
