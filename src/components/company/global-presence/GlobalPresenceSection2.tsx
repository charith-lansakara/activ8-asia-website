import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';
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

interface Reason {
  lead: string;
  text: string;
  icon: ReactNode;
}

const reasons: Reason[] = [
  {
    lead: 'Skilled, English-speaking talent',
    text: 'with strong university and professional training pipelines.',
    icon: (
      <svg {...iconProps}>
        <path d="M2.5 9 12 4.5 21.5 9 12 13.5z" />
        <path d="M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11" />
        <path d="M21.5 9v5" />
      </svg>
    ),
  },
  {
    lead: 'Time zones that work for you:',
    text: 'Sri Lanka (UTC+5:30) overlaps with the UK working day in the afternoon and with Australia in the morning, so work moves forward around the clock.',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    lead: 'Cost efficiency',
    text: 'without cutting quality.',
    icon: (
      <svg {...iconProps}>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
  {
    lead: 'A growing BPO and IT hub',
    text: 'recognised across Asia.',
    icon: (
      <svg {...iconProps}>
        <path d="M3 21h18" />
        <rect x="4" y="10" width="4" height="11" />
        <rect x="10" y="5" width="4" height="16" />
        <rect x="16" y="12" width="4" height="9" />
      </svg>
    ),
  },
];

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const GlobalPresenceSection2 = () => {
  return (
    <section
      className="bg-ns-linen dark:bg-background-6 relative py-16 md:py-20 lg:py-24"
      aria-labelledby="why-sri-lanka-heading">
      {/* soft glows (own clipped layer so the sticky panel keeps working) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="bg-brand-secondary/15 absolute -top-32 -left-32 size-96 rounded-full blur-3xl" />
        <span className="bg-brand-cta/10 absolute -right-32 -bottom-32 size-96 rounded-full blur-3xl" />
      </div>

      <div className="main-container relative z-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* ---------- LEFT: heading panel ---------- */}
          <div className="lg:col-span-5">
            <RevealAnimation delay={0.1} className="lg:sticky lg:top-28">
              <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-[28px] bg-gradient-to-br p-8 md:p-10">
                <span
                  className="bg-brand-cta/25 pointer-events-none absolute -right-20 -bottom-20 size-64 rounded-full blur-3xl"
                  aria-hidden="true"
                />
                <span
                  className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-16 size-56 rounded-full blur-3xl"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                    backgroundSize: '22px 22px',
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 text-center lg:text-left">
                  <h2
                    id="why-sri-lanka-heading"
                    className="mb-8 text-[32px] leading-[1.08] font-extrabold tracking-[-0.03em] text-white md:text-[40px] xl:text-[46px]">
                    Why Global Businesses Outsource to{' '}
                    <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                      Sri Lanka
                    </span>
                  </h2>
                  <LinkButton
                    href="/contact-us"
                    btnClass="btn-lg-v2 border-0 !bg-brand-cta !text-white hover:!bg-brand-cta-hover shadow-[0_14px_35px_rgba(252,71,71,0.35)]">
                    Request a Consultation
                  </LinkButton>
                </div>
              </div>
            </RevealAnimation>
          </div>

          {/* ---------- RIGHT: reasons ---------- */}
          <ul className="space-y-4 lg:col-span-7">
            {reasons.map((reason, index) => {
              const cta = isCta(index);
              return (
                <li key={reason.lead}>
                  <RevealAnimation delay={0.2 + index * 0.08} direction="right" offset={40}>
                    <article
                      className={cn(
                        'group dark:bg-background-5 relative flex items-start gap-5 overflow-hidden rounded-[22px] border bg-white p-6 transition-all duration-500 hover:-translate-y-1 md:gap-6 md:p-7 dark:border-white/10',
                        cta
                          ? 'border-brand-cta/15 hover:border-brand-cta/40 hover:shadow-[0_20px_50px_rgba(252,71,71,0.12)]'
                          : 'border-brand-secondary-200 hover:border-brand-secondary/50 hover:shadow-[0_20px_50px_rgba(127,68,159,0.15)]',
                      )}>
                      {/* left accent bar that grows on hover */}
                      <span
                        className={cn(
                          'absolute inset-y-0 left-0 w-1 origin-top scale-y-0 transition-transform duration-500 group-hover:scale-y-100',
                          cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                        )}
                        aria-hidden="true"
                      />

                      {/* icon */}
                      <span
                        className={cn(
                          'flex size-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-500 group-hover:scale-110 group-hover:text-white',
                          cta
                            ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
                            : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
                        )}>
                        {reason.icon}
                      </span>

                      <p className="dark:text-accent/70 text-neutral-dark/70 pt-1 leading-relaxed md:text-lg">
                        <strong className="dark:text-accent text-neutral-dark font-bold">{reason.lead}</strong>{' '}
                        {reason.text}
                      </p>
                    </article>
                  </RevealAnimation>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

GlobalPresenceSection2.displayName = 'GlobalPresenceSection2';
export default GlobalPresenceSection2;
