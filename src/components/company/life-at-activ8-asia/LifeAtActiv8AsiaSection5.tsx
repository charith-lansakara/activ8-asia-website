'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import { useState } from 'react';

interface Voice {
  quote: string;
  name: string;
  role: string;
  years: string;
  video?: string; // ⚠ vertical 9:16 MP4, e.g. '/video/life-at-activ8-asia/voice-1.mp4'
  poster?: string; // ⚠ cover image for the video, e.g. '/images/life-at-activ8-asia/voices/voice-1.jpg'
}

// ⚠ CLIENT TO CONFIRM: Niwarthana's role and tenure (quote says 1.5 years, caption says 3 years).
const voices: Voice[] = [
  {
    quote:
      "In my three years as a Team Leader here, I've learned that this isn't just a place to work and perform. It's a place to grow. When you grow alongside the company, the future looks bright for everyone involved. I've watched people join, build real experience, and go on to become skilled, successful professionals. Being part of that journey has been incredibly rewarding.",
    name: 'Ishan Amarakoon',
    role: 'Team Leader',
    years: '3 years at Activ8 Asia',
    video: '/images/life-at-activ8-asia/our-team/1.mp4',
    poster: '/images/life-at-activ8-asia/our-team/1.jpg',
  },
  {
    quote:
      "Being part of Activ8 Asia for the past year and a half has been a truly special journey. More than just a workplace, it's a place to learn, grow, and discover new possibilities. With its amazing work culture, supportive colleagues, and inspiring management, every day brings something valuable. Grateful to grow with a team that makes work feel meaningful and home!",
    name: 'Niwarthana',
    role: 'Team Member', // ⚠ placeholder: confirm actual role
    years: '3 years at Activ8 Asia',
    video: '/images/life-at-activ8-asia/our-team/2.mp4',
    poster: '/images/life-at-activ8-asia/our-team/2.jpg',
  },
];

const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

const QuoteMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20 10C11.2 13 6 19.6 6 28v10h14V24h-7c.4-5 3.5-8.8 9-10.8L20 10zm22 0c-8.8 3-14 9.6-14 18v10h14V24h-7c.4-5 3.5-8.8 9-10.8L42 10z" />
  </svg>
);

const Arrow = ({ dir }: { dir: 'prev' | 'next' }) => (
  <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
    <path
      d={dir === 'prev' ? 'M13 8H3M7 4L3 8l4 4' : 'M3 8h10M9 4l4 4-4 4'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LifeAtActiv8AsiaSection5 = () => {
  const [index, setIndex] = useState(0);
  const total = voices.length;
  const current = voices[index];

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + total) % total);

  return (
    <section
      className="dark:bg-background-6 relative overflow-hidden bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="employee-voices-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-10 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-10 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto mb-12 max-w-[820px] text-center md:mb-16">
          <RevealAnimation delay={0.1}>
            <h2
              id="employee-voices-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              Hear It From{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Our Team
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

        {/* slider */}
        <RevealAnimation delay={0.2}>
          <div
            className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative mx-auto max-w-[1080px] overflow-hidden rounded-[32px] bg-gradient-to-br p-5 md:p-8 lg:p-10"
            role="region"
            aria-roledescription="carousel"
            aria-label="Employee testimonials">
            {/* decorative layers */}
            <span
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '22px 22px',
              }}
              aria-hidden="true"
            />
            <span
              className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-24 size-80 rounded-full blur-3xl"
              aria-hidden="true"
            />
            <span
              className="bg-brand-cta/25 pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full blur-3xl"
              aria-hidden="true"
            />

            <div
              key={index}
              className="relative z-10 grid animate-[fadeIn_0.45s_ease] grid-cols-1 items-center gap-8 motion-reduce:animate-none md:grid-cols-[minmax(0,300px)_1fr] lg:gap-12"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}`}>
              {/* ---------- vertical video ---------- */}
              <div className="mx-auto w-full max-w-[280px] md:max-w-none">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[24px] bg-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.35)] ring-1 ring-white/15">
                  {current.video ? (
                    <video
                      className="size-full object-cover"
                      src={current.video}
                      poster={current.poster}
                      controls
                      playsInline
                      preload="none"
                      aria-label={`Video: ${current.name}, ${current.role}`}
                    />
                  ) : (
                    <div className="from-brand-secondary-dark to-brand-primary flex size-full items-center justify-center bg-gradient-to-br text-5xl font-extrabold text-white">
                      {initials(current.name)}
                    </div>
                  )}
                </div>
              </div>

              {/* ---------- quote ---------- */}
              <figure className="text-center md:text-left">
                <QuoteMark className="text-brand-cta mx-auto mb-6 size-10 md:mx-0" />
                <blockquote className="mb-8 text-xl leading-relaxed font-medium text-white md:text-2xl lg:text-[28px] lg:leading-[1.45]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
                <figcaption className="flex flex-col items-center gap-1 md:items-start">
                  <span className="text-lg font-bold text-white">{current.name}</span>
                  <span className="text-sm text-white/70">
                    {current.role}
                    <span className="text-brand-cta mx-2" aria-hidden="true">
                      ·
                    </span>
                    {current.years}
                  </span>
                </figcaption>

                {/* controls */}
                <div className="mt-10 flex items-center justify-center gap-4 md:justify-start">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous testimonial"
                    className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition-colors duration-300 hover:bg-white/20">
                    <Arrow dir="prev" />
                  </button>

                  <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
                    {voices.map((v, i) => (
                      <button
                        key={`${v.name}-${i}`}
                        type="button"
                        role="tab"
                        aria-selected={i === index}
                        aria-label={`Show testimonial ${i + 1}`}
                        onClick={() => setIndex(i)}
                        className={cn(
                          'h-2 cursor-pointer rounded-full transition-all duration-300',
                          i === index ? 'bg-brand-cta w-8' : 'w-2 bg-white/35 hover:bg-white/60',
                        )}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next testimonial"
                    className="bg-brand-cta hover:bg-brand-cta-hover flex size-11 cursor-pointer items-center justify-center rounded-full text-white shadow-[0_10px_25px_rgba(252,71,71,0.35)] transition-colors duration-300">
                    <Arrow dir="next" />
                  </button>
                </div>
              </figure>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

LifeAtActiv8AsiaSection5.displayName = 'LifeAtActiv8AsiaSection5';
export default LifeAtActiv8AsiaSection5;
