import { IIndustryCta } from '@/interface/industries';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { ReactNode } from 'react';

/* alternate purple / CTA accents */
export const isCta = (index: number) => index % 2 === 1;

/* bold section heading, shared by every industry section */
export const headingClass =
  'text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]';

export const ArrowIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CheckIcon = ({ className = 'size-3' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* soft pill badge with a dot */
export const SectionBadge = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <span
    className={cn(
      'text-tagline-3 mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase',
      dark ? 'text-brand-cta bg-white/10 ring-1 ring-white/15' : 'bg-brand-secondary-100 text-brand-secondary-dark',
    )}>
    <span className={cn('size-1.5 rounded-full', dark ? 'bg-brand-cta' : 'bg-brand-secondary-dark')} aria-hidden="true" />
    {children}
  </span>
);

/* gradient heading highlight */
export const Highlight = ({ children, onDark }: { children: ReactNode; onDark?: boolean }) => (
  <span
    className={cn(
      'bg-gradient-to-r bg-clip-text text-transparent',
      onDark
        ? 'from-brand-secondary-light via-brand-secondary to-brand-cta via-70%'
        : 'from-brand-secondary-dark to-brand-cta',
    )}>
    {children}
  </span>
);

/* renders a heading string, wrapping the `highlight` part (if found) in the gradient */
export const HeadingText = ({ text, highlight, onDark }: { text: string; highlight?: string; onDark?: boolean }) => {
  const start = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || start === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, start)}
      <Highlight onDark={onDark}>{highlight}</Highlight>
      {text.slice(start + highlight.length)}
    </>
  );
};

/* pill button with an arrow circle: primary = CTA red, secondary = outline */
export const PillButton = ({
  cta,
  variant = 'primary',
  onDark,
  className,
}: {
  cta: IIndustryCta;
  variant?: 'primary' | 'secondary' | 'purple';
  onDark?: boolean;
  className?: string;
}) => {
  if (variant === 'secondary') {
    return (
      <Link
        href={cta.href}
        className={cn(
          'inline-flex max-w-full items-center justify-center rounded-full border px-6 py-[15px] text-sm font-semibold transition-all duration-300',
          onDark
            ? 'border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20'
            : 'border-brand-secondary-200 text-neutral-dark hover:border-brand-secondary-dark hover:text-brand-secondary-dark bg-white',
          className,
        )}>
        {cta.label}
      </Link>
    );
  }

  const purple = variant === 'purple';
  return (
    <Link
      href={cta.href}
      className={cn(
        'group inline-flex max-w-full items-center gap-4 rounded-full py-2 pr-2 pl-6 text-sm font-semibold text-white transition-all duration-300',
        purple
          ? 'bg-brand-secondary-dark hover:bg-brand-primary hover:shadow-[0_14px_34px_rgba(127,68,159,0.35)]'
          : 'bg-brand-cta hover:bg-brand-cta-hover shadow-[0_14px_35px_rgba(252,71,71,0.30)]',
        className,
      )}>
      <span>{cta.label}</span>
      <span
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:translate-x-1',
          purple ? 'text-brand-secondary-dark' : 'text-brand-cta',
        )}>
        <ArrowIcon />
      </span>
    </Link>
  );
};

/* faint dot pattern for dark panels */
export const DotPattern = ({ opacity = 0.06 }: { opacity?: number }) => (
  <span
    className="pointer-events-none absolute inset-0"
    style={{
      opacity,
      backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
      backgroundSize: '22px 22px',
    }}
    aria-hidden="true"
  />
);

/* plain uppercase eyebrow above a section heading */
export const Eyebrow = ({ children, onDark }: { children: ReactNode; onDark?: boolean }) => (
  <p
    className={cn(
      'mb-4 text-xs font-bold tracking-[0.14em] uppercase',
      onDark ? 'text-brand-cta' : 'text-brand-secondary-dark',
    )}>
    {children}
  </p>
);
