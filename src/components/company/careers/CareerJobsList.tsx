'use client';

import { ICareerCard } from '@/interface/careers';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { ReactNode, useMemo, useState } from 'react';
import CareerIcon, { CareerIconName } from './CareerIcon';

const ALL = 'All roles';
const FADE_IN = `@keyframes a8JobIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`;

/* client-safe copy of careerHref (utils/careers uses fs) */
const jobHref = (slug: string) => `/company/careers/${slug}/`;

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const MetaChip = ({ icon, children }: { icon: CareerIconName; children: ReactNode }) => (
  <span className="dark:text-accent/70 text-neutral-dark/70 bg-neutral-light dark:bg-background-6 inline-flex max-w-full items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium">
    <CareerIcon name={icon} className="text-brand-secondary-dark size-3.5" />
    {children}
  </span>
);

const JobCard = ({ job, cta }: { job: ICareerCard; cta: boolean }) => (
  <Link
    href={jobHref(job.slug)}
    className={cn(
      'group dark:bg-background-5 border-brand-secondary-200 relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border bg-white p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 md:p-7 dark:border-white/10',
      cta
        ? 'hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
        : 'hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
    )}>
    {/* accent bar, grows on hover */}
    <span
      className={cn(
        'absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100',
        cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
      )}
      aria-hidden="true"
    />

    <div className="mb-4 flex items-start justify-between gap-3 sm:mb-5 sm:gap-4">
      <span
        className={cn(
          'inline-flex min-w-0 items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold',
          cta ? 'bg-brand-cta/10 text-brand-cta' : 'bg-brand-secondary-100 text-brand-secondary-dark',
        )}>
        <span className={cn('size-1.5 rounded-full', cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark')} aria-hidden="true" />
        {job.department}
      </span>
      <span
        className={cn(
          'flex size-10 shrink-0 items-center justify-center rounded-full transition-all sm:size-11 duration-300 group-hover:-rotate-45 group-hover:text-white',
          cta
            ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
            : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
        )}
        aria-hidden="true">
        <CareerIcon name="arrow" className="size-5" />
      </span>
    </div>

    <h3
      className={cn(
        'dark:text-accent text-neutral-dark mb-2 text-xl leading-snug font-bold break-words transition-colors duration-300 md:text-2xl',
        cta ? 'group-hover:text-brand-cta' : 'group-hover:text-brand-secondary-dark',
      )}>
      {job.title}
    </h3>
    <p className="dark:text-accent/70 text-neutral-dark/70 mb-5 text-[15px] leading-relaxed sm:mb-6 sm:text-base">{job.shortDescription}</p>

    <div className="mb-5 flex flex-wrap gap-2 sm:mb-6">
      <MetaChip icon="pin">{job.location}</MetaChip>
      <MetaChip icon="clock">
        {job.employmentType}
        {job.workMode ? ` · ${job.workMode}` : ''}
      </MetaChip>
      {job.offeredSalary && <MetaChip icon="wallet">{job.offeredSalary}</MetaChip>}
    </div>

    <div className="border-brand-secondary-200 mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-4 sm:pt-5 dark:border-white/10">
      <span className="dark:text-accent/50 text-neutral-dark/50 inline-flex items-center gap-1.5 text-sm">
        <CareerIcon name="calendar" className="size-4" />
        Posted {job.postedLabel}
      </span>
      <span
        className={cn(
          'inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3',
          cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
        )}>
        View role
        <CareerIcon name="arrow" className="size-4" />
      </span>
    </div>
  </Link>
);

const CareerJobsList = ({ jobs }: { jobs: ICareerCard[] }) => {
  const [active, setActive] = useState(ALL);

  const departments = useMemo(() => {
    const counts = new Map<string, number>();
    jobs.forEach((j) => counts.set(j.department, (counts.get(j.department) ?? 0) + 1));
    return [[ALL, jobs.length] as const, ...Array.from(counts.entries())];
  }, [jobs]);

  const visible = active === ALL ? jobs : jobs.filter((j) => j.department === active);

  if (!jobs.length) {
    return (
      <div className="dark:bg-background-5 border-brand-secondary-200 mx-auto max-w-[640px] rounded-3xl border border-dashed bg-white px-5 py-10 text-center sm:px-6 sm:py-14">
        <span className="bg-brand-secondary-100 text-brand-secondary-dark mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl">
          <CareerIcon name="briefcase" className="size-7" />
        </span>
        <h3 className="dark:text-accent text-neutral-dark mb-2 text-xl font-bold">No open positions right now</h3>
        <p className="dark:text-accent/70 text-neutral-dark/70 mb-6">
          We&apos;re always happy to meet great people. Send us your CV and we&apos;ll be in touch when a role opens.
        </p>
        <a
          href="#apply"
          className="bg-brand-cta hover:bg-brand-cta-hover inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white transition-colors duration-300">
          Send your CV
          <CareerIcon name="arrow" className="size-4" />
        </a>
      </div>
    );
  }

  return (
    <div>
      <style>{FADE_IN}</style>

      {/* department filter */}
      {departments.length > 2 && (
        <div className="mb-6 flex justify-center md:mb-10">
          <div
            className="dark:bg-background-5 border-brand-secondary-200 inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-3xl border bg-white p-1.5 dark:border-white/10"
            role="group"
            aria-label="Filter positions by department">
            {departments.map(([name, count]) => {
              const isActive = active === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setActive(name)}
                  aria-pressed={isActive}
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-300 sm:px-4',
                    isActive
                      ? 'from-brand-primary-900 via-brand-primary-700 to-brand-primary bg-gradient-to-br text-white shadow-[0_8px_20px_rgba(57,24,74,0.25)]'
                      : 'dark:text-accent/70 text-neutral-dark/70 hover:text-brand-secondary-dark hover:bg-brand-secondary-50 dark:hover:bg-white/5',
                  )}>
                  {name}
                  <span
                    className={cn(
                      'rounded-full px-1.5 py-0.5 text-[11px] leading-none font-bold',
                      isActive ? 'bg-white/20 text-white' : 'bg-brand-secondary-100 text-brand-secondary-dark',
                    )}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <ul key={active} className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:gap-6" aria-live="polite">
        {visible.map((job, i) => (
          <li key={job.slug} style={{ animation: `a8JobIn .5s cubic-bezier(.22,1,.36,1) ${i * 60}ms both` }}>
            <JobCard job={job} cta={isCta(i)} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CareerJobsList;
