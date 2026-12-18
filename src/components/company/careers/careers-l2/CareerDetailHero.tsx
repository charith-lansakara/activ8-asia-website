import RevealAnimation from '@/components/animation/RevealAnimation';
import { ICareer } from '@/interface/careers';
import { formatCareerDate } from '@/utils/careers';
import Link from 'next/link';
import type { ReactNode } from 'react';
import CareerIcon, { CareerIconName } from '../CareerIcon';

const Chip = ({ icon, children }: { icon: CareerIconName; children: ReactNode }) => (
  <li className="text-brand-primary-900 dark:bg-background-5 dark:text-accent/80 inline-flex max-w-full items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-medium sm:px-4 shadow-[0_8px_24px_rgba(127,68,159,0.10)]">
    <CareerIcon name={icon} className="text-brand-secondary-dark size-4" />
    {children}
  </li>
);

/* Job page hero: title, short description and key facts */
const CareerDetailHero = ({ job }: { job: ICareer }) => {
  return (
    <section className="bg-neutral-light dark:bg-background-6 relative pt-[130px] pb-12 sm:pt-[150px] md:pb-16 xl:pt-[180px]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="bg-brand-secondary/15 absolute top-24 -left-32 size-96 rounded-full blur-3xl" />
        <span className="bg-brand-cta/10 absolute -right-32 -bottom-20 size-96 rounded-full blur-3xl" />
      </div>

      <div className="main-container relative z-10">
        <div className="mx-auto max-w-[900px] text-center">
          <RevealAnimation delay={0.1}>
            <Link
              href="/company/careers/#open-positions"
              className="text-neutral-dark/60 hover:text-brand-secondary-dark dark:text-accent/60 mx-auto mb-8 flex w-fit items-center gap-2 text-sm font-semibold transition-colors duration-300">
              <CareerIcon name="arrow-left" className="size-4" />
              All open positions
            </Link>
          </RevealAnimation>

          <RevealAnimation delay={0.15}>
            <span className="text-brand-secondary-dark ring-brand-secondary-200 mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold ring-1">
              <span className="bg-brand-cta size-1.5 rounded-full" aria-hidden="true" />
              {job.department}
            </span>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <h1 className="dark:text-accent text-neutral-dark mb-5 text-[30px] leading-[1.1] font-extrabold tracking-[-0.03em] break-words sm:text-[34px] md:text-[44px] xl:text-[56px]">
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                {job.title}
              </span>
            </h1>
          </RevealAnimation>

          <RevealAnimation delay={0.25}>
            <p className="dark:text-accent/70 text-neutral-dark/70 mx-auto mb-8 max-w-[680px] text-base leading-relaxed md:text-lg">
              {job.shortDescription}
            </p>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <ul className="mb-8 flex flex-wrap justify-center gap-2 sm:mb-9 sm:gap-3">
              <Chip icon="pin">{job.location}</Chip>
              <Chip icon="clock">
                {job.employmentType}
                {job.workMode ? ` · ${job.workMode}` : ''}
              </Chip>
              <Chip icon="calendar">Posted {formatCareerDate(job.datePosted, true)}</Chip>
            </ul>
          </RevealAnimation>

          <RevealAnimation delay={0.35}>
            <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#apply"
                className="group bg-brand-cta hover:bg-brand-cta-hover inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white shadow-[0_14px_35px_rgba(252,71,71,0.30)] transition-all duration-300">
                Apply for this role
                <CareerIcon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#job-details"
                className="border-brand-secondary-200 text-brand-secondary-dark hover:bg-brand-secondary-dark hover:border-brand-secondary-dark dark:bg-background-5 inline-flex items-center justify-center gap-2 rounded-full border bg-white px-7 py-3.5 font-semibold transition-all duration-300 hover:text-white">
                View details
              </a>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default CareerDetailHero;
