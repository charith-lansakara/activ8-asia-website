import RevealAnimation from '@/components/animation/RevealAnimation';
import { IL3AiSectionHeading } from '@/interface/solutions';
import { cn } from '@/utils/cn';
import { ReactNode } from 'react';

/* Shared bits for the AI-template L3 sections (same patterns as home / industries / L2) */

/* alternate purple / CTA accents */
export const isCta = (index: number) => index % 2 === 1;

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

/* check in a soft tile: purple or CTA */
export const CheckTile = ({ cta }: { cta?: boolean }) => (
  <span
    className={cn(
      'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md',
      cta ? 'bg-brand-cta-soft text-brand-cta-dark' : 'bg-brand-secondary-100 text-brand-secondary-dark',
    )}
    aria-hidden="true">
    <CheckIcon />
  </span>
);

/* soft pill badge with a dot */
export const SectionBadge = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <span
    className={cn(
      'text-tagline-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase',
      dark ? 'text-brand-cta bg-white/10 ring-1 ring-white/15' : 'bg-brand-secondary-100 text-brand-secondary-dark',
    )}>
    <span className={cn('size-1.5 rounded-full', dark ? 'bg-brand-cta' : 'bg-brand-secondary-dark')} aria-hidden="true" />
    {children}
  </span>
);

/* wraps the `highlight` part of a heading (if found) in the brand gradient */
export const HeadingText = ({ text, highlight, onDark }: { text: string; highlight?: string; onDark?: boolean }) => {
  const start = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || start === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, start)}
      <span
        className={cn(
          'bg-gradient-to-r bg-clip-text text-transparent',
          onDark
            ? 'from-brand-secondary-light via-brand-secondary to-brand-cta via-70%'
            : 'from-brand-secondary-dark to-brand-cta',
        )}>
        {highlight}
      </span>
      {text.slice(start + highlight.length)}
    </>
  );
};

/* centred section heading: badge, H2 with gradient highlight, gradient bar, description */
export const SectionHeading = ({ data, id }: { data: Partial<IL3AiSectionHeading>; id: string }) => (
  <div className="mx-auto mb-10 max-w-[760px] space-y-4 text-center md:mb-14">
    {data.badge && (
      <RevealAnimation delay={0.1}>
        <div>
          <SectionBadge>{data.badge}</SectionBadge>
        </div>
      </RevealAnimation>
    )}
    {data.heading && (
      <RevealAnimation delay={0.15}>
        <h2 id={id} className={cn('dark:text-accent text-neutral-dark', headingClass)}>
          <HeadingText text={data.heading} highlight={data.highlight} />
        </h2>
      </RevealAnimation>
    )}
    <RevealAnimation delay={0.2}>
      <span
        className="from-brand-secondary-dark to-brand-cta mx-auto block h-1 w-16 rounded-full bg-gradient-to-r"
        aria-hidden="true"
      />
    </RevealAnimation>
    {data.description && (
      <RevealAnimation delay={0.25}>
        <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
          {data.description}
        </p>
      </RevealAnimation>
    )}
  </div>
);

/* soft brand glows used behind sections */
export const SectionGlows = () => (
  <>
    <span
      className="bg-brand-secondary/15 pointer-events-none absolute top-20 -left-32 size-96 rounded-full blur-3xl"
      aria-hidden="true"
    />
    <span
      className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-20 size-96 rounded-full blur-3xl"
      aria-hidden="true"
    />
  </>
);
