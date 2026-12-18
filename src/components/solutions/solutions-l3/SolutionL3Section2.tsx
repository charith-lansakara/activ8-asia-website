'use client';

import { IL3Stat } from '@/interface/solutions';
import { cn } from '@/utils/cn';
import { useEffect, useRef, useState } from 'react';
import RevealAnimation from '../../animation/RevealAnimation';

interface Props {
  stats: IL3Stat[];
  label: string;
}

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

const SolutionL3Section2 = ({ stats, label }: Props) => {
  if (!stats.length) return null;
  const isOdd = stats.length % 2 === 1;

  return (
    <section
      className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden bg-gradient-to-br"
      aria-label={label}>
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
          <ul className="grid grid-cols-2 py-10 md:grid-cols-4 md:py-12 lg:py-14">
            {stats.map((stat, index) => (
              <li
                key={stat.label}
                className={cn(
                  'group flex flex-col items-center justify-center px-4 py-5 text-center md:py-2',
                  // vertical dividers from tablet up
                  index !== stats.length - 1 && 'md:border-r md:border-white/15',
                  // odd count: last item spans full width on mobile so the grid stays balanced
                  isOdd && index === stats.length - 1 && 'col-span-2 md:col-span-1',
                )}>
                <p className="to-brand-secondary-light bg-gradient-to-r from-white bg-clip-text text-[40px] leading-none font-extrabold tracking-[-0.03em] text-transparent transition-transform duration-300 group-hover:scale-105 md:text-[44px] xl:text-[52px]">
                  {stat.display ?? <CountUp end={stat.number ?? 0} prefix={stat.prefix} suffix={stat.suffix} />}
                </p>
                <span
                  className="bg-brand-cta mt-3 block h-[3px] w-6 rounded-full transition-all duration-300 group-hover:w-10"
                  aria-hidden="true"
                />
                <p className="mt-3 text-[11px] font-semibold tracking-[0.14em] text-white/70 uppercase">{stat.label}</p>
              </li>
            ))}
          </ul>
        </RevealAnimation>
      </div>
    </section>
  );
};

SolutionL3Section2.displayName = 'SolutionL3Section2';
export default SolutionL3Section2;
