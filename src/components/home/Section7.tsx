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

const pillars: { label: string; icon: ReactNode }[] = [
  {
    label: 'Discovery',
    icon: (
      <svg {...iconProps}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="M20 20l-4.2-4.2" />
      </svg>
    ),
  },
  {
    label: 'Global Delivery',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z" />
      </svg>
    ),
  },
  {
    label: 'Seamless Execution',
    icon: (
      <svg {...iconProps}>
        <path d="M4 7h11l-3-3M20 17H9l3 3" />
      </svg>
    ),
  },
  {
    label: 'High-Quality Outcomes',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.6 6.7 19.5l1.1-6L3.4 9.3l6-.8z" />
      </svg>
    ),
  },
  {
    label: 'Compliance',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6L12 3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    label: 'Stronger Execution',
    icon: (
      <svg {...iconProps}>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
];

// 6 pillars x2 = 12 evenly spaced items so the visible arc is always filled
const orbitItems = [...pillars, ...pillars];
const ORBIT_DURATION = '90s';

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const pointOnCircle = (index: number, total: number) => {
  const angle = (index / total) * 2 * Math.PI - Math.PI / 2; // start at top
  return { left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` };
};

// fades the ring out softly toward the bottom (no hard cut, works in dark mode)
const orbitMask = 'linear-gradient(to bottom, #000 0%, #000 42%, rgba(0,0,0,0.35) 62%, transparent 80%)';

const Section7 = () => {
  return (
    <section
      className="relative overflow-hidden py-[60px] md:py-[80px] lg:py-[100px]"
      aria-labelledby="more-than-outsourcing-heading">
      <style>{`
        @keyframes a8-orbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes a8-orbit-reverse { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
        .a8-orbit, .a8-orbit-reverse { will-change: transform; backface-visibility: hidden; }
        .a8-orbit { animation: a8-orbit ${ORBIT_DURATION} linear infinite; }
        .a8-orbit-reverse { animation: a8-orbit-reverse ${ORBIT_DURATION} linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .a8-orbit, .a8-orbit-reverse { animation: none !important; }
        }
      `}</style>

      {/* soft glows behind the content */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-1/2 left-1/2 size-[520px] -translate-x-[70%] -translate-y-1/4 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute top-1/2 left-1/2 size-[420px] -translate-x-[10%] -translate-y-[10%] rounded-full blur-3xl"
        aria-hidden="true"
      />

      <RevealAnimation delay={0.1}>
        <div className="relative mx-auto max-w-[1600px] md:h-[640px] lg:h-[720px] xl:h-[800px]">
          {/* ---------- rotating circle (md and up) ---------- */}
          <div
            className="pointer-events-none absolute inset-0 z-10 hidden overflow-hidden md:block"
            style={{ maskImage: orbitMask, WebkitMaskImage: orbitMask }}
            aria-hidden="true">
            <div className="absolute top-[60px] left-1/2 -translate-x-1/2">
              <div className="relative aspect-square w-[760px] lg:w-[990px] xl:w-[1240px] 2xl:w-[1360px]">
                {/* static tracks */}
                <div className="border-brand-secondary-dark/20 absolute inset-0 rounded-full border" />
                <div className="border-brand-cta/20 absolute inset-[14%] rounded-full border border-dashed" />
                <div className="border-brand-secondary-dark/10 absolute inset-[28%] rounded-full border" />

                {/* rotating ring */}
                <ul className="a8-orbit absolute inset-0">
                  {orbitItems.map((p, i) => {
                    const cta = isCta(i);
                    return (
                      <li
                        key={`${p.label}-${i}`}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                        style={pointOnCircle(i, orbitItems.length)}>
                        {/* counter-rotate so each item stays upright */}
                        <div className="a8-orbit-reverse">
                          <div className="flex flex-col items-center gap-3">
                            <span
                              className={cn(
                                'from-brand-primary-900 via-brand-primary-700 to-brand-primary flex size-[64px] items-center justify-center rounded-full bg-gradient-to-br ring-[10px] ring-[#F4EFE7] lg:size-[72px] dark:ring-white/10',
                                cta
                                  ? 'text-brand-cta shadow-[0_10px_30px_rgba(252,71,71,0.25)]'
                                  : 'text-brand-secondary-light shadow-[0_10px_30px_rgba(57,24,74,0.30)]',
                              )}>
                              {p.icon}
                            </span>
                            <span className="text-secondary dark:text-accent dark:bg-background-5 text-tagline-3 border-brand-secondary-200 inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1 font-semibold whitespace-nowrap shadow-[0_6px_20px_rgba(127,68,159,0.10)] dark:border-white/10">
                              <span
                                className={cn(
                                  'size-1.5 rounded-full',
                                  cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                                )}
                                aria-hidden="true"
                              />
                              {p.label}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* ---------- content ---------- */}
          <div className="main-container relative z-30">
            <div className="space-y-12 md:pt-[250px] lg:pt-[310px] xl:pt-[360px]">
              <div className="space-y-4 text-center">
                <RevealAnimation delay={0.2}>
                  <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase">
                    <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                    Why Activ8 Asia
                  </span>
                </RevealAnimation>
                <div className="space-y-3">
                  <RevealAnimation delay={0.3}>
                    <h2
                      id="more-than-outsourcing-heading"
                      className="text-secondary dark:text-accent mx-auto max-w-[640px] text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                      More Than Outsourcing.{' '}
                      <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                        Built For Your Business.
                      </span>
                    </h2>
                  </RevealAnimation>
                  <RevealAnimation delay={0.35}>
                    <span
                      className="from-brand-secondary-dark to-brand-cta mx-auto block h-1 w-16 rounded-full bg-gradient-to-r"
                      aria-hidden="true"
                    />
                  </RevealAnimation>
                  <RevealAnimation delay={0.4}>
                    <p className="text-secondary/70 dark:text-accent/70 mx-auto max-w-[460px] text-center">
                      From discovery to delivery, every engagement is shaped around how your business works, with
                      compliance, quality and accountability built in.
                    </p>
                  </RevealAnimation>
                </div>
              </div>

              <RevealAnimation delay={0.5} offset={10}>
                <div className="text-center">
                  <LinkButton
                    href="#lead-form"
                    btnClass="btn-lg-v2 lg:btn-xl-v2 border-0 !bg-brand-secondary-dark !text-white hover:!bg-brand-primary">
                    Speak With Our Team
                  </LinkButton>
                </div>
              </RevealAnimation>

              {/* mobile: grid fallback */}
              <ul className="grid grid-cols-2 gap-3 md:hidden" aria-label="What sets Activ8 Asia apart">
                {pillars.map((p, i) => {
                  const cta = isCta(i);
                  return (
                    <li key={p.label}>
                      <RevealAnimation delay={0.55 + i * 0.05} className="h-full">
                        <div
                          className={cn(
                            'dark:bg-background-5 relative flex h-full flex-col items-center gap-2 overflow-hidden rounded-2xl border bg-white p-4 text-center dark:border-white/10',
                            cta ? 'border-brand-cta/20' : 'border-brand-secondary-200',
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
                              'from-brand-primary-900 to-brand-primary flex size-11 items-center justify-center rounded-full bg-gradient-to-br',
                              cta ? 'text-brand-cta' : 'text-brand-secondary-light',
                            )}>
                            {p.icon}
                          </span>
                          <span className="text-secondary dark:text-accent text-tagline-2 font-semibold">
                            {p.label}
                          </span>
                        </div>
                      </RevealAnimation>
                    </li>
                  );
                })}
              </ul>

              {/* screen-reader list (ring is decorative) */}
              <ul className="sr-only">
                {pillars.map((p) => (
                  <li key={p.label}>{p.label}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </RevealAnimation>
    </section>
  );
};

export default Section7;
