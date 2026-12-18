'use client';

import SolutionIcon from '@/components/solutions/SolutionIcon';
import { IL2CapabilityItem, IL2Capabilities } from '@/interface/solutions';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { useState } from 'react';
import RevealAnimation from '../../animation/RevealAnimation';

interface Props {
  capabilities: IL2Capabilities;
  items: IL2CapabilityItem[];
  parentSlug: string;
}

const CapabilityCard = ({
  item,
  number,
  href,
  animate,
  cta,
}: {
  item: IL2CapabilityItem;
  number: string;
  href: string;
  animate?: boolean;
  cta?: boolean; // alternate purple / CTA accent
}) => (
  <article
    className={cn(
      'group dark:bg-background-5 relative flex h-full flex-col overflow-hidden rounded-[22px] border border-transparent bg-white p-6 transition-all duration-300 hover:-translate-y-1 md:p-7',
      cta
        ? 'hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
        : 'hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
      animate && 'a8-card-in',
    )}>
    {/* top accent bar */}
    <span
      className={cn(
        'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
        cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
      )}
      aria-hidden="true"
    />

    <span
      className={cn(
        'mb-5 flex size-11 items-center justify-center rounded-xl transition-colors duration-300 group-hover:text-white',
        cta
          ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
          : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
      )}>
      <SolutionIcon name={item.icon} />
    </span>
    <p
      className={cn(
        'mb-2 text-[11px] font-bold tracking-[0.12em] uppercase',
        cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
      )}>
      {number}. {item.title}
    </p>
    <h3 className="dark:text-accent text-neutral-dark mb-2 text-lg font-bold tracking-[-0.01em]">{item.heading}</h3>
    <p className="dark:text-accent/60 text-neutral-dark/60 mb-6 text-sm leading-relaxed">{item.description}</p>
    <Link
      href={href}
      className={cn(
        'mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3',
        cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
      )}>
      {item.ctaLabel} <span aria-hidden="true">→</span>
    </Link>
  </article>
);

const SolutionL2Section2 = ({ capabilities, items, parentSlug }: Props) => {
  const initialCount = capabilities.initialCount ?? 6;

  const [showAll, setShowAll] = useState(false);

  if (!items.length) return null;

  const visible = showAll ? items : items.slice(0, initialCount);
  const hiddenCount = items.length - initialCount;

  return (
    <section
      className="dark:bg-background-6 bg-neutral-light py-14 md:py-20 lg:py-24"
      aria-labelledby="capabilities-heading">
      <style>{`
        @keyframes a8-card-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .a8-card-in { animation: a8-card-in 0.5s cubic-bezier(0.22,1,0.36,1) both; }
        @media (prefers-reduced-motion: reduce) { .a8-card-in { animation: none; } }
      `}</style>

      <div className="main-container">
        <div className="bg-brand-secondary-100 dark:bg-brand-primary-900 relative overflow-hidden rounded-[32px] p-6 sm:p-8 md:p-12 lg:p-14">
          {/* soft glows */}
          <span
            className="bg-brand-secondary/20 pointer-events-none absolute -top-24 -right-24 size-80 rounded-full blur-3xl"
            aria-hidden="true"
          />
          <span
            className="bg-brand-cta/10 pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full blur-3xl"
            aria-hidden="true"
          />

          {/* heading */}
          <div className="relative mx-auto mb-10 max-w-[620px] text-center md:mb-12 lg:mx-0 lg:text-left">
            <RevealAnimation delay={0.1}>
              <span className="bg-brand-cta/10 text-brand-cta mb-5 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase">
                {capabilities.badge}
              </span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2
                id="capabilities-heading"
                className="dark:text-accent text-neutral-dark mb-4 text-[32px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[42px] xl:text-[48px]">
                {capabilities.heading}
              </h2>
            </RevealAnimation>
            {capabilities.description && (
              <RevealAnimation delay={0.3}>
                <p className="dark:text-accent/60 text-neutral-dark/60 mx-auto max-w-[440px] text-base leading-relaxed lg:mx-0">
                  {capabilities.description}
                </p>
              </RevealAnimation>
            )}
          </div>

          {/* cards */}
          <div
            className="relative grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3"
            id="capabilities-grid">
            {visible.map((item, index) => (
              <RevealAnimation key={item.slug} delay={0.3 + Math.min(index, 5) * 0.06}>
                <div className="h-full">
                  <CapabilityCard
                    item={item}
                    number={String(index + 1).padStart(2, '0')}
                    href={`/solutions/${parentSlug}/${item.slug}`}
                    animate={index >= initialCount}
                    cta={index % 2 === 1}
                  />
                </div>
              </RevealAnimation>
            ))}
          </div>

          {/* more button — only renders when there are more than initialCount cards */}
          {hiddenCount > 0 && (
            <div className="relative mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                aria-expanded={showAll}
                aria-controls="capabilities-grid"
                className="group bg-neutral-dark inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-6 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_12px_30px_rgba(252,71,71,0.25)]">
                {showAll ? 'Show less' : `View all solutions (+${hiddenCount})`}
                <span
                  className={cn(
                    'bg-brand-cta flex size-9 items-center justify-center rounded-full text-white transition-transform duration-300',
                    showAll && 'rotate-180',
                  )}>
                  <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden="true">
                    <path
                      d="M5 8l5 5 5-5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SolutionL2Section2;
