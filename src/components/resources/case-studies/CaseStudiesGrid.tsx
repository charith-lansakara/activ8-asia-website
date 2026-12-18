'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { ArrowIcon } from '@/components/industries/IndustryShared';
import { ICaseStudyCard } from '@/interface/caseStudies';
import { CASE_STUDY_CONTACT_HREF, CASE_STUDY_FILTERS } from '@/utils/caseStudyConstants';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import CaseStudyCard from './CaseStudyCard';
import { Eyebrow, sectionTitleClass } from './CaseStudyShared';

const ALL = 'All services';
const FADE_IN = `@keyframes a8CaseIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`;

/* "See what outsourcing to Activ8 Asia could do for your business" + service filter + cards */
const CaseStudiesGrid = ({ studies }: { studies: ICaseStudyCard[] }) => {
  const [active, setActive] = useState(ALL);

  // only show filters that at least one case study uses
  const filters = useMemo(
    () => [ALL, ...CASE_STUDY_FILTERS.filter((f) => studies.some((s) => s.filters.includes(f)))],
    [studies],
  );
  const visible = active === ALL ? studies : studies.filter((s) => s.filters.includes(active));

  return (
    <section
      id="case-studies"
      className="dark:bg-background-6 relative scroll-mt-24 bg-white pb-16 md:pb-20 lg:pb-24"
      aria-labelledby="case-studies-heading">
      <style>{FADE_IN}</style>
      <div className="main-container">
        {/* heading + helper box */}
        <div className="mb-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="text-center lg:col-span-8 lg:text-left">
            <RevealAnimation delay={0.1}>
              <div>
                <Eyebrow>BPO &amp; contact centre success stories</Eyebrow>
                <h2 id="case-studies-heading" className={cn(sectionTitleClass, 'mb-4')}>
                  See what outsourcing to Activ8 Asia{' '}
                  <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                    could do for your business
                  </span>
                </h2>
                <p className="dark:text-accent/70 text-neutral-dark/70 mx-auto max-w-[640px] text-base leading-relaxed md:text-lg lg:mx-0">
                  Choose the service you need and read how our teams delivered it, with real numbers. Like what you see? Your
                  business could be our next success story.
                </p>
              </div>
            </RevealAnimation>
          </div>
          <div className="lg:col-span-4">
            <RevealAnimation delay={0.15}>
              <div className="bg-brand-cta-soft border-brand-cta/15 dark:bg-background-5 rounded-3xl border p-6 text-center lg:text-left">
                <p className="dark:text-accent text-neutral-dark mb-1 font-bold">Not sure which service you need?</p>
                <p className="dark:text-accent/65 text-neutral-dark/65 mb-4 text-sm">
                  Tell us your goal and we&apos;ll point you to the right one.
                </p>
                <Link
                  href={CASE_STUDY_CONTACT_HREF}
                  className="group bg-brand-cta hover:bg-brand-cta-hover inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300">
                  Talk to an Expert
                  <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </RevealAnimation>
          </div>
        </div>

        {/* filter bar */}
        <div className="border-brand-secondary-200 mb-8 border-t pt-5 md:mb-10 dark:border-white/10">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="dark:text-accent text-neutral-dark text-sm font-bold">Filter by service</p>
            <p className="dark:text-accent/50 text-neutral-dark/50 text-sm" aria-live="polite">
              Showing {visible.length} success {visible.length === 1 ? 'story' : 'stories'}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 md:justify-start" role="group" aria-label="Filter case studies by service">
            {filters.map((f) => {
              const isActive = active === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActive(f)}
                  aria-pressed={isActive}
                  className={cn(
                    'cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300',
                    isActive
                      ? 'from-brand-primary-900 via-brand-primary-700 to-brand-primary border-transparent bg-gradient-to-br text-white shadow-[0_8px_20px_rgba(57,24,74,0.25)]'
                      : 'dark:bg-background-5 border-brand-secondary-200 dark:text-accent/75 text-neutral-dark/75 hover:border-brand-secondary-dark hover:text-brand-secondary-dark bg-white dark:border-white/10',
                  )}>
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* cards */}
        <ul key={active} className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visible.map((study, i) => (
            <li key={study.slug} style={{ animation: `a8CaseIn .5s cubic-bezier(.22,1,.36,1) ${i * 60}ms both` }}>
              <CaseStudyCard study={study} />
            </li>
          ))}

          {/* CTA card */}
          <li style={{ animation: `a8CaseIn .5s cubic-bezier(.22,1,.36,1) ${visible.length * 60}ms both` }}>
            <div className="bg-brand-cta relative flex h-full min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl p-7 md:p-8">
              <span className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-white/15 blur-2xl" aria-hidden="true" />
              <p className="relative mb-3 text-xs font-bold tracking-[0.14em] text-white/80 uppercase">Your business next?</p>
              <h3 className="relative mb-3 text-2xl leading-tight font-extrabold text-white md:text-[28px]">
                Tell us your goal, and we&apos;ll show you how we&apos;d reach it.
              </h3>
              <p className="relative mb-6 text-sm text-white/85">A free 30-minute call with our operations team. No obligation.</p>
              <Link
                href={CASE_STUDY_CONTACT_HREF}
                className="group bg-brand-primary-900 hover:bg-brand-primary relative inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 max-sm:self-center">
                Speak With Our Team
                <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default CaseStudiesGrid;
