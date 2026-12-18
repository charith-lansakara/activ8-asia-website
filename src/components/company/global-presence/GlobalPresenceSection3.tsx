import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import { ReactNode } from 'react';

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

interface Step {
  title: string;
  text: string;
  icon: ReactNode;
}

const steps: Step[] = [
  {
    title: 'Local Support, Global Understanding',
    text: 'Work with a regional account lead who understands your market, business needs and priorities.',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z" />
      </svg>
    ),
  },
  {
    title: 'Reliable Sri Lanka Delivery',
    text: 'Access trained teams in Colombo and Kurunegala to manage day-to-day operations efficiently and consistently.',
    icon: (
      <svg {...iconProps}>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1" />
        <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5a6.5 6.5 0 0 1 3 5.5" />
      </svg>
    ),
  },
  {
    title: 'Full Visibility Through Technology',
    text: 'Stay connected and informed with CRM systems, reporting dashboards and 3CX communication tools.',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4M7 12l3-3 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Measurable Quality & Performance',
    text: 'Track service quality through regular QA audits, performance reporting and ongoing reviews.',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6L12 3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const pad = (n: number) => String(n).padStart(2, '0');

const StepNode = ({ index }: { index: number }) => (
  <span className="relative z-10 flex size-14 shrink-0 items-center justify-center">
    <span
      className={cn(
        'absolute inset-0 rounded-full opacity-20',
        isCta(index) ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
      )}
      aria-hidden="true"
    />
    <span
      className={cn(
        'relative flex size-10 items-center justify-center rounded-full text-sm font-bold text-white shadow-[0_8px_20px_rgba(57,24,74,0.25)]',
        isCta(index) ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
      )}>
      {pad(index + 1)}
    </span>
  </span>
);

const StepCard = ({ step, index }: { step: Step; index: number }) => {
  const cta = isCta(index);
  return (
    <article
      className={cn(
        'group dark:bg-background-5 relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 md:p-7 dark:border-white/10',
        cta
          ? 'border-brand-cta/15 hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
          : 'border-brand-secondary-200 hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
      )}>
      <span
        className={cn(
          'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
          cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          'mb-5 flex size-12 items-center justify-center rounded-2xl transition-colors duration-300 group-hover:text-white',
          cta
            ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
            : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
        )}>
        {step.icon}
      </span>
      <h3 className="dark:text-accent text-neutral-dark mb-2 text-lg leading-snug font-bold md:text-xl">
        {step.title}
      </h3>
      <p className="dark:text-accent/70 text-neutral-dark/70 leading-relaxed">{step.text}</p>
    </article>
  );
};

const GlobalPresenceSection3 = ({ className }: { className?: string }) => {
  return (
    <section
      className={cn('dark:bg-background-6 relative overflow-hidden bg-white py-16 md:py-20 lg:py-24', className)}
      aria-labelledby="global-delivery-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-10 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-10 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto mb-12 max-w-[820px] text-center md:mb-16">
          <RevealAnimation delay={0.1}>
            <h2
              id="global-delivery-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              One Team,{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Many Time Zones
              </span>
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.15}>
            <span
              className="from-brand-secondary-dark to-brand-cta mx-auto block h-1 w-16 rounded-full bg-gradient-to-r"
              aria-hidden="true"
            />
          </RevealAnimation>
        </div>

        {/* ---------- DESKTOP: horizontal process ---------- */}
        <RevealAnimation delay={0.2}>
          <ol
            className="relative hidden grid-cols-4 items-stretch gap-6 lg:grid"
            aria-label="How global delivery works">
            {/* connecting line through the node centres */}
            <span
              className="from-brand-secondary-dark via-brand-secondary to-brand-cta pointer-events-none absolute top-[27px] right-[12.5%] left-[12.5%] h-1 rounded-full bg-gradient-to-r"
              aria-hidden="true"
            />
            {steps.map((step, index) => (
              <li key={step.title} className="flex min-w-0 flex-col items-center">
                <StepNode index={index} />
                <span
                  className="from-brand-secondary/40 to-brand-cta/40 h-6 w-px bg-gradient-to-b"
                  aria-hidden="true"
                />
                <div className="w-full flex-1">
                  <StepCard step={step} index={index} />
                </div>
              </li>
            ))}
          </ol>
        </RevealAnimation>

        {/* ---------- MOBILE / TABLET: vertical process ---------- */}
        <ol className="relative mx-auto max-w-[600px] space-y-5 lg:hidden" aria-label="How global delivery works">
          <span
            className="from-brand-secondary-dark via-brand-secondary to-brand-cta pointer-events-none absolute top-7 bottom-7 left-[26px] w-1 rounded-full bg-gradient-to-b"
            aria-hidden="true"
          />
          {steps.map((step, index) => (
            <li key={step.title}>
              <RevealAnimation delay={0.2 + index * 0.08}>
                <div className="flex items-start gap-4">
                  <StepNode index={index} />
                  <div className="flex-1">
                    <StepCard step={step} index={index} />
                  </div>
                </div>
              </RevealAnimation>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

GlobalPresenceSection3.displayName = 'GlobalPresenceSection3';
export default GlobalPresenceSection3;
