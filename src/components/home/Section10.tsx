'use client';

import { testimonials, type ClientTestimonial } from '@/data/testimonials';
import { LOOP_COPIES, useLoopScroller } from '@/hooks/useLoopScroller';
import { cn } from '@/utils/cn';
import { useLenis } from 'lenis/react';
import { type CSSProperties, type KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react';
import RevealAnimation from '../animation/RevealAnimation';
import CarouselNavButton from '../shared/carousel/CarouselNavButton';
import LinkButton from '../ui/button/Button';

const Stars = ({ className = 'size-4' }: { className?: string }) => (
  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 20 20" className={`${className} fill-brand-cta`} aria-hidden="true">
        <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
      </svg>
    ))}
  </div>
);

const QuoteIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M12.5 7C7.8 9.3 5 13.2 5 18.4 5 22.2 7.2 25 10.4 25c2.7 0 4.6-2 4.6-4.5 0-2.4-1.7-4.2-4-4.2-.5 0-1 .1-1.2.2.5-2.9 2.8-5.6 5.6-7.2L12.5 7zm13 0c-4.7 2.3-7.5 6.2-7.5 11.4 0 3.8 2.2 6.6 5.4 6.6 2.7 0 4.6-2 4.6-4.5 0-2.4-1.7-4.2-4-4.2-.5 0-1 .1-1.2.2.5-2.9 2.8-5.6 5.6-7.2L25.5 7z" />
  </svg>
);

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const CARD_GAP = 32; // matches `gap-8` / `pr-8` below

/** Previous / Next moves whole cards: one on phones, a couple on wide screens */
const getCardStep = (scroller: HTMLDivElement) => {
  const card = scroller.querySelector('article');
  if (!card) return scroller.clientWidth * 0.7;
  const unit = card.offsetWidth + CARD_GAP;
  return Math.max(1, Math.floor(scroller.clientWidth / unit) - 1) * unit;
};

/** quotes longer than this get a "Read full story" button (shorter ones fit the card) */
const LONG_QUOTE = 170;

/* inline clamp so it can never be purged from the CSS build */
const clamp = (lines: number) =>
  ({
    display: '-webkit-box',
    WebkitLineClamp: lines,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  }) as const;

const Avatar = ({ name, cta, size = 'size-11' }: { name: string; cta: boolean; size?: string }) => (
  <span
    className={cn(
      'flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm leading-none font-semibold text-white ring-2 ring-offset-2 ring-offset-white dark:ring-offset-transparent',
      size,
      cta
        ? 'from-brand-cta to-brand-secondary-dark ring-brand-cta/25'
        : 'from-brand-secondary-dark to-brand-primary ring-brand-secondary/30',
    )}
    aria-hidden="true">
    {getInitials(name)}
  </span>
);

/* ------------------------------------------------------------------ */
/* Card                                                               */
/* ------------------------------------------------------------------ */

/** exported for reuse (e.g. SolutionL1Section7) */
export const TestimonialCard = ({
  testimonial,
  index,
  onOpen,
  hidden,
}: {
  testimonial: ClientTestimonial;
  index: number;
  onOpen: (index: number) => void;
  /** a looping duplicate: kept out of the tab order (it is also aria-hidden via its group) */
  hidden?: boolean;
}) => {
  const cta = isCta(index);
  const long = testimonial.quote.length > LONG_QUOTE;

  return (
    <article
      className={cn(
        'dark:bg-background-5 relative flex h-[320px] w-[320px] shrink-0 flex-col overflow-hidden rounded-[20px] border bg-white p-7 transition-all duration-300 hover:-translate-y-1 sm:w-[372px] dark:border-white/10',
        cta
          ? 'border-brand-cta/15 shadow-[0_12px_40px_rgba(252,71,71,0.07)] hover:shadow-[0_20px_50px_rgba(252,71,71,0.14)]'
          : 'border-brand-secondary-200 shadow-[0_12px_40px_rgba(127,68,159,0.08)] hover:shadow-[0_20px_50px_rgba(127,68,159,0.16)]',
      )}>
      {/* top accent bar */}
      <span
        className={cn(
          'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
          cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
        )}
        aria-hidden="true"
      />

      <div className="mb-4 flex items-center justify-between">
        <Stars />
        <span
          className={cn(
            'flex size-10 items-center justify-center rounded-full',
            cta ? 'bg-brand-cta/10' : 'bg-brand-secondary-100',
          )}>
          <QuoteIcon className={cn('size-5', cta ? 'fill-brand-cta' : 'fill-brand-secondary-dark')} />
        </span>
      </div>

      {/* excerpt: always 4 lines, so the name below is never pushed out */}
      <p className="text-secondary dark:text-accent leading-relaxed" style={clamp(4)}>
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {long && (
        <button
          type="button"
          onClick={() => onOpen(index)}
          tabIndex={hidden ? -1 : undefined}
          aria-label={`Read the full story from ${testimonial.name}`}
          className={cn(
            'mt-2 inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-semibold transition-all duration-300 hover:gap-2.5 focus-visible:underline focus-visible:outline-none',
            cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
          )}>
          Read full story
          <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden="true">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}

      <div className="mt-auto pt-4">
        <div className="border-brand-secondary-200 mb-4 border-t dark:border-white/10" />
        <figure className="flex items-center gap-3">
          <Avatar name={testimonial.name} cta={cta} />
          <figcaption className="min-w-0">
            <h3 className="text-tagline-1 text-secondary dark:text-accent truncate font-semibold">
              {testimonial.name}
            </h3>
            <p className={cn('text-tagline-2 truncate', cta ? 'text-brand-cta/80' : 'text-brand-secondary-dark/80')}>
              {testimonial.role}
            </p>
          </figcaption>
        </figure>
      </div>
    </article>
  );
};

/* ------------------------------------------------------------------ */
/* Full-story dialog                                                  */
/* ------------------------------------------------------------------ */

const NavButton = ({ dir, onClick }: { dir: 'prev' | 'next'; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={dir === 'prev' ? 'Previous story' : 'Next story'}
    className="border-brand-secondary-200 text-brand-secondary-dark hover:bg-brand-secondary-dark hover:border-brand-secondary-dark focus-visible:ring-brand-secondary flex size-10 cursor-pointer items-center justify-center rounded-full border bg-white transition-colors duration-300 hover:text-white focus-visible:ring-2 focus-visible:outline-none">
    <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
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

const dialogStyle: CSSProperties = {
  position: 'fixed',
  inset: 0,
  width: '100%',
  height: '100%',
  maxWidth: 'none',
  maxHeight: 'none',
  margin: 0,
  padding: 0,
  border: 0,
  background: 'transparent',
  overflow: 'hidden',
  zIndex: 1000,
};

const overlayStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  padding: 16,
  boxSizing: 'border-box',
  background: 'rgba(28, 11, 37, 0.6)',
  backdropFilter: 'blur(4px)',
  WebkitBackdropFilter: 'blur(4px)',
};

const panelStyle: CSSProperties = { width: '100%', maxWidth: 640, maxHeight: 'calc(100dvh - 2rem)' };

/** exported for reuse (e.g. SolutionL1Section7); `items` defaults to every testimonial */
export const StoryDialog = ({
  index,
  onClose,
  onStep,
  items = testimonials,
}: {
  index: number | null;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
  items?: ClientTestimonial[];
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const open = index !== null;
  const t = open ? items[index] : null;
  const cta = open ? isCta(index) : false;

  // native <dialog>: Esc to close, focus handling, top layer, inert page behind
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      lenis?.stop(); // freeze the page behind
    } else if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) lenis?.start();
  }, [open, lenis]);

  useEffect(() => () => lenis?.start(), [lenis]);

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowRight') onStep(1);
    if (e.key === 'ArrowLeft') onStep(-1);
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={onClose}
      onKeyDown={onKeyDown}
      aria-labelledby="story-dialog-name"
      data-lenis-prevent
      className="backdrop:bg-transparent"
      // full-screen layer with inline positioning, so global/theme CSS can't move it
      style={dialogStyle}>
      {t && (
        <div
          style={overlayStyle}
          // click on the dimmed area (outside the panel) closes
          onClick={(e) => e.target === e.currentTarget && onClose()}>
          <div
            className="dark:bg-background-5 relative flex w-full flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_30px_80px_rgba(28,11,37,0.35)]"
            style={panelStyle}>
            <span
              className={cn(
                'absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r',
                cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
              )}
              aria-hidden="true"
            />

            {/* header */}
            <div className="flex items-start gap-4 px-6 pt-7 pb-5 md:px-8">
              <Avatar name={t.name} cta={cta} size="size-12" />
              <div className="min-w-0 flex-1">
                <p id="story-dialog-name" className="text-secondary dark:text-accent text-lg font-bold">
                  {t.name}
                </p>
                <p className={cn('text-sm', cta ? 'text-brand-cta/85' : 'text-brand-secondary-dark/85')}>{t.role}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                autoFocus
                className="text-neutral-dark/60 hover:bg-brand-secondary-50 hover:text-brand-secondary-dark focus-visible:ring-brand-secondary -mt-1 -mr-2 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none">
                <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* quote (scrolls only if the screen is very short) */}
            <div className="min-h-0 flex-1 overflow-y-auto px-6 md:px-8">
              <QuoteIcon
                className={cn('mb-3 size-8 opacity-25', cta ? 'fill-brand-cta' : 'fill-brand-secondary-dark')}
              />
              <blockquote className="text-secondary dark:text-accent text-base leading-relaxed md:text-[17px]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
            </div>

            {/* footer */}
            <div className="border-brand-secondary-200 mt-6 flex items-center justify-between gap-4 border-t px-6 py-4 md:px-8 dark:border-white/10">
              <Stars />
              <div className="flex items-center gap-3">
                <span className="text-neutral-dark/50 text-xs font-medium tabular-nums">
                  {index! + 1} / {items.length}
                </span>
                <NavButton dir="prev" onClick={() => onStep(-1)} />
                <NavButton dir="next" onClick={() => onStep(1)} />
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};

const Section10 = ({ className }: { className?: string }) => {
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + testimonials.length) % testimonials.length)),
    [],
  );

  const { scrollerRef, groupRef, scrollerProps, controlProps, page } = useLoopScroller({
    speed: 35,
    paused: active !== null, // hold still while a story is open
    getStep: getCardStep,
  });

  return (
    <section
      id="client-stories"
      className={cn(
        'bg-background-2 relative overflow-hidden pt-20 pb-14 md:pt-24 md:pb-16 lg:pt-[150px] lg:pb-[88px] xl:pt-[200px] xl:pb-[100px]',
        className,
      )}
      aria-labelledby="client-stories-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/20 pointer-events-none absolute top-16 -left-24 size-80 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-24 bottom-10 size-80 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 md:px-[67px]">
        <div className="mb-14 grid grid-cols-1 items-start gap-6 text-center lg:mb-[70px] lg:grid-cols-12 lg:gap-12 lg:text-left">
          <div className="lg:col-span-7">
            <RevealAnimation delay={0.1}>
              <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase">
                <span className="bg-brand-cta size-1.5 rounded-full" aria-hidden="true" />
                Client Stories
              </span>
            </RevealAnimation>

            <RevealAnimation delay={0.2}>
              <h2
                id="client-stories-heading"
                className="text-secondary dark:text-accent text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                Trusted by Businesses Outsourcing Their Operations to{' '}
                <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                  Activ8 Asia.
                </span>
              </h2>
            </RevealAnimation>
          </div>

          {/* right: description + button, so the header fills the row */}
          <div className="flex flex-col items-center gap-6 lg:col-span-5 lg:items-start">
            <RevealAnimation delay={0.25}>
              <p className="text-secondary/70 dark:text-accent/70 border-brand-cta mx-auto max-w-[520px] lg:mx-0 lg:border-l-2 lg:pl-4">
                Real words from the operations, customer service and leadership teams we support every day.
              </p>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <div className="shrink-0 lg:pl-[18px]">
                <LinkButton
                  href="/resources/case-studies/"
                  btnClass="btn-lg-v2 border-0 !bg-brand-secondary-dark !text-white hover:!bg-brand-primary">
                  View All Stories
                </LinkButton>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>

      <RevealAnimation delay={0.4}>
        <div>
          <div className="relative z-10">
            <div className="from-background-2 pointer-events-none absolute top-0 left-0 z-40 h-full w-[10%] bg-linear-to-r to-transparent md:w-[16%]" />
            <div className="from-background-2 pointer-events-none absolute top-0 right-0 z-40 h-full w-[10%] bg-linear-to-l to-transparent md:w-[16%]" />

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
                  {testimonials.map((testimonial, index) => (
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

          {/* Previous / Next, centred under the cards so they never cover a quote */}
          <div className="relative z-50 mt-2 flex items-center justify-center gap-4 md:mt-4">
            <CarouselNavButton dir="prev" label="Previous testimonials" onClick={() => page(-1)} {...controlProps} />
            <CarouselNavButton dir="next" label="Next testimonials" onClick={() => page(1)} {...controlProps} />
          </div>
        </div>
      </RevealAnimation>

      <StoryDialog index={active} onClose={close} onStep={step} />
    </section>
  );
};

Section10.displayName = 'Section10';
export default Section10;
