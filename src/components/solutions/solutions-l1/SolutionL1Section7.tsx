'use client';

import { StoryDialog, TestimonialCard } from '@/components/home/Section10';
import CarouselNavButton from '@/components/shared/carousel/CarouselNavButton';
import { testimonials } from '@/data/testimonials';
import { LOOP_COPIES, useLoopScroller } from '@/hooks/useLoopScroller';
import { cn } from '@/utils/cn';
import { useCallback, useState } from 'react';
import RevealAnimation from '../../animation/RevealAnimation';

interface ReviewsProps {
  className?: string;
}

// Client quotes: src/data/testimonials.ts (Dileep's quote is featured in SolutionL1Section5, so it's not repeated here)
const items = testimonials.filter((t) => t.id !== 'dileep-udara-shyamantha');

const CARD_GAP = 32; // matches `gap-8` / `pr-8` below

/** Previous / Next moves whole cards: one on phones, a couple on wide screens */
const getCardStep = (scroller: HTMLDivElement) => {
  const card = scroller.querySelector('article');
  if (!card) return scroller.clientWidth * 0.7;
  const unit = card.offsetWidth + CARD_GAP;
  return Math.max(1, Math.floor(scroller.clientWidth / unit) - 1) * unit;
};

/* edge fades in the section background colour (inline, so they can't be purged) */
const fade = (dir: 'right' | 'left') => ({
  background: `linear-gradient(to ${dir}, var(--color-neutral-light), transparent)`,
});

const SolutionL1Section7 = ({ className }: ReviewsProps) => {
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [],
  );

  const { scrollerRef, groupRef, scrollerProps, controlProps, page } = useLoopScroller({
    speed: 35,
    paused: active !== null, // hold still while a story is open
    getStep: getCardStep,
  });

  return (
    <section
      className={cn('bg-neutral-light relative overflow-hidden py-14 md:py-20 lg:py-24 dark:bg-background-6', className)}
      aria-labelledby="client-stories-heading">
      <div className="main-container">
        {/* heading */}
        <div className="mb-10 text-center md:mb-12">
          <RevealAnimation delay={0.1}>
            <span className="mb-5 inline-block rounded-full bg-brand-cta px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] text-neutral-dark uppercase">
              Client stories
            </span>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h2
              id="client-stories-heading"
              className="dark:text-accent text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] text-neutral-dark md:text-[44px] xl:text-[52px]">
              What our clients say.
            </h2>
          </RevealAnimation>
        </div>
      </div>

      {/* cards: looping horizontal carousel (same as the home page) */}
      <RevealAnimation delay={0.3}>
        <div>
          <div className="relative z-10">
            <div
              className="pointer-events-none absolute top-0 left-0 z-40 h-full w-[10%] md:w-[16%]"
              style={fade('right')}
            />
            <div
              className="pointer-events-none absolute top-0 right-0 z-40 h-full w-[10%] md:w-[16%]"
              style={fade('left')}
            />

            {/* paused on hover / focus / while a story is open; drag, swipe or use the buttons to move it */}
            <div
              ref={scrollerRef}
              role="region"
              aria-label="Client testimonials. Use the previous and next buttons or the arrow keys to scroll."
              tabIndex={0}
              {...scrollerProps}
              className="flex w-full cursor-grab overflow-x-auto overflow-y-hidden overscroll-x-contain py-6 select-none [scrollbar-width:none] focus-visible:outline-none active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
              style={{ WebkitOverflowScrolling: 'touch' }}>
              {Array.from({ length: LOOP_COPIES }).map((_, copy) => (
                <div
                  key={copy}
                  ref={copy === 0 ? groupRef : undefined}
                  aria-hidden={copy !== 1 || undefined}
                  className="flex shrink-0 items-stretch gap-8 pr-8">
                  {items.map((testimonial, index) => (
                    <TestimonialCard
                      key={`${copy}-${testimonial.id}`}
                      testimonial={testimonial}
                      index={index}
                      onOpen={setActive}
                      hidden={copy !== 1}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Previous / Next, centred under the cards */}
          <div className="relative z-50 mt-2 flex items-center justify-center gap-4 md:mt-4">
            <CarouselNavButton dir="prev" label="Previous testimonials" onClick={() => page(-1)} {...controlProps} />
            <CarouselNavButton dir="next" label="Next testimonials" onClick={() => page(1)} {...controlProps} />
          </div>
        </div>
      </RevealAnimation>

      <StoryDialog index={active} onClose={close} onStep={step} items={items} />
    </section>
  );
};

export default SolutionL1Section7;
