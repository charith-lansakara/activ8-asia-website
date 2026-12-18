import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { ReactNode } from 'react';
import Marquee from 'react-fast-marquee';

type Variant = 'light' | 'dark' | 'purple' | 'soft';

interface Solution {
  id: string;
  title: string;
  tagline: string;
  text: string;
  tags: string[];
  cta: string;
  href: string;
  span: string;
  variant: Variant;
  badge?: string;
  icon: ReactNode;
}

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'size-6',
  'aria-hidden': true,
};

const BPO = '/solutions/business-process-outsourcing-bpo';

const solutions: Solution[] = [
  {
    id: 'back-office',
    title: 'Back Office Operations',
    tagline: 'Structured Support Behind Every Front-Line Result',
    text: 'Outsource routine back-office functions to a dedicated Activ8 team, so your people can focus on higher-value work.',
    tags: ['Back office support', 'Dedicated teams', 'Process ownership'],
    cta: 'Talk to a Back Office Specialist',
    href: `${BPO}/back-office-operations`,
    span: 'lg:col-span-7',
    variant: 'dark',
    badge: 'Core service',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
  },
  {
    id: 'admin',
    title: 'Administrative Processing',
    tagline: 'Accurate, On-Time, Every Time',
    text: 'From data entry to document management, we keep your administrative operations running without the overhead.',
    tags: ['Data entry', 'Document management'],
    cta: 'Get a Free Administrative Support Assessment',
    href: `${BPO}/administrative-processing`,
    span: 'lg:col-span-5',
    variant: 'light',
    icon: (
      <svg {...iconProps}>
        <path d="M7 3h7l5 5v13H7z" />
        <path d="M14 3v5h5M10 13h6M10 17h4" />
      </svg>
    ),
  },
  {
    id: 'finance',
    title: 'Accounting & Finance Support',
    tagline: 'Financial Operations, Without the Friction',
    text: 'Outsourced bookkeeping, financial accounting and finance support delivered with accuracy and governance built in.',
    tags: ['Bookkeeping', 'Financial accounting'],
    cta: 'Talk to a Finance & Accounting Specialist',
    href: `${BPO}/accounting-and-finance-services`,
    span: 'md:col-span-1 lg:col-span-4',
    variant: 'light',
    icon: (
      <svg {...iconProps}>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h4" />
      </svg>
    ),
  },
  {
    id: 'rcm',
    title: 'Revenue Cycle Management (RCM)',
    tagline: 'Built for Healthcare Providers',
    text: 'End-to-end RCM outsourcing, covering medical billing, claims processing and denial management, for healthcare organisations that need cleaner, faster cash flow.',
    tags: ['Medical billing', 'Claims processing', 'Denial management'],
    cta: 'Book a Free RCM Consultation',
    href: `${BPO}/revenue-cycle-management-rcm`,
    span: 'md:col-span-1 lg:col-span-4',
    variant: 'purple',
    badge: 'Healthcare',
    icon: (
      <svg {...iconProps}>
        <path d="M3 12h4l2-5 4 10 2-5h6" />
      </svg>
    ),
  },
  {
    id: 'bgv',
    title: 'Background Verification Services',
    tagline: 'Screen with Confidence',
    text: 'Pre-employment screening, employment verification and background checks outsourced to a trusted BPO partner.',
    tags: ['Pre-employment screening', 'Employment verification'],
    cta: 'Request a Background Verification Quote',
    href: `${BPO}/verification-and-background-verification-services`,
    span: 'md:col-span-2 lg:col-span-4',
    variant: 'light',
    icon: (
      <svg {...iconProps}>
        <circle cx="10" cy="10" r="6" />
        <path d="M20 20l-5.5-5.5M7.5 10l2 2 3-3.5" />
      </svg>
    ),
  },
  {
    id: 'data',
    title: 'Data Processing & Operational Support',
    tagline: 'Clean Data, Faster Decisions',
    text: 'Operational and data processing support that keeps information accurate, accessible and audit-ready.',
    tags: ['Data management', 'Audit-ready records'],
    cta: 'Talk to a Data Operations Specialist',
    href: `${BPO}/data-processing-and-operational-support`,
    span: 'lg:col-span-5',
    variant: 'light',
    icon: (
      <svg {...iconProps}>
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
      </svg>
    ),
  },
  {
    id: 'business-support',
    title: 'Business Support Services',
    tagline: 'Flexible Support for Growing Teams',
    text: 'General business and HR support outsourcing for SMEs and scaling teams that need capacity without complexity.',
    tags: ['HR outsourcing', 'SME support', 'Scalable capacity'],
    cta: 'Get My Free BPO Consultation',
    href: `${BPO}/business-support-services`,
    span: 'lg:col-span-7',
    variant: 'soft',
    badge: 'For SMEs',
    icon: (
      <svg {...iconProps}>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5a6.5 6.5 0 0 1 3 5.5" />
      </svg>
    ),
  },
];

type VariantStyle = {
  card: string;
  hover: string;
  icon: string;
  number: string;
  title: string;
  tagline: string;
  text: string;
  tag: string;
  cta: string;
  badge: string;
};

const variantStyles: Record<Variant, VariantStyle> = {
  light: {
    card: 'bg-white border border-brand-secondary-200 dark:bg-background-5 dark:border-white/10',
    hover: 'hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
    icon: 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark group-hover:text-white',
    number: 'text-secondary/10 dark:text-accent/10 group-hover:text-brand-secondary/30',
    title: 'text-secondary dark:text-accent',
    tagline: 'text-brand-secondary-dark',
    text: 'text-secondary/70 dark:text-accent/70',
    tag: 'bg-brand-secondary-50 text-secondary/80 dark:bg-white/5 dark:text-accent/70',
    cta: 'text-brand-secondary-dark',
    badge: 'bg-brand-cta/10 text-brand-cta',
  },
  dark: {
    card: 'bg-gradient-to-br from-brand-primary-900 via-brand-primary-700 to-brand-primary',
    hover: 'hover:shadow-[0_24px_60px_rgba(57,24,74,0.35)]',
    icon: 'bg-white/10 text-brand-secondary-light ring-1 ring-white/15 group-hover:bg-brand-cta group-hover:text-white group-hover:ring-transparent',
    number: 'text-white/10',
    title: 'text-white',
    tagline: 'text-brand-secondary-light',
    text: 'text-white/70',
    tag: 'bg-white/10 text-white/80 ring-1 ring-white/10',
    cta: 'text-brand-cta',
    badge: 'bg-brand-cta/15 text-brand-cta ring-1 ring-brand-cta/30',
  },
  purple: {
    card: 'bg-gradient-to-br from-brand-secondary-dark to-brand-primary',
    hover: 'hover:shadow-[0_24px_60px_rgba(127,68,159,0.30)]',
    icon: 'bg-white/15 text-white group-hover:bg-white group-hover:text-brand-secondary-dark',
    number: 'text-white/15',
    title: 'text-white',
    tagline: 'text-brand-secondary-light',
    text: 'text-white/75',
    tag: 'bg-white/15 text-white',
    cta: 'text-white',
    badge: 'bg-white text-brand-secondary-dark',
  },
  soft: {
    card: 'bg-gradient-to-br from-brand-secondary-50 via-brand-secondary-50 to-brand-cta-soft border border-brand-secondary-200 dark:from-brand-primary-700 dark:via-brand-primary-900 dark:to-brand-primary-900 dark:border-white/10',
    hover: 'hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]',
    icon: 'bg-white text-brand-cta group-hover:bg-brand-cta group-hover:text-white',
    number: 'text-secondary/10 dark:text-accent/10 group-hover:text-brand-cta/25',
    title: 'text-secondary dark:text-accent',
    tagline: 'text-brand-secondary-dark',
    text: 'text-secondary/70 dark:text-accent/70',
    tag: 'bg-white text-secondary/80 dark:bg-white/5 dark:text-accent/70',
    cta: 'text-brand-cta',
    badge: 'bg-brand-secondary-dark text-white',
  },
};

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
    <path
      d="M3 8h10M9 4l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Section5 = () => {
  return (
    <section
      id="our-solutions"
      className="relative overflow-hidden py-[80px] xl:py-[112px]"
      aria-labelledby="solutions-section-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-20 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-20 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="space-y-10 md:space-y-14">
          {/* heading */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 text-center lg:col-span-7 lg:text-left">
              <RevealAnimation delay={0.1}>
                <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase">
                  <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                  Our BPO Solutions
                </span>
              </RevealAnimation>
              <RevealAnimation delay={0.15}>
                <h2
                  id="solutions-section-heading"
                  className="text-secondary dark:text-accent text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                  Explore Our{' '}
                  <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                    Business Process Outsourcing
                  </span>{' '}
                  Solutions
                </h2>
              </RevealAnimation>
            </div>

            {/* right: description + button, so the header fills the row */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <RevealAnimation delay={0.2}>
                <p className="text-secondary/70 dark:text-accent/70 border-brand-cta mx-auto max-w-[540px] text-center lg:mx-0 lg:border-l-2 lg:pl-4 lg:text-left">
                  Flexible, scalable business process outsourcing built to keep your operations efficient, compliant and
                  people-powered.
                </p>
              </RevealAnimation>
              <RevealAnimation delay={0.25}>
                <div className="flex w-full max-w-full shrink-0 justify-center lg:w-auto lg:justify-start lg:pl-[18px]">
                  <LinkButton
                    href="#lead-form"
                    btnClass="btn-lg-v2 max-w-full border-0 !text-sm sm:!text-base !bg-brand-secondary-dark !text-white hover:!bg-brand-primary">
                    Get My Free BPO Consultation
                  </LinkButton>
                </div>
              </RevealAnimation>
            </div>
          </div>

          {/* services marquee */}
          <RevealAnimation delay={0.3}>
            <div className="relative -mx-4 overflow-hidden py-4 md:mx-0">
              {/* gradient rules instead of flat borders */}
              <span
                className="via-brand-secondary/40 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent"
                aria-hidden="true"
              />
              <span
                className="via-brand-cta/40 absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent to-transparent"
                aria-hidden="true"
              />
              <Marquee autoFill speed={40} gradient={false} pauseOnHover>
                {solutions.map((s, i) => (
                  <span
                    key={s.id}
                    className="text-secondary/80 dark:text-accent/80 hover:text-brand-cta mx-6 flex items-center gap-6 text-lg font-medium whitespace-nowrap transition-colors duration-300">
                    {s.title}
                    <span className={i % 2 === 0 ? 'text-brand-cta' : 'text-brand-secondary'} aria-hidden="true">
                      ✦
                    </span>
                  </span>
                ))}
              </Marquee>
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent dark:from-[var(--color-background-7,#0b0b0b)]" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent dark:from-[var(--color-background-7,#0b0b0b)]" />
            </div>
          </RevealAnimation>

          {/* bento grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
            {solutions.map((s, index) => {
              const v = variantStyles[s.variant];
              const isWide = s.span.includes('col-span-7');
              const isDarkCard = s.variant === 'dark' || s.variant === 'purple';
              return (
                <RevealAnimation key={s.id} delay={0.2 + index * 0.07} className={cn('md:col-span-2', s.span)}>
                  <article
                    className={cn(
                      'group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-4xl p-7 transition-all duration-300 hover:-translate-y-1 lg:p-9',
                      v.card,
                      v.hover,
                    )}>
                    {/* top accent bar on light cards */}
                    {!isDarkCard && (
                      <span
                        className={cn(
                          'absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100',
                          s.variant === 'soft'
                            ? 'from-brand-cta to-brand-secondary'
                            : 'from-brand-secondary-dark to-brand-cta',
                        )}
                        aria-hidden="true"
                      />
                    )}

                    {/* decorative layers on dark/purple */}
                    {isDarkCard && (
                      <>
                        {s.variant === 'dark' && (
                          <span
                            className="pointer-events-none absolute inset-0 opacity-[0.06]"
                            style={{
                              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                              backgroundSize: '22px 22px',
                            }}
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -right-24 size-64 rounded-full blur-3xl"
                          aria-hidden="true"
                        />
                        <span
                          className="bg-brand-cta/20 pointer-events-none absolute -bottom-24 -left-16 size-56 rounded-full blur-3xl"
                          aria-hidden="true"
                        />
                      </>
                    )}

                    <div className="relative z-10 flex h-full flex-col">
                      {/* top row */}
                      <div className="mb-8 flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              'flex size-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300',
                              v.icon,
                            )}>
                            {s.icon}
                          </span>
                          {s.badge && (
                            <span className={cn('rounded-full px-3 py-1 text-xs font-semibold tracking-wide', v.badge)}>
                              {s.badge}
                            </span>
                          )}
                        </div>
                        <span
                          className={cn(
                            'text-5xl leading-none font-bold transition-colors duration-300 lg:text-6xl',
                            v.number,
                          )}>
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      {/* content */}
                      <div className={cn(isWide && 'lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-10')}>
                        <div>
                          <h3 className={cn('mb-3 text-2xl leading-[125%] font-semibold', v.title)}>
                            {s.title}
                            <span className={cn('mt-1.5 block text-base leading-snug font-medium', v.tagline)}>
                              {s.tagline}
                            </span>
                          </h3>
                          <p className={cn('mb-6', v.text)}>{s.text}</p>
                        </div>
                        <ul className="mb-8 flex flex-wrap gap-2" aria-label={`${s.title} includes`}>
                          {s.tags.map((tag) => (
                            <li key={tag} className={cn('rounded-full px-3 py-1.5 text-xs font-medium', v.tag)}>
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* CTA */}
                      <Link
                        href={s.href}
                        className={cn(
                          'text-tagline-2 mt-auto inline-flex w-fit items-center gap-2 font-semibold transition-all duration-300 hover:gap-3',
                          v.cta,
                        )}>
                        {s.cta}
                        <ArrowIcon />
                      </Link>
                    </div>
                  </article>
                </RevealAnimation>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section5;
