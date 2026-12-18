'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { ILifeImage } from '@/interface/life';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';

interface Props {
  images: ILifeImage[];
  title: string;
}

const NavArrow = ({ dir }: { dir: 'prev' | 'next' }) => (
  <svg viewBox="0 0 16 16" fill="none" className="size-5" aria-hidden="true">
    <path
      d={dir === 'prev' ? 'M10 3L5 8l5 5' : 'M6 3l5 5-5 5'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const isVideo = (item: ILifeImage) => /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(item.src);

const videoType = (src: string) => {
  const ext = src.split('?')[0].split('.').pop()?.toLowerCase();
  return ext === 'webm' ? 'video/webm' : ext === 'mov' ? 'video/quicktime' : 'video/mp4';
};

/* Story page: videos (large) + sub images grid + lightbox */
const LifeStoryGallery = ({ images: media, title }: Props) => {
  const videos = media.filter(isVideo);
  const images = media.filter((item) => !isVideo(item));
  const [active, setActive] = useState<number | null>(null);
  const isOpen = active !== null;

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (by: number) => setActive((i) => (i === null ? i : (i + by + images.length) % images.length)),
    [images.length],
  );

  // keyboard + scroll lock while the lightbox is open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close, step]);

  if (!images.length && !videos.length) return null;

  const altFor = (img: ILifeImage, i: number) => img.alt || `${title} photo ${i + 1}`;

  return (
    <section
      className="dark:bg-background-6 relative bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="life-gallery-heading">
      <div className="main-container">
        <div className="mx-auto mb-12 max-w-[820px] text-center md:mb-14">
          <RevealAnimation delay={0.1}>
            <h2
              id="life-gallery-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              Project{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Gallery
              </span>
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.15}>
            <span
              className="from-brand-secondary-dark to-brand-cta mx-auto block h-1 w-16 rounded-full bg-gradient-to-r"
              aria-hidden="true"
            />
          </RevealAnimation>
        </div>

        {/* videos: full width, large */}
        {videos.length > 0 && (
          <div className={images.length ? 'mb-10 space-y-6 md:mb-14 md:space-y-8' : 'space-y-6 md:space-y-8'}>
            {videos.map((video, i) => (
              <RevealAnimation key={`${video.src}-${i}`} delay={0.15}>
                <div className="relative mx-auto max-w-[1100px] pt-3 pr-3 md:pt-4 md:pr-4">
                  <span
                    className="bg-brand-cta-soft absolute top-0 right-0 h-[85%] w-[85%] rounded-[32px]"
                    aria-hidden="true"
                  />
                  <div className="bg-brand-primary-900 relative aspect-video overflow-hidden rounded-[28px] shadow-[0_30px_70px_rgba(57,24,74,0.18)]">
                    <video
                      className="size-full object-contain"
                      controls
                      playsInline
                      preload="metadata"
                      poster={video.poster}
                      title={video.alt || `${title} video ${i + 1}`}
                      aria-label={video.alt || `${title} video ${i + 1}`}>
                      <source src={video.src} type={videoType(video.src)} />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              </RevealAnimation>
            ))}
          </div>
        )}

        {/* equal square tiles */}
        {images.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:gap-5">
            {images.map((img, i) => (
              <li key={`${img.src}-${i}`}>
                <RevealAnimation delay={0.15 + (i % 6) * 0.06} className="h-full">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Open ${altFor(img, i)}`}
                    className="group bg-brand-secondary-50 relative block aspect-square size-full cursor-zoom-in overflow-hidden rounded-2xl md:rounded-3xl">
                    <Image
                      src={img.src}
                      alt={altFor(img, i)}
                      fill
                      sizes="(min-width: 768px) 33vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span
                      className="from-brand-primary-900/50 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span
                      className="text-brand-secondary-dark pointer-events-none absolute right-3 bottom-3 flex size-10 scale-75 items-center justify-center rounded-full bg-white opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
                      aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
                        <circle cx="11" cy="11" r="6.5" />
                        <path d="M20 20l-4.2-4.2M11 8v6M8 11h6" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </RevealAnimation>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* lightbox */}
      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          className="bg-brand-primary-900/90 fixed inset-0 z-[10000] flex items-center justify-center p-4 backdrop-blur-sm md:p-10"
          onClick={close}>
          <div className="relative h-full max-h-[85vh] w-full max-w-[1100px]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[active].src}
              alt={altFor(images[active], active)}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={close}
            aria-label="Close gallery"
            className="absolute top-4 right-4 flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors duration-300 hover:bg-white/20 md:top-6 md:right-6">
            <svg viewBox="0 0 16 16" fill="none" className="size-5" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous photo"
                className="hover:bg-brand-cta absolute top-1/2 left-3 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors duration-300 md:left-6">
                <NavArrow dir="prev" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next photo"
                className="hover:bg-brand-cta absolute top-1/2 right-3 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors duration-300 md:right-6">
                <NavArrow dir="next" />
              </button>
              <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white ring-1 ring-white/20">
                {active + 1} / {images.length}
              </p>
            </>
          )}
        </div>
      )}
    </section>
  );
};

export default LifeStoryGallery;
