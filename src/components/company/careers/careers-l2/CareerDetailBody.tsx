import RevealAnimation from '@/components/animation/RevealAnimation';
import { ICareer } from '@/interface/careers';
import { formatCareerDate } from '@/utils/careers';
import { cn } from '@/utils/cn';
import ReactMarkdown, { type Components } from 'react-markdown';
import CareerIcon, { CareerIconName } from '../CareerIcon';

/* Markdown styling for the job description */
const markdownComponents: Components = {
  h2: ({ children }) => (
    <h2 className="dark:text-accent text-neutral-dark mt-10 mb-4 flex items-center gap-3 text-[22px] font-bold tracking-[-0.01em] first:mt-0 sm:text-2xl md:mt-12 md:mb-5 md:text-[28px]">
      <span className="from-brand-secondary-dark to-brand-cta h-7 w-1.5 shrink-0 rounded-full bg-gradient-to-b" aria-hidden="true" />
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="dark:text-accent text-neutral-dark mt-8 mb-3 text-xl font-bold">{children}</h3>,
  h4: ({ children }) => <h4 className="dark:text-accent text-neutral-dark mt-12 mb-5 text-2xl font-bold first:mt-0">{children}</h4>,
  h5: ({ children }) => <h5 className="dark:text-accent text-neutral-dark mt-10 mb-4 text-xl font-bold">{children}</h5>,
  p: ({ children }) => <p className="dark:text-accent/70 text-neutral-dark/70 mb-5 text-[15px] leading-relaxed sm:text-base md:text-lg">{children}</p>,
  strong: ({ children }) => <strong className="text-brand-primary-900 dark:text-accent font-semibold">{children}</strong>,
  ul: ({ children }) => <ul className="mb-6 space-y-3">{children}</ul>,
  ol: ({ children }) => <ol className="mb-6 list-decimal space-y-3 pl-5">{children}</ol>,
  li: ({ children }) => (
    <li className="dark:text-accent/80 text-neutral-dark/80 flex items-start gap-3 leading-relaxed">
      <span className="bg-brand-secondary-100 text-brand-secondary-dark mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full" aria-hidden="true">
        <CareerIcon name="check" className="size-3.5" />
      </span>
      <span className="min-w-0">{children}</span>
    </li>
  ),
  a: ({ children, href }) => (
    <a href={href} className="text-brand-secondary-dark hover:text-brand-cta font-semibold underline underline-offset-2">
      {children}
    </a>
  ),
};

interface OverviewRow {
  label: string;
  value?: string;
  icon: CareerIconName;
}

/* Job overview (sticky card) + job description (markdown) */
const CareerDetailBody = ({ job }: { job: ICareer }) => {
  const rows = (
    [
      { label: 'Date posted', value: formatCareerDate(job.datePosted), icon: 'calendar' },
      { label: 'Expiration date', value: formatCareerDate(job.expirationDate), icon: 'calendar-x' },
      { label: 'Location', value: job.location, icon: 'pin' },
      { label: 'Job type', value: [job.employmentType, job.workMode].filter(Boolean).join(' · '), icon: 'clock' },
      { label: 'Offered salary', value: job.offeredSalary, icon: 'wallet' },
      { label: 'Experience', value: job.experience, icon: 'award' },
      { label: 'Qualification', value: job.qualification, icon: 'graduation' },
    ] as OverviewRow[]
  ).filter((row) => !!row.value);

  return (
    <section id="job-details" className="dark:bg-background-6 relative scroll-mt-24 bg-white py-12 md:py-20 lg:py-24">
      <div className="main-container">
        <div className="grid min-w-0 grid-cols-1 items-start gap-8 md:gap-10 lg:grid-cols-[380px_1fr] lg:gap-14 xl:gap-20">
          {/* ---------- job overview ---------- */}
          <RevealAnimation delay={0.1}>
            <aside className="dark:bg-background-5 border-brand-secondary-200 relative overflow-hidden rounded-[24px] border bg-white p-5 sm:rounded-[28px] sm:p-6 shadow-[0_24px_60px_rgba(127,68,159,0.12)] md:p-8 lg:sticky lg:top-32 dark:border-white/10">
              <span className="from-brand-secondary-dark via-brand-secondary to-brand-cta absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r" aria-hidden="true" />
              <span className="bg-brand-cta-soft pointer-events-none absolute -top-16 -right-16 size-44 rounded-full blur-3xl" aria-hidden="true" />

              <h2 className="dark:text-accent text-neutral-dark relative mb-6 text-xl font-bold">Job Overview</h2>

              <dl className="relative">
                {rows.map((row, index) => (
                  <div
                    key={row.label}
                    className="border-brand-secondary-200 flex items-start gap-3.5 border-b py-4 first:pt-0 last:border-b-0 dark:border-white/10">
                    <span
                      className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-xl',
                        index % 2 === 1 ? 'bg-brand-cta/10 text-brand-cta' : 'bg-brand-secondary-100 text-brand-secondary-dark',
                      )}>
                      <CareerIcon name={row.icon} className="size-5" />
                    </span>
                    <div className="min-w-0 break-words">
                      <dt className="dark:text-accent text-neutral-dark text-sm font-semibold">{row.label}</dt>
                      <dd className="dark:text-accent/65 text-neutral-dark/65 mt-0.5 text-sm leading-relaxed">{row.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              {job.jobSkills?.length > 0 && (
                <div className="border-brand-secondary-200 relative mt-2 border-t pt-6 dark:border-white/10">
                  <h3 className="dark:text-accent text-neutral-dark mb-4 text-lg font-bold">Job Skills</h3>
                  <ul className="flex flex-wrap gap-2">
                    {job.jobSkills.map((skill, i) => (
                      <li
                        key={skill}
                        className={cn(
                          'rounded-full border px-3.5 py-1.5 text-xs font-semibold',
                          i % 2 === 1
                            ? 'border-brand-cta/25 text-brand-cta bg-brand-cta/5'
                            : 'border-brand-secondary-200 text-brand-secondary-dark bg-brand-secondary-50',
                        )}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <a
                href="#apply"
                className="group bg-brand-cta hover:bg-brand-cta-hover relative mt-7 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white shadow-[0_14px_35px_rgba(252,71,71,0.30)] transition-all duration-300">
                Apply now
                <CareerIcon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </aside>
          </RevealAnimation>

          {/* ---------- job description ---------- */}
          <RevealAnimation delay={0.2}>
            <article className="min-w-0 break-words">
              <ReactMarkdown components={markdownComponents}>{job.content}</ReactMarkdown>
            </article>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default CareerDetailBody;
