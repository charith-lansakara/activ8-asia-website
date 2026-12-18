import RevealAnimation from '@/components/animation/RevealAnimation';
import { getCareerCards } from '@/utils/careers';
import CareerIcon from './CareerIcon';
import CareerJobsList from './CareerJobsList';

/* Section 1: open positions (one card per src/data/careers/*.md) */
const CareersSection1 = () => {
  const jobs = getCareerCards();
  const locations = new Set(jobs.map((j) => j.location.split(',')[0].trim()));

  return (
    <section
      id="open-positions"
      className="bg-neutral-light dark:bg-background-6 relative scroll-mt-24 pt-[130px] pb-12 sm:pt-[150px] md:pb-20 lg:pb-24 xl:pt-[180px]"
      aria-labelledby="open-positions-heading">
      {/* soft glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="bg-brand-secondary/15 absolute top-24 -left-32 size-96 rounded-full blur-3xl" />
        <span className="bg-brand-cta/10 absolute -right-32 bottom-20 size-96 rounded-full blur-3xl" />
      </div>

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto mb-8 max-w-[820px] text-center md:mb-12">
          <RevealAnimation delay={0.1}>
            <span className="text-brand-secondary-dark ring-brand-secondary-200 mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold ring-1">
              <span className="bg-brand-cta size-1.5 rounded-full" aria-hidden="true" />
              Careers at Activ8 Asia
            </span>
          </RevealAnimation>
          <RevealAnimation delay={0.15}>
            <h1
              id="open-positions-heading"
              className="dark:text-accent text-neutral-dark mb-5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[34px] md:mb-6 md:text-[44px] xl:text-[56px]">
              Current{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Open Positions
              </span>
            </h1>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
              Find a role that fits you and grow your career with a global team.
            </p>
          </RevealAnimation>

          {jobs.length > 0 && (
            <RevealAnimation delay={0.25}>
              <ul className="mt-6 flex flex-wrap justify-center gap-2 sm:mt-7 sm:gap-3">
                <li className="text-brand-primary-900 inline-flex max-w-full items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold sm:px-4 shadow-[0_8px_24px_rgba(127,68,159,0.10)]">
                  <span className="bg-brand-secondary-100 text-brand-secondary-dark flex size-7 items-center justify-center rounded-full">
                    <CareerIcon name="briefcase" className="size-4" />
                  </span>
                  {jobs.length} open {jobs.length === 1 ? 'role' : 'roles'}
                </li>
                <li className="text-brand-primary-900 inline-flex max-w-full items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold sm:px-4 shadow-[0_8px_24px_rgba(252,71,71,0.10)]">
                  <span className="bg-brand-cta/10 text-brand-cta flex size-7 items-center justify-center rounded-full">
                    <CareerIcon name="pin" className="size-4" />
                  </span>
                  {Array.from(locations).join(' & ')}
                </li>
              </ul>
            </RevealAnimation>
          )}
        </div>

        <RevealAnimation delay={0.3}>
          <div>
            <CareerJobsList jobs={jobs} />
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

CareersSection1.displayName = 'CareersSection1';
export default CareersSection1;
