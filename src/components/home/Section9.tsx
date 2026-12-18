'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';
import { cn } from '@/utils/cn';
import { useEffect, useRef, useState } from 'react';

/* ---------------- data ---------------- */

const benefits = [
  'Lower operating costs',
  'Achieve more, faster',
  'Stronger governance',
  'Higher productivity',
  'Better compliance',
];

const stats = [
  { value: 150, suffix: '%+', label: 'Revenue increment', note: 'For our clients, within a year.' },
  { value: 40, suffix: '%+', label: 'Cost savings via lean operations' },
  { value: 0, suffix: '', label: 'Downtime' },
];

// ⚠ Country list from the UI reference. Confirm actual regional presence before going live
const countries = ['Singapore', 'Malaysia', 'Philippines', 'Indonesia', 'Vietnam', 'Hong Kong'];

// node positions (%) around the hub for the footprint graphic
const nodePositions = [
  { x: 14, y: 24 },
  { x: 50, y: 8 },
  { x: 86, y: 24 },
  { x: 88, y: 74 },
  { x: 50, y: 92 },
  { x: 12, y: 74 },
];

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

/* ---------------- helpers ---------------- */

const useInView = <T extends HTMLElement>(threshold = 0.2) => {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
};

const CountUp = ({
  end,
  suffix = '',
  start,
  duration = 1600,
}: {
  end: number;
  suffix?: string;
  start: boolean;
  duration?: number;
}) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      setValue(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, end, duration]);

  return (
    <span className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
};

const PanelLabel = ({ children, dark, cta }: { children: string; dark?: boolean; cta?: boolean }) => (
  <span
    className={cn(
      'text-tagline-3 inline-flex items-center gap-2 rounded-full px-3 py-1 font-bold tracking-[0.12em] uppercase',
      dark
        ? 'text-brand-cta bg-white/10 ring-1 ring-white/10'
        : cta
          ? 'bg-brand-cta/10 text-brand-cta'
          : 'bg-brand-secondary-100 text-brand-secondary-dark',
    )}>
    <span
      className={cn('size-1.5 rounded-full', dark || cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark')}
      aria-hidden="true"
    />
    {children}
  </span>
);

/* ---------------- section ---------------- */

const Section9 = () => {
  const { ref: statsRef, inView: statsInView } = useInView<HTMLDivElement>();
  const ringRadius = 52;
  const ringCircumference = 2 * Math.PI * ringRadius;

  return (
    <section
      id="regional-reach"
      className="relative overflow-hidden py-16 md:py-[90px] lg:py-[100px]"
      aria-labelledby="impact-heading">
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
        <div className="space-y-10 md:space-y-14">
          {/* heading */}
          <div className="mx-auto max-w-[680px] space-y-4 text-center">
            <RevealAnimation delay={0.1}>
              <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase">
                <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                Our Impact
              </span>
            </RevealAnimation>
            <RevealAnimation delay={0.15}>
              <h2
                id="impact-heading"
                className="text-secondary dark:text-accent text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                Impact You Can{' '}
                <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                  See and Measure
                </span>
              </h2>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <span
                className="from-brand-secondary-dark to-brand-cta mx-auto block h-1 w-16 rounded-full bg-gradient-to-r"
                aria-hidden="true"
              />
            </RevealAnimation>
          </div>

          {/* panels */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {/* ---------- Panel 1: Multi-Country Impact ---------- */}
            <RevealAnimation delay={0.2} className="h-full">
              <article className="group dark:bg-background-5 border-brand-secondary-200 hover:border-brand-secondary/40 relative flex h-full flex-col overflow-hidden rounded-4xl border bg-white p-7 transition-all duration-500 hover:shadow-[0_30px_70px_rgba(127,68,159,0.15)] lg:p-8 dark:border-white/10">
                <span
                  className="from-brand-secondary-dark to-brand-cta absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
                  aria-hidden="true"
                />
                <span
                  className="bg-brand-secondary-100/60 pointer-events-none absolute -top-20 -right-20 size-48 rounded-full blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex h-full flex-col">
                  <PanelLabel>Multi-Country Impact</PanelLabel>
                  <h3 className="text-secondary dark:text-accent mt-5 mb-7 text-2xl leading-[125%] font-semibold">
                    Seamless Scale Across Borders
                  </h3>

                  <ul className="space-y-3" aria-label="Business benefits">
                    {benefits.map((b, i) => {
                      const cta = isCta(i);
                      return (
                        <li
                          key={b}
                          className={cn(
                            'bg-brand-secondary-50 flex items-center gap-3 rounded-2xl border border-transparent px-4 py-3 transition-all duration-300 hover:translate-x-1 hover:bg-white dark:bg-white/5',
                            cta ? 'hover:border-brand-cta/30' : 'hover:border-brand-secondary-200',
                          )}>
                          <span
                            className={cn(
                              'flex size-7 shrink-0 items-center justify-center rounded-full text-white',
                              cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                            )}>
                            <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden="true">
                              <path
                                d="M3.5 8.5l3 3 6-7"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <span className="text-secondary dark:text-accent font-medium">{b}</span>
                          <span className="text-secondary/20 dark:text-accent/20 ml-auto text-xs font-bold">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            </RevealAnimation>

            {/* ---------- Panel 2: Proven Impact (featured) ---------- */}
            <RevealAnimation delay={0.3} className="h-full">
              <article className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative flex h-full flex-col overflow-hidden rounded-4xl bg-gradient-to-br p-7 text-white shadow-[0_30px_70px_rgba(57,24,74,0.30)] lg:-my-4 lg:p-8 lg:py-12">
                <span
                  className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -right-24 size-64 rounded-full blur-3xl"
                  aria-hidden="true"
                />
                <span
                  className="bg-brand-cta/25 pointer-events-none absolute -bottom-20 -left-16 size-48 rounded-full blur-3xl"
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

                <div ref={statsRef} className="relative z-10 flex h-full flex-col">
                  <PanelLabel dark>Proven Impact</PanelLabel>
                  <h3 className="mt-5 mb-7 text-2xl leading-[125%] font-semibold text-white">
                    Real Results,{' '}
                    <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                      Measured
                    </span>
                  </h3>

                  {/* hero stat with ring */}
                  <div className="mb-6 flex items-center gap-5 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                    <div className="relative size-[120px] shrink-0">
                      <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
                        <circle
                          cx="60"
                          cy="60"
                          r={ringRadius}
                          stroke="rgba(255,255,255,0.12)"
                          strokeWidth="10"
                          fill="none"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r={ringRadius}
                          stroke="url(#a8-ring)"
                          strokeWidth="10"
                          strokeLinecap="round"
                          fill="none"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={
                            statsInView
                              ? ringCircumference * (1 - Math.min(stats[0].value, 100) / 100)
                              : ringCircumference
                          }
                          style={{ transition: 'stroke-dashoffset 1.6s cubic-bezier(0.22,1,0.36,1)' }}
                        />
                        <defs>
                          <linearGradient id="a8-ring" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#c99de1" />
                            <stop offset="100%" stopColor="#fc4747" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold">
                        <CountUp end={stats[0].value} suffix={stats[0].suffix} start={statsInView} />
                      </span>
                    </div>
                    <div>
                      <p className="text-lg leading-snug font-semibold text-white">{stats[0].label}</p>
                      <p className="text-sm text-white/60">{stats[0].note}</p>
                    </div>
                  </div>

                  {/* secondary stats */}
                  <div className="mb-8 grid grid-cols-2 gap-4">
                    {stats.slice(1).map((s) => (
                      <div
                        key={s.label}
                        className="group/stat rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-colors duration-300 hover:bg-white/10">
                        <p className="to-brand-secondary-light bg-gradient-to-r from-white bg-clip-text text-[30px] leading-none font-bold text-transparent sm:text-[34px]">
                          <CountUp end={s.value} suffix={s.suffix} start={statsInView} />
                        </p>
                        <span
                          className="bg-brand-cta mt-3 block h-[3px] w-6 rounded-full transition-all duration-300 group-hover/stat:w-10"
                          aria-hidden="true"
                        />
                        <p className="mt-2 text-sm leading-snug text-white/70">{s.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto flex justify-center lg:justify-start">
                    <LinkButton
                      href="#client-stories"
                      btnClass="btn-md-v2 btn-v2-white !border-0 hover:!bg-brand-cta-hover hover:!text-white">
                      See Our Results
                    </LinkButton>
                  </div>
                </div>
              </article>
            </RevealAnimation>

            {/* ---------- Panel 3: Regional Reach ---------- */}
            <RevealAnimation delay={0.4} className="h-full md:col-span-2 lg:col-span-1">
              <article className="group dark:bg-background-5 border-brand-secondary-200 hover:border-brand-cta/30 relative flex h-full flex-col overflow-hidden rounded-4xl border bg-white p-7 transition-all duration-500 hover:shadow-[0_30px_70px_rgba(252,71,71,0.12)] lg:p-8 dark:border-white/10">
                <span
                  className="from-brand-cta to-brand-secondary absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
                  aria-hidden="true"
                />
                <PanelLabel cta>Regional Reach</PanelLabel>
                <h3 className="text-secondary dark:text-accent mt-5 mb-6 text-2xl leading-[125%] font-semibold">
                  Our Asian Footprint
                </h3>

                {/* hub & spoke graphic */}
                <div
                  className="from-brand-secondary-50 via-brand-secondary-50 to-brand-cta-soft dark:from-brand-primary-700 dark:via-brand-primary-900 dark:to-brand-primary-900 relative mb-6 h-[210px] overflow-hidden rounded-3xl bg-gradient-to-br"
                  aria-hidden="true">
                  {/* dot pattern */}
                  <span
                    className="pointer-events-none absolute inset-0 opacity-[0.35]"
                    style={{
                      backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(127,68,159,0.18) 1px, transparent 0)',
                      backgroundSize: '16px 16px',
                    }}
                  />
                  <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {nodePositions.map((n, i) => (
                      <line
                        key={i}
                        x1="50"
                        y1="50"
                        x2={n.x}
                        y2={n.y}
                        stroke={isCta(i) ? '#fc4747' : '#7f449f'}
                        strokeOpacity="0.35"
                        strokeWidth="0.5"
                        strokeDasharray="1.5 1.5"
                        vectorEffect="non-scaling-stroke"
                      />
                    ))}
                  </svg>

                  {nodePositions.map((n, i) => {
                    const cta = isCta(i);
                    return (
                      <span
                        key={i}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${n.x}%`, top: `${n.y}%` }}>
                        <span
                          className={cn(
                            'absolute inset-0 animate-ping rounded-full',
                            cta ? 'bg-brand-cta/40' : 'bg-brand-secondary/40',
                          )}
                          style={{ animationDelay: `${i * 0.35}s`, animationDuration: '2.4s' }}
                        />
                        <span
                          className={cn(
                            'relative block size-3 rounded-full border-2 border-white shadow',
                            cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                          )}
                        />
                      </span>
                    );
                  })}

                  {/* hub */}
                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span
                      className="bg-brand-cta/30 absolute inset-0 animate-ping rounded-full"
                      style={{ animationDuration: '3s' }}
                    />
                    <span className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative flex items-center gap-1.5 rounded-full bg-gradient-to-br px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white shadow-lg ring-2 ring-white">
                      <span className="bg-brand-cta size-1.5 rounded-full" />
                      Colombo HQ
                    </span>
                  </span>
                </div>

                {/* country list */}
                <ul className="flex flex-wrap gap-2" aria-label="Countries in our regional footprint">
                  {countries.map((c, i) => {
                    const cta = isCta(i);
                    return (
                      <li
                        key={c}
                        className={cn(
                          'text-secondary dark:text-accent border-brand-secondary-200 bg-brand-secondary-50 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors duration-300 dark:border-white/10 dark:bg-white/5',
                          cta
                            ? 'hover:border-brand-cta/40 hover:text-brand-cta'
                            : 'hover:border-brand-secondary-dark/40 hover:text-brand-secondary-dark',
                        )}>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className={cn('size-3.5', cta ? 'text-brand-cta' : 'text-brand-secondary-dark')}
                          aria-hidden="true">
                          <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                          <circle cx="12" cy="9.5" r="2.5" />
                        </svg>
                        {c}
                      </li>
                    );
                  })}
                </ul>
              </article>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section9;
