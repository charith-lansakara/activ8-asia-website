'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { ILifeCard } from '@/interface/life';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';

/** Cards shown before "Show more" (9 = 3 full rows on desktop) */
const INITIAL_VISIBLE = 9;

/* client-safe copy of lifeStoryHref (utils/life uses fs) */
const storyHref = (slug: string) => `/company/life-at-activ8-asia/${slug}/`;

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const FADE_IN = `@keyframes a8LifeIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}`;

const ArrowIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StoryCard = ({ card, cta }: { card: ILifeCard; cta: boolean }) => (
  <Link
    href={storyHref(card.slug)}
    className={cn(
      'group dark:bg-background-5 border-brand-secondary-200 relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-1 dark:border-white/10',
      cta
        ? 'hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
        : 'hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
    )}>
    {/* photo */}
    <div className="bg-brand-secondary-50 relative h-[200px] shrink-0 overflow-hidden">
      <Image
        src={card.image}
        alt={card.title}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <span
        className="from-brand-primary-900/40 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent"
        aria-hidden="true"
      />
      <span
        className={cn(
          'absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow-sm',
          cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
        )}>
        {card.tag}
      </span>
    </div>

    {/* accent bar, grows on hover */}
    <span
      className={cn(
        'h-1 w-full origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100',
        cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
      )}
      aria-hidden="true"
    />

    <div className="flex flex-1 flex-col p-6">
      <h3
        className={cn(
          'dark:text-accent text-neutral-dark mb-2 text-xl leading-snug font-bold transition-colors duration-300',
          cta ? 'group-hover:text-brand-cta' : 'group-hover:text-brand-secondary-dark',
        )}>
        {card.title}
      </h3>
      <p className="dark:text-accent/70 text-neutral-dark/70 mb-6 leading-relaxed">{card.excerpt}</p>
      <span
        className={cn(
          'mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3',
          cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
        )}>
        Read the story
        <ArrowIcon />
      </span>
    </div>
  </Link>
);

const LifeStoriesGrid = ({ cards }: { cards: ILifeCard[] }) => {
  const [expanded, setExpanded] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const initialRest = INITIAL_VISIBLE;
  const hiddenCount = Math.max(cards.length - initialRest, 0);
  const visible = expanded ? cards : cards.slice(0, initialRest);

  const toggle = () => {
    if (expanded) topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setExpanded((v) => !v);
  };

  return (
    <div>
      <style>{FADE_IN}</style>
      {/* scroll target when collapsing (RevealAnimation owns the outer refs) */}
      <div ref={topRef} className="scroll-mt-32" aria-hidden="true" />

      <ul id="life-stories-list" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {visible.map((card, i) => {
          const cta = isCta(i);
          const isExtra = i >= initialRest;
          return (
            <li
              key={card.slug}
              style={
                isExtra
                  ? { animation: `a8LifeIn .55s cubic-bezier(.22,1,.36,1) ${(i - initialRest) * 70}ms both` }
                  : undefined
              }>
              {isExtra ? (
                <StoryCard card={card} cta={cta} />
              ) : (
                <RevealAnimation delay={0.25 + i * 0.07} className="h-full">
                  <div className="h-full">
                    <StoryCard card={card} cta={cta} />
                  </div>
                </RevealAnimation>
              )}
            </li>
          );
        })}
      </ul>

      {/* show more / less */}
      {hiddenCount > 0 && (
        <div className="mt-10 flex justify-center md:mt-12">
          <button
            type="button"
            onClick={toggle}
            aria-expanded={expanded}
            aria-controls="life-stories-list"
            className="group border-brand-secondary-200 hover:border-brand-secondary-dark text-brand-secondary-dark hover:bg-brand-secondary-dark dark:bg-background-5 inline-flex cursor-pointer items-center gap-2.5 rounded-full border bg-white px-6 py-3 font-semibold shadow-[0_10px_30px_rgba(127,68,159,0.10)] transition-all duration-300 hover:text-white dark:border-white/10">
            {expanded ? 'Show less' : 'Show more moments'}
            {!expanded && (
              <span className="bg-brand-secondary-100 text-brand-secondary-dark group-hover:text-brand-secondary-dark rounded-full px-2 py-0.5 text-xs font-bold transition-colors duration-300 group-hover:bg-white">
                +{hiddenCount}
              </span>
            )}
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className={cn('size-4 transition-transform duration-300', expanded && 'rotate-180')}
              aria-hidden="true">
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default LifeStoriesGrid;
