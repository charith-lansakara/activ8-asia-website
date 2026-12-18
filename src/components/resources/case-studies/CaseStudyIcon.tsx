import IndustryIcon from '@/components/industries/IndustryIcon';
import type { ReactNode } from 'react';

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

/* Industry icons from the case study content doc: car, pizza slice, card, sparkle, graduation cap */
const paths: Record<string, ReactNode> = {
  car: (
    <>
      <path d="M5 16.5V12l1.8-4.6A2 2 0 0 1 8.7 6h6.6a2 2 0 0 1 1.9 1.4L19 12v4.5" />
      <path d="M3.5 16.5h17M5 12h14" />
      <circle cx="7.5" cy="16.5" r="1.8" />
      <circle cx="16.5" cy="16.5" r="1.8" />
    </>
  ),
  pizza: (
    <>
      <path d="M12 21L3.5 6.5a14 14 0 0 1 17 0L12 21z" />
      <path d="M4.8 9a11 11 0 0 1 14.4 0" />
      <circle cx="10" cy="11.5" r="1" />
      <circle cx="13.5" cy="14" r="1" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3 10h18M7 15h3" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z" />
      <path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" />
    </>
  ),
  graduation: (
    <>
      <path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z" />
      <path d="M6.5 11.5V16c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3v-4.5M21.5 9.5V15" />
    </>
  ),
};

/* Falls back to the industries icon set for any other name */
const CaseStudyIcon = ({ name, className = 'size-5' }: { name?: string; className?: string }) => {
  const key = name || 'briefcase';
  if (paths[key]) {
    return (
      <svg {...base} className={className}>
        {paths[key]}
      </svg>
    );
  }
  return <IndustryIcon name={key} className={className} />;
};

export default CaseStudyIcon;
