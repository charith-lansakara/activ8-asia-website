import { cn } from '@/utils/cn';
import { ReactNode } from 'react';

/* plain uppercase eyebrow, same style as the other company pages */
export const Eyebrow = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn('text-brand-secondary-dark mb-4 text-sm font-semibold tracking-[0.18em] uppercase', className)}>{children}</p>
);

/* round check used in result lists */
export const CheckDot = ({ className }: { className?: string }) => (
  <span
    className={cn('bg-brand-cta flex size-6 shrink-0 items-center justify-center rounded-full text-white', className)}
    aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none" className="size-3">
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

/* small tick for light lists */
export const Tick = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" className={cn('text-brand-cta size-4 shrink-0', className)} aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const TrendIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path d="M3 17l6-6 4 4 8-8M15 7h6v6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* section title, same weight as every other page */
export const sectionTitleClass =
  'dark:text-accent text-neutral-dark text-[30px] leading-[1.08] font-extrabold tracking-[-0.03em] md:text-[40px] xl:text-[46px]';
