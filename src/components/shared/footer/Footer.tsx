'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';
import { FooterOneData } from '@/interface';
import { cn } from '@/utils/cn';
import lightLogo from '@public/images/shared/dark-logo-slogan.png';
import darkLogo from '@public/images/shared/light-logo-slogan.png';
import Image from 'next/image';
import Link from 'next/link';
import { type SolutionPillar, buildFooterColumns } from '../navbar/data';
import solutionsNav from '../navbar/solutions-nav.json';
import FooterCertifications from './FooterCertifications';
import FooterNewsletter from './FooterNewsletter';
import FooterSocial from './FooterSocial';

const offices = [
  { id: 'colombo', city: 'Colombo', country: 'Sri Lanka', tag: 'HQ' },
  { id: 'kurunegala', city: 'Kurunegala', country: 'Sri Lanka' },
  { id: 'london', city: 'London', country: 'UK' },
  { id: 'melbourne', city: 'Melbourne', country: 'Australia' },
];

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

/* Solutions · Industries · Company · Resources, from the main nav data */
const footerColumns = buildFooterColumns(solutionsNav as SolutionPillar[]);

const Footer = () => {
  return (
    <footer className="w-full bg-inherit">
      {/* Curved dome top (CSS-only: 50% horizontal radius + modest vertical radius) */}
      <div
        className="from-brand-secondary-100 via-brand-secondary-50 to-brand-secondary-50 relative isolate overflow-hidden bg-gradient-to-b"
        style={{ borderTopLeftRadius: '50% 70px', borderTopRightRadius: '50% 70px' }}>
        {/* decorative layer */}
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <span className="bg-brand-secondary/20 absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full blur-3xl" />
          <span className="bg-brand-secondary-dark/10 absolute -bottom-40 -left-32 size-96 rounded-full blur-3xl" />
          <span className="bg-brand-cta/15 absolute -right-32 bottom-20 size-96 rounded-full blur-3xl" />
          <span className="bg-brand-cta/10 absolute top-24 left-[12%] size-56 rounded-full blur-3xl" />
          <span
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--color-brand-secondary-dark) 14%, transparent) 1px, transparent 0)',
              backgroundSize: '24px 24px',
              maskImage: 'linear-gradient(to bottom, #000 0%, transparent 55%)',
              WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, transparent 55%)',
            }}
          />
        </div>

        <div className="main-container relative px-5">
          {/* ---------- Heading + CTA ---------- */}
          <div className="relative flex min-h-[420px] flex-col items-center justify-center gap-8 pt-16 pb-14 text-center md:min-h-[520px] xl:min-h-[600px] xl:pt-[150px]">
            <div className="relative z-10 flex flex-col items-center gap-7">
              <RevealAnimation delay={0.05}>
                <span className="text-tagline-3 border-brand-secondary-dark/15 bg-neutral-white/70 text-brand-secondary-dark inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-bold tracking-[0.12em] uppercase backdrop-blur">
                  <span className="relative flex size-2">
                    <span className="bg-brand-cta/50 absolute inset-0 animate-ping rounded-full" />
                    <span className="bg-brand-cta relative size-2 rounded-full" />
                  </span>
                  People. Performance. Purpose.
                </span>
              </RevealAnimation>

              <RevealAnimation delay={0.1}>
                <h2 className="text-neutral-dark max-w-[760px] text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                  Outsourcing{' '}
                  <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                    +
                  </span>{' '}
                  built to make you{' '}
                  <span className="relative inline-block">
                    <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                      better.
                    </span>
                    <svg
                      viewBox="0 0 200 12"
                      className="absolute -bottom-2 left-0 h-3 w-full"
                      preserveAspectRatio="none"
                      aria-hidden="true">
                      <defs>
                        <linearGradient id="a8-footer-underline" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#7f449f" />
                          <stop offset="100%" stopColor="#fc4747" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M2 8 C 50 2, 150 2, 198 7"
                        stroke="url(#a8-footer-underline)"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h2>
              </RevealAnimation>

              <RevealAnimation delay={0.2}>
                <div className="flex flex-col items-center gap-3 sm:flex-row">
                  <LinkButton
                    href="/#lead-form"
                    btnClass="btn-md-v2 lg:btn-lg-v2 border-0 !bg-brand-cta !text-white hover:!bg-brand-cta-hover shadow-[0_14px_35px_rgba(252,71,71,0.30)]">
                    Get My Free BPO Consultation
                  </LinkButton>
                  <LinkButton
                    href="/solutions/"
                    btnClass="btn-md-v2 lg:btn-lg-v2 [&_.btn-v2-icon]:fill-current !bg-neutral-white/70 !text-neutral-dark border border-brand-secondary-200 backdrop-blur hover:!bg-neutral-white hover:!text-brand-secondary-dark">
                    Explore Services
                  </LinkButton>
                </div>
              </RevealAnimation>
            </div>
          </div>

          {/* ---------- Office strip ---------- */}
          <RevealAnimation delay={0.25}>
            <div className="border-neutral-white/80 bg-neutral-white/60 flex flex-col items-center gap-4 rounded-full border px-5 py-4 backdrop-blur max-md:rounded-3xl md:flex-row md:justify-between md:px-6">
              <p className="text-neutral-dark/60 flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="text-brand-secondary-dark size-4"
                  aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                Our Offices
              </p>

              <ul className="flex flex-wrap items-center justify-center gap-2">
                {offices.map((o, i) => {
                  const cta = isCta(i);
                  return (
                    <li key={o.id}>
                      <Link
                        href={`/company/global-presence/#office-${o.id}`}
                        className={cn(
                          'group bg-neutral-white text-neutral-dark inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold shadow-[0_4px_14px_rgba(57,24,74,0.05)] transition-all duration-300 hover:-translate-y-0.5',
                          cta
                            ? 'hover:text-brand-cta hover:border-brand-cta/30 border-transparent'
                            : 'hover:text-brand-secondary-dark hover:border-brand-secondary/40 border-transparent',
                        )}>
                        <span
                          className={cn('size-1.5 rounded-full', cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark')}
                          aria-hidden="true"
                        />
                        {o.city}
                        <span className="text-neutral-dark/45 font-normal">{o.country}</span>
                        {o.tag && (
                          <span className="bg-brand-cta/10 text-brand-cta rounded-full px-1.5 py-0.5 text-[10px] font-bold tracking-wider">
                            {o.tag}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </RevealAnimation>

          {/* ---------- Main content ---------- */}
          <div className="grid grid-cols-12 items-stretch gap-x-0 gap-y-12 pt-12 pb-10 lg:gap-x-10 xl:pt-[70px]">
            {/* Left column */}
            <div className="col-span-12 flex flex-col justify-between gap-12 lg:col-span-4">
              <RevealAnimation delay={0.3}>
                <div className="mx-auto max-w-[320px] text-center lg:mx-0 lg:text-left">
                  <figure className="flex justify-center lg:justify-start">
                    <Link
                      href="/"
                      aria-label="Activ8 Asia home"
                      className="inline-flex rounded-lg transition-opacity duration-300 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                      {/* purple logo in light mode, white logo in dark mode (follows the theme switch) */}
                      <Image src={lightLogo} alt="Activ8 Asia" className="h-auto max-w-full dark:hidden" />
                      <Image src={darkLogo} alt="Activ8 Asia" className="hidden h-auto max-w-full dark:block" />
                    </Link>
                  </figure>
                  <p className="text-neutral-dark/70 text-tagline-2 mt-5 leading-relaxed">
                    Human-centered CX &amp; business process outsourcing, helping SMEs and enterprise teams scale with
                    confidence, not complexity.
                  </p>

                  <div className="mt-7 flex flex-col items-center lg:items-start">
                    <p className="text-neutral-dark/50 mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase">
                      <span
                        className="from-brand-secondary-dark to-brand-cta h-px w-6 bg-gradient-to-r"
                        aria-hidden="true"
                      />
                      Follow us
                    </p>
                    <FooterSocial className="justify-center lg:justify-start" />
                  </div>
                </div>
              </RevealAnimation>
            </div>

            {/* Right column */}
            <div className="col-span-12 flex flex-col justify-between gap-12 lg:col-span-8">
              <div>
                <RevealAnimation delay={0.35}>
                  <FooterNewsletter />
                </RevealAnimation>

                <div className="grid grid-cols-12 gap-x-6 gap-y-10 pt-12">
                  {footerColumns.map((item: FooterOneData, index: number) => {
                    const cta = isCta(index);
                    return (
                      <nav
                        key={item.title}
                        aria-label={`${item.title} links`}
                        className="col-span-6 text-center md:col-span-3 lg:text-left">
                        <RevealAnimation delay={0.4 + 0.1 * index}>
                          <div className="space-y-6">
                            <p className="text-neutral-dark flex items-center justify-center gap-2 text-sm font-bold tracking-[0.12em] uppercase lg:justify-start">
                              <span
                                className={cn(
                                  'h-3 w-1 rounded-full bg-gradient-to-b',
                                  cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                                )}
                                aria-hidden="true"
                              />
                              {item.title}
                            </p>
                            <ul className="space-y-3 sm:space-y-4">
                              {item.links.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    href={link.href}
                                    className={cn(
                                      'footer-link text-neutral-dark/75 inline-flex items-center gap-1 transition-colors duration-300',
                                      cta
                                        ? 'before:bg-brand-cta hover:text-brand-cta'
                                        : 'before:bg-brand-secondary-dark hover:text-brand-secondary-dark',
                                    )}>
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </RevealAnimation>
                      </nav>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* ---------- Bottom bar ---------- */}
          <RevealAnimation delay={0.5} offset={10} start="top 105%">
            <div className="relative pt-8 pb-6">
              <span
                className="via-brand-secondary/40 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent"
                aria-hidden="true"
              />
              <FooterCertifications />
              <div className="text-tagline-2 text-neutral-dark/55 mt-8 flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
                <p>&copy; {new Date().getFullYear()} Activ8 Asia. All Rights Reserved.</p>
                <p className="flex items-center gap-1.5">Designed & Developed by Elev8 One</p>
              </div>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </footer>
  );
};

Footer.displayName = 'Footer';

export default Footer;
