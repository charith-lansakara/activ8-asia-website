'use client';

import { useEffect, useRef, useState } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

const iconBase = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const ClockIcon = ({ className }: { className?: string }) => (
  <svg {...iconBase} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const AwardIcon = ({ className }: { className?: string }) => (
  <svg {...iconBase} className={className}>
    <circle cx="12" cy="9" r="6" />
    <path d="M8.5 14 7 21l5-2.5 5 2.5-1.5-7" />
  </svg>
);

const GrowthIcon = ({ className }: { className?: string }) => (
  <svg {...iconBase} className={className}>
    <path d="M3 17l6-6 4 4 8-8" />
    <path d="M15 7h6v6" />
  </svg>
);

const ShieldCheckIcon = ({ className }: { className?: string }) => (
  <svg {...iconBase} className={className}>
    <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />
    <path d="M8.5 12l2.5 2.5 4.5-5" />
  </svg>
);

const achievements = [
  { id: 'coverage', icon: ClockIcon, number: 100, suffix: '%', label: 'Operational Coverage' },
  { id: 'awards', icon: AwardIcon, number: 7, suffix: '', label: 'Awards' },
  { id: 'growth', icon: GrowthIcon, number: 20, suffix: 'X', label: 'Growth within a year' },
  { id: 'sla', icon: ShieldCheckIcon, number: 95, suffix: '%+', label: 'SLA Adherence' },
];

const CountUp = ({ end, suffix = '', duration = 1500 }: { end: number; suffix?: string; duration?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          setValue(Math.round(end * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      <span className="text-brand-cta">{suffix}</span>
    </span>
  );
};

const Section2 = () => {
  return (
    <section
      className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative mb-4 w-full overflow-hidden bg-gradient-to-br py-12 md:mb-6 md:py-16 lg:mb-8"
      aria-label="Activ8 Asia in numbers">
      {/* dot pattern */}
      <span
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '22px 22px',
        }}
        aria-hidden="true"
      />
      {/* soft glows */}
      <span
        className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-24 size-80 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/25 pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <RevealAnimation delay={0.2}>
          <ul className="grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:gap-y-0">
            {achievements.map((achievement) => (
              <li
                key={achievement.id}
                className="group flex flex-col items-center border-white/15 px-4 text-center even:border-l lg:border-l lg:first:border-l-0">
                <span className="text-brand-secondary-light mb-4 flex size-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition-colors duration-300 group-hover:bg-white/15">
                  <achievement.icon className="size-6" />
                </span>

                <p className="to-brand-secondary-light bg-gradient-to-r from-white bg-clip-text text-4xl leading-none font-bold text-transparent md:text-5xl">
                  <CountUp end={achievement.number} suffix={achievement.suffix} />
                </p>

                <span
                  className="bg-brand-cta mt-3 h-[3px] w-6 rounded-full transition-all duration-300 group-hover:w-10"
                  aria-hidden="true"
                />

                <h3 className="mt-3 max-w-[180px] text-xs leading-snug font-semibold tracking-[0.15em] text-white/70 uppercase">
                  {achievement.label}
                </h3>
              </li>
            ))}
          </ul>
        </RevealAnimation>
      </div>
    </section>
  );
};

Section2.displayName = 'Section2';
export default Section2;
