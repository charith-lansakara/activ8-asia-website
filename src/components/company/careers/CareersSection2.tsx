'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import { KeyboardEvent, useRef, useState } from 'react';
import CareerIcon, { CareerIconName } from './CareerIcon';

interface Pillar {
  title: string;
  text: string;
  icon: CareerIconName;
}

const pillars: Pillar[] = [
  {
    title: 'A Culture of Collaboration & Innovation',
    text: "Activ8 Asia thrives on collaboration. We understand that the best ideas come from a melting pot of perspectives, and we encourage our team members to share their unique insights and experiences. This culture of openness and mutual respect creates fertile ground for groundbreaking innovations. We don't just work together; we grow together, pushing the boundaries of what's possible and transforming visionary ideas into reality.",
    icon: 'users',
  },
  {
    title: 'Opportunities for Continuous Learning',
    text: "In an industry that evolves rapidly, staying updated with the latest trends and technologies is crucial. At Activ8 Asia, we are committed to your professional development. We offer various learning opportunities, from workshops and seminars to online courses and certifications. Our goal is to equip you with the skills and knowledge needed to excel in your career. By investing in our team members' growth, we ensure Activ8 Asia remains a leader in the BPO industry.",
    icon: 'book',
  },
  {
    title: 'Empowering Technology & Innovation',
    text: "Our work is driven by a passion for technology and innovation. We leverage the latest technological advancements to provide exceptional solutions for our clients. At Activ8 Asia, you'll have the opportunity to work with cutting-edge tools and platforms, exploring new ways to enhance efficiency and deliver superior results. Your creativity and technical expertise will be pivotal in helping us achieve our mission of empowering businesses to focus on their core competencies while we handle the rest.",
    icon: 'cpu',
  },
  {
    title: 'A Commitment to Excellence',
    text: "Quality and excellence are at the heart of everything we do. Our rigorous quality assurance processes ensure we consistently deliver high-quality services to our clients. As part of the Power Team, you will play a crucial role in maintaining and enhancing these standards. We value meticulous attention to detail and a relentless pursuit of perfection. Your dedication to excellence will help us continue to exceed our clients' expectations and reinforce our reputation as a trusted BPO partner.",
    icon: 'award',
  },
  {
    title: 'An Inclusive & Supportive Environment',
    text: 'At Activ8 Asia, we foster an inclusive and supportive work environment where every team member feels valued. We celebrate diversity and promote equality, ensuring everyone has the opportunity to thrive. Our supportive atmosphere encourages authenticity at work, recognizing contributions and valuing every voice.',
    icon: 'heart',
  },
  {
    title: 'Innovation at the Forefront',
    text: "Join us at Activ8 Asia and be part of shaping the future through innovation. Innovation is integral to our culture, not just a buzzword. We encourage thinking outside the box and challenging the status quo. Your journey with us is about to begin: an exciting adventure awaits. Bring your audacious visions, and let's create techtastic realities together!",
    icon: 'bulb',
  },
];

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

/* Section 2: why work with us. Pick a pillar on the left, read it in the panel on the right */
const CareersSection2 = () => {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number, focus = false) => {
    const next = (index + pillars.length) % pillars.length;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        e.preventDefault();
        select(index + 1, true);
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        e.preventDefault();
        select(index - 1, true);
        break;
      case 'Home':
        e.preventDefault();
        select(0, true);
        break;
      case 'End':
        e.preventDefault();
        select(pillars.length - 1, true);
        break;
    }
  };

  const next = pillars[(active + 1) % pillars.length];

  return (
    <section
      className="dark:bg-background-6 relative bg-white py-12 md:py-20 lg:py-24"
      aria-labelledby="careers-why-heading">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="bg-brand-cta/10 absolute -top-32 -right-32 size-96 rounded-full blur-3xl" />
        <span className="bg-brand-secondary/15 absolute -bottom-32 -left-32 size-96 rounded-full blur-3xl" />
      </div>

      <div className="main-container relative z-10">
        <div className="mx-auto mb-8 max-w-[820px] text-center md:mb-16">
          <RevealAnimation delay={0.1}>
            <h2
              id="careers-why-heading"
              className="dark:text-accent text-neutral-dark mb-5 text-[30px] leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-[34px] md:mb-6 md:text-[44px] xl:text-[52px]">
              Why Build Your Career{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                With Us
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

        <RevealAnimation delay={0.2}>
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-10">
            {/* ---------- pillar tabs ---------- */}
            <div
              role="tablist"
              aria-label="Why build your career with Activ8 Asia"
              className="grid grid-cols-6 gap-2 sm:gap-3 lg:col-span-5 lg:flex lg:flex-col lg:gap-3">
              {pillars.map((pillar, index) => {
                const selected = index === active;
                const cta = isCta(index);
                return (
                  <button
                    key={pillar.title}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`careers-pillar-tab-${index}`}
                    aria-selected={selected}
                    aria-controls={`careers-pillar-panel-${index}`}
                    aria-label={pillar.title}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(index)}
                    onKeyDown={(e) => onKeyDown(e, index)}
                    className={cn(
                      'group focus-visible:ring-brand-secondary relative flex min-w-0 cursor-pointer items-center justify-center rounded-2xl border text-left transition-all duration-300 focus-visible:ring-2 focus-visible:outline-none',
                      'aspect-square p-1.5 sm:aspect-auto sm:p-2.5 lg:justify-start lg:gap-4 lg:p-4',
                      selected
                        ? 'bg-brand-secondary-50 border-brand-secondary/40 dark:bg-background-5 shadow-[0_16px_40px_rgba(127,68,159,0.14)] dark:border-white/20'
                        : 'dark:bg-background-5/50 border-brand-secondary-200 hover:border-brand-secondary/40 bg-white dark:border-white/10',
                    )}>
                    {/* active accent bar */}
                    <span
                      className={cn(
                        'absolute inset-y-3 left-0 hidden w-1 rounded-full bg-gradient-to-b transition-opacity duration-300 lg:block',
                        'from-brand-secondary-dark to-brand-cta',
                        selected ? 'opacity-100' : 'opacity-0',
                      )}
                      aria-hidden="true"
                    />

                    <span
                      className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 sm:size-11',
                        selected
                          ? 'from-brand-secondary-dark to-brand-cta bg-gradient-to-br text-white'
                          : cta
                            ? 'bg-brand-cta/10 text-brand-cta'
                            : 'bg-brand-secondary-100 text-brand-secondary-dark',
                      )}>
                      <CareerIcon name={pillar.icon} className="size-5" />
                    </span>

                    {/* title is shown from lg up; on small screens the icon is the tab */}
                    <span className="hidden min-w-0 flex-1 lg:block" aria-hidden="true">
                      <span
                        className={cn(
                          'block text-base leading-snug font-bold',
                          selected
                            ? 'text-brand-secondary-dark dark:text-accent'
                            : 'dark:text-accent/80 text-neutral-dark/80',
                        )}>
                        {pillar.title}
                      </span>
                    </span>
                    <span
                      className={cn(
                        'hidden text-sm font-extrabold lg:block',
                        selected ? 'text-brand-cta' : 'text-neutral-dark/25 dark:text-white/25',
                      )}
                      aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* ---------- detail panel (all panels share one grid cell so the height never jumps) ---------- */}
            <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative grid overflow-hidden rounded-[28px] bg-gradient-to-br shadow-[0_30px_70px_rgba(57,24,74,0.25)] lg:col-span-7">
              <span
                className="bg-brand-cta/25 pointer-events-none absolute -right-20 -bottom-20 size-72 rounded-full blur-3xl"
                aria-hidden="true"
              />
              <span
                className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-16 size-64 rounded-full blur-3xl"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                  backgroundSize: '22px 22px',
                }}
                aria-hidden="true"
              />

              {pillars.map((pillar, index) => {
                const selected = index === active;
                return (
                  <div
                    key={pillar.title}
                    role="tabpanel"
                    id={`careers-pillar-panel-${index}`}
                    aria-labelledby={`careers-pillar-tab-${index}`}
                    className={cn(
                      'relative z-10 col-start-1 row-start-1 flex min-w-0 flex-col p-6 transition-all duration-500 motion-reduce:transition-none sm:p-7 md:p-10',
                      selected ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0',
                    )}>
                    <span
                      className="pointer-events-none absolute top-4 right-5 text-[72px] leading-none sm:right-6 sm:text-[96px] font-extrabold tracking-tight text-white/[0.06] md:text-[140px]"
                      aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="relative mb-5 flex size-14 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20 md:mb-6 md:size-16">
                      <CareerIcon name={pillar.icon} className="size-7 md:size-8" />
                    </span>

                    <h3 className="relative mb-4 max-w-[520px] pr-10 text-[22px] leading-tight font-extrabold tracking-[-0.02em] break-words text-white sm:text-[26px] md:pr-0 md:text-[34px]">
                      {pillar.title}
                    </h3>
                    <p className="relative max-w-[600px] text-[15px] leading-relaxed text-white/80 sm:text-base md:text-lg">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}

              {/* footer: progress + next */}
              <div className="relative z-10 col-start-1 row-start-2 flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 sm:gap-4 sm:px-7 sm:py-5 md:px-10">
                <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                  {pillars.map((p, i) => (
                    <span
                      key={p.title}
                      className={cn(
                        'h-1.5 rounded-full transition-all duration-300',
                        i === active ? 'bg-brand-cta w-6 sm:w-8' : 'w-2.5 bg-white/25 sm:w-3',
                      )}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => select(active + 1)}
                  className="group focus-visible:ring-brand-secondary-light inline-flex max-w-full min-w-0 cursor-pointer items-center gap-3 rounded-full bg-white/10 py-2 pr-2 pl-4 text-sm font-semibold max-sm:w-full max-sm:justify-between sm:pl-5 text-white transition-colors duration-300 hover:bg-white/20 focus-visible:ring-2 focus-visible:outline-none">
                  <span className="min-w-0 truncate">Next: {next.title}</span>
                  <span className="bg-brand-cta text-neutral-dark flex size-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1">
                    <CareerIcon name="arrow" className="size-4" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

CareersSection2.displayName = 'CareersSection2';
export default CareersSection2;
