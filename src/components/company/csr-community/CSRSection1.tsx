'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { useEffect, useRef, useState } from 'react';

const iconBase = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const TreeIcon = ({ className }: { className?: string }) => (
  <svg {...iconBase} className={className}>
    <path d="M12 21v-6" />
    <path d="M12 3c-3 0-5.5 2.4-5.5 5.4 0 .8.2 1.6.5 2.3A4 4 0 0 0 8 18h8a4 4 0 0 0 1-7.3c.3-.7.5-1.5.5-2.3C17.5 5.4 15 3 12 3z" />
  </svg>
);

const StudentIcon = ({ className }: { className?: string }) => (
  <svg {...iconBase} className={className}>
    <path d="M2.5 9 12 4.5 21.5 9 12 13.5z" />
    <path d="M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11" />
    <path d="M21.5 9v5" />
  </svg>
);

const FamilyIcon = ({ className }: { className?: string }) => (
  <svg {...iconBase} className={className}>
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5 10v10h14V10" />
    <path d="M12 17.5s-3-1.8-3-3.8a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2-3 3.8-3 3.8z" />
  </svg>
);

const VolunteerIcon = ({ className }: { className?: string }) => (
  <svg {...iconBase} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

// ⚠ CLIENT TO CONFIRM: all figures below are placeholders
const impactStats = [
  { id: 'trees', icon: TreeIcon, number: 100, suffix: '+', label: 'Trees planted' },
  { id: 'students', icon: StudentIcon, number: 1000, suffix: '+', label: 'Students supported' },
  { id: 'families', icon: FamilyIcon, number: 20, suffix: '+', label: 'Projects' },
  { id: 'volunteer-hours', icon: VolunteerIcon, number: 2000, suffix: '+', label: 'Volunteer hours' },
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
      {value.toLocaleString('en-GB')}
      <span className="text-brand-cta">{suffix}</span>
    </span>
  );
};

const CSRSection1 = () => {
  return (
    <section
      className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative w-full overflow-hidden bg-gradient-to-br py-16 md:py-20 lg:py-24"
      aria-labelledby="csr-impact-heading">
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
        {/* heading */}
        <div className="mx-auto mb-12 max-w-[820px] text-center md:mb-16">
          <RevealAnimation delay={0.1}>
            <h2
              id="csr-impact-heading"
              className="mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white md:text-[44px] xl:text-[52px]">
              Our Impact in{' '}
              <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                Numbers
              </span>
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.15}>
            <span
              className="from-brand-secondary-light to-brand-cta mx-auto block h-1 w-16 rounded-full bg-gradient-to-r"
              aria-hidden="true"
            />
          </RevealAnimation>
        </div>

        {/* stats */}
        <RevealAnimation delay={0.2}>
          <ul className="grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:gap-y-0">
            {impactStats.map((stat) => (
              <li
                key={stat.id}
                className="group flex flex-col items-center border-white/15 px-4 text-center even:border-l lg:border-l lg:first:border-l-0">
                <span className="text-brand-secondary-light mb-4 flex size-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition-colors duration-300 group-hover:bg-white/15">
                  <stat.icon className="size-6" />
                </span>

                <p className="to-brand-secondary-light bg-gradient-to-r from-white bg-clip-text text-4xl leading-none font-bold text-transparent md:text-5xl">
                  <CountUp end={stat.number} suffix={stat.suffix} />
                </p>

                <span
                  className="bg-brand-cta mt-3 h-[3px] w-6 rounded-full transition-all duration-300 group-hover:w-10"
                  aria-hidden="true"
                />

                <h3 className="mt-3 text-xs font-semibold tracking-[0.15em] text-white/70 uppercase">{stat.label}</h3>
              </li>
            ))}
          </ul>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default CSRSection1;
