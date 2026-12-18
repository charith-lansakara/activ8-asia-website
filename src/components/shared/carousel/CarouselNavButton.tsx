import { cn } from '@/utils/cn';
import { ButtonHTMLAttributes } from 'react';

interface CarouselNavButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'aria-label'> {
  dir: 'prev' | 'next';
  /** accessible name, e.g. "Previous testimonials" */
  label: string;
}

/** Round Previous / Next arrow used by the looping carousels. */
const CarouselNavButton = ({ dir, label, className, ...rest }: CarouselNavButtonProps) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    {...rest}
    className={cn(
      'border-brand-secondary-200 text-brand-secondary-dark flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border bg-white shadow-[0_8px_24px_rgba(127,68,159,0.18)] transition-all duration-300 md:size-12',
      'hover:bg-brand-secondary-dark hover:border-brand-secondary-dark hover:scale-105 hover:text-white active:scale-95',
      'focus-visible:ring-brand-secondary focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
      'dark:bg-background-5 dark:text-accent dark:border-white/10 dark:hover:bg-brand-secondary-dark',
      className,
    )}>
    <svg viewBox="0 0 16 16" fill="none" className="size-4 md:size-5" aria-hidden="true">
      <path
        d={dir === 'prev' ? 'M10 3.5L5.5 8l4.5 4.5' : 'M6 3.5L10.5 8 6 12.5'}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

export default CarouselNavButton;
