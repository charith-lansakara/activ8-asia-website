'use client';

import { cn } from '@/utils/cn';
import { useEffect, useRef, useState } from 'react';
import RevealAnimation from '../../animation/RevealAnimation';

// ⚠ ADD THE MONTHLY CALL VOLUME HERE (e.g. 250000). While it is null, the "Calls in a month" stat is hidden.
const CALLS_PER_MONTH: number | null = null;

interface Stat {
  id: string;
  prefix: string;
  number: number | null;
  suffix: string;
  label: string;
}

const allStats: Stat[] = [
  { id: 'clients', prefix: '', number: 30, suffix: '+', label: 'Clients' },
  { id: 'growth', prefix: '', number: 20, suffix: 'X', label: 'Growth in a year' },
  { id: 'calls', prefix: '', number: CALLS_PER_MONTH, suffix: '+', label: 'Calls in a month' },
  { id: 'revenue', prefix: '', number: 150, suffix: '%', label: 'Revenue increment for clients' },
];

// a stat without a number is never shown as 0
const stats = allStats.filter((s): s is Stat & { number: number } => s.number !== null);

/* columns follow the number of stats, so the row is always balanced */
const LG_COLS: Record<number, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
};
const MD_COLS: Record<number, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
  5: 'md:grid-cols-3',
};

const CountUp = ({
  end,
  prefix = '',
  suffix = '',
  duration = 1600,
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) => {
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
      {prefix}
      {value.toLocaleString('en-US')}
      {suffix}
    </span>
  );
};

const SolutionL1Section2 = () => {
  const isOdd = stats.length % 2 === 1;

  return (
    <section
      className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden bg-gradient-to-br"
      aria-label="Activ8 Asia in numbers">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/30 pointer-events-none absolute -top-24 left-[5%] size-72 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/20 pointer-events-none absolute right-[5%] -bottom-24 size-72 rounded-full blur-3xl"
        aria-hidden="true"
      />

      {/* dot pattern */}
      <span
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '22px 22px',
        }}
        aria-hidden="true"
      />

      <div className="main-container relative">
        <RevealAnimation delay={0.1}>
          <ul className={cn('grid grid-cols-2 py-10 md:py-12 lg:py-14', MD_COLS[stats.length], LG_COLS[stats.length])}>
            {stats.map((stat, index) => (
              <li
                key={stat.id}
                className={cn(
                  'group flex flex-col items-center justify-start px-3 py-5 text-center sm:px-4 lg:py-2',
                  // vertical dividers between stats on tablet/desktop (single row)
                  index !== stats.length - 1 && stats.length <= 4 && 'md:border-r md:border-white/15',
                  index !== stats.length - 1 && stats.length === 5 && 'lg:border-r lg:border-white/15',
                  // odd count: last item spans full width on mobile so the grid stays balanced
                  isOdd && index === stats.length - 1 && 'col-span-2 md:col-span-1',
                )}>
                <p className="to-brand-secondary-light bg-gradient-to-r from-white bg-clip-text text-[32px] leading-none font-extrabold tracking-[-0.03em] text-transparent transition-transform duration-300 group-hover:scale-105 sm:text-[40px] md:text-[40px] lg:text-[44px] xl:text-[52px]">
                  <CountUp end={stat.number} prefix={stat.prefix} suffix={stat.suffix} />
                </p>
                <span
                  className="bg-brand-cta mt-3 block h-[3px] w-6 rounded-full transition-all duration-300 group-hover:w-10"
                  aria-hidden="true"
                />
                <p className="mt-3 max-w-[200px] text-[11px] leading-snug font-semibold tracking-[0.14em] text-white/70 uppercase">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </RevealAnimation>
      </div>
    </section>
  );
};

SolutionL1Section2.displayName = 'SolutionL1Section2';
export default SolutionL1Section2;
