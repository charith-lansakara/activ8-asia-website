'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import CarouselNavButton from '@/components/shared/carousel/CarouselNavButton';
import { LOOP_COPIES, useLoopScroller } from '@/hooks/useLoopScroller';
import { type ClientLogo, clientLogos, logoStyle } from '@/data/clientLogos';
import Image from 'next/image';

const edgeFade = 'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)';

/* behaviour tuning */
const AUTO_SPEED = 35; // px per second while gliding on its own

const LogoCard = ({ logo, hidden }: { logo: ClientLogo; hidden?: boolean }) => (
  <figure
    className="group relative mx-2.5 shrink-0 md:mx-3"
    aria-label={hidden ? undefined : logo.alt}
    aria-hidden={hidden || undefined}>
    {/* gradient glow border */}
    <span
      className="from-brand-secondary-dark via-brand-secondary to-brand-cta absolute -inset-px rounded-2xl bg-gradient-to-r opacity-0 blur-[2px] transition-opacity duration-500 group-hover:opacity-100"
      aria-hidden="true"
    />

    <div className="border-brand-secondary-200 relative flex h-[76px] w-[170px] items-center justify-center overflow-hidden rounded-2xl border bg-white shadow-[0_6px_20px_rgba(127,68,159,0.05)] transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:border-transparent group-hover:shadow-[0_20px_40px_rgba(127,68,159,0.20)] sm:h-[84px] sm:w-[200px] md:h-[92px] md:w-[220px] dark:border-white/10 dark:bg-white/5">
      {/* shine sweep */}
      <span
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/80 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[400%] dark:via-white/15"
        aria-hidden="true"
      />

      {/* soft purple wash */}
      <span
        className="from-brand-secondary-50 dark:from-brand-primary-700 pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />

      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={logoStyle(logo)}
        className="pointer-events-none relative z-10 h-[calc(1.75rem*var(--logo-scale))] w-[115px] object-contain transition-transform duration-500 ease-out select-none group-hover:scale-110 sm:h-[calc(2rem*var(--logo-scale))] sm:w-[130px] md:h-[calc(2.25rem*var(--logo-scale))] md:w-[150px] dark:brightness-0 dark:invert"
      />

      {/* bottom accent */}
      <span
        className="from-brand-secondary-dark to-brand-secondary absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded-t-full bg-gradient-to-r transition-all duration-500 ease-out group-hover:w-1/2"
        aria-hidden="true"
      />
    </div>
  </figure>
);

const LogoScroller = () => {
  const { scrollerRef, groupRef, scrollerProps, controlProps, page } = useLoopScroller({ speed: AUTO_SPEED });

  return (
    <div className="relative">
      <div style={{ maskImage: edgeFade, WebkitMaskImage: edgeFade }}>
        <div
          ref={scrollerRef}
          role="region"
          aria-label="Client logos. Use the previous and next buttons or the arrow keys to scroll."
          tabIndex={0}
          {...scrollerProps}
          className="flex cursor-grab overflow-x-auto overflow-y-hidden overscroll-x-contain py-5 select-none [scrollbar-width:none] focus-visible:outline-none active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: 'touch' }}>
          {Array.from({ length: LOOP_COPIES }).map((_, copy) => (
            <div key={copy} ref={copy === 0 ? groupRef : undefined} className="flex shrink-0 items-center">
              {clientLogos.map((item) => (
                <LogoCard key={`${copy}-${item.id}`} logo={item} hidden={copy !== 1} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Previous / Next */}
      <CarouselNavButton
        dir="prev"
        label="Previous logos"
        onClick={() => page(-1)}
        className="absolute top-1/2 left-2 z-20 -translate-y-1/2 md:left-6"
        {...controlProps}
      />
      <CarouselNavButton
        dir="next"
        label="Next logos"
        onClick={() => page(1)}
        className="absolute top-1/2 right-2 z-20 -translate-y-1/2 md:right-6"
        {...controlProps}
      />
    </div>
  );
};

const Section1 = () => {
  return (
    <section className="relative overflow-hidden py-16 lg:py-20" aria-labelledby="clients-heading">
      {/* soft background band */}
      <div
        className="via-brand-secondary-50/70 dark:via-brand-primary-700/40 pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[220px] -translate-y-1/2 bg-gradient-to-r from-transparent to-transparent blur-2xl"
        aria-hidden="true"
      />

      <RevealAnimation delay={0.2}>
        <div>
          <LogoScroller />
        </div>
      </RevealAnimation>
    </section>
  );
};

export default Section1;
