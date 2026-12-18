'use client';

import { cn } from '@/utils/cn';
import Image from 'next/image';
import { TouchEvent, useCallback, useEffect, useRef, useState } from 'react';

interface Props {
  images: string[];
  alt: string;
  /** autoplay interval in ms */
  interval?: number;
  sizes?: string;
}

const Arrow = ({ dir }: { dir: 'prev' | 'next' }) => (
  <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
    <path
      d={dir === 'prev' ? 'M10 3L5 8l5 5' : 'M6 3l5 5-5 5'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* Fading slideshow for an office card. One image = static photo, no controls. */
const OfficeImageSlider = ({ images, alt, interval = 4500, sizes = '(min-width: 768px) 50vw, 100vw' }: Props) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = images.length;
  const multiple = count > 1;

  const go = useCallback((by: number) => setIndex((i) => (i + by + count) % count), [count]);

  // autoplay (off for one image, while hovered, or with reduced motion)
  useEffect(() => {
    if (!multiple || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => go(1), interval);
    return () => window.clearInterval(id);
  }, [multiple, paused, interval, go]);

  // swipe on touch screens
  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(diff) > 40) go(diff < 0 ? 1 : -1);
    touchX.current = null;
  };

  if (!count) return null;

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={multiple ? onTouchStart : undefined}
      onTouchEnd={multiple ? onTouchEnd : undefined}
      aria-roledescription={multiple ? 'carousel' : undefined}
      aria-label={multiple ? alt : undefined}>
      {images.map((src, i) => (
        <Image
          key={`${src}-${i}`}
          src={src}
          alt={multiple ? `${alt} (photo ${i + 1} of ${count})` : alt}
          fill
          sizes={sizes}
          aria-hidden={i !== index}
          className={cn(
            'object-cover transition-[opacity,transform] duration-700 ease-out group-hover:scale-105',
            i === index ? 'opacity-100' : 'opacity-0',
          )}
        />
      ))}

      {multiple && (
        <>
          {/* arrows: always on touch, on hover for desktop */}
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="text-brand-primary-900 hover:bg-brand-cta absolute top-1/2 left-3 z-20 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 shadow-md backdrop-blur transition-all duration-300 hover:text-white md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100">
            <Arrow dir="prev" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="text-brand-primary-900 hover:bg-brand-cta absolute top-1/2 right-3 z-20 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 shadow-md backdrop-blur transition-all duration-300 hover:text-white md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100">
            <Arrow dir="next" />
          </button>

          {/* dots */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1.5 backdrop-blur">
            {images.map((src, i) => (
              <button
                key={`dot-${src}-${i}`}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  'h-1.5 cursor-pointer rounded-full transition-all duration-300',
                  i === index ? 'bg-brand-cta w-5' : 'w-1.5 bg-white/70 hover:bg-white',
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default OfficeImageSlider;
