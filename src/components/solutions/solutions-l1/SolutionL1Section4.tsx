import Link from 'next/link';
import RevealAnimation from '../../animation/RevealAnimation';

const oldWay = [
  'Recruitment and staff turnover increase operational costs and management time.',
  'Fixed workforce costs can remain high when demand fluctuates.',
  'Maintaining consistent quality requires dedicated processes and oversight.',
  'Responding to seasonal or unexpected demand can take valuable time.',
];

const activ8Way = [
  'Access dedicated, trained teams aligned with your operational requirements.',
  'Flexible support models that adapt to changing business demand.',
  'Quality assurance, performance monitoring, and transparent reporting.',
  'Increase or reduce operational capacity as your business requirements change.',
];

const SolutionL1Section4 = () => {
  return (
    <section
      className="dark:bg-background-6 bg-neutral-light py-14 md:py-20 lg:py-24"
      aria-labelledby="why-outsource-heading">
      <div className="main-container">
        {/* heading */}
        <div className="mx-auto mb-10 max-w-[640px] text-center md:mb-12">
          <RevealAnimation delay={0.1}>
            <span className="bg-brand-secondary-100 text-brand-secondary-dark mb-5 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase">
              Why outsource with us
            </span>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h2
              id="why-outsource-heading"
              className="dark:text-accent text-neutral-dark text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              Focus on Your Core Business. Let Us Manage the Operations.
            </h2>
          </RevealAnimation>
        </div>

        {/* comparison */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* in-house model */}
          <RevealAnimation delay={0.3} direction="left" offset={40}>
            <article className="border-neutral-dark/5 bg-neutral-light h-full rounded-[24px] border p-7 md:p-9 dark:border-white/10 dark:bg-white/5">
              <p className="dark:text-accent/45 text-neutral-dark/45 mb-3 text-[11px] font-bold tracking-[0.14em] uppercase">
                The in-house model
              </p>
              <h3 className="dark:text-accent text-neutral-dark mb-6 text-xl font-bold md:text-[22px]">
                Managing Everything Internally
              </h3>
              <ul className="space-y-4">
                {oldWay.map((item) => (
                  <li
                    key={item}
                    className="dark:text-accent/60 text-neutral-dark/65 flex items-start gap-3 text-sm md:text-[15px]">
                    <span
                      className="bg-neutral-dark/8 text-neutral-dark/40 mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full dark:bg-white/10"
                      aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none" className="size-2.5">
                        <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </RevealAnimation>

          {/* activ8 asia approach */}
          <RevealAnimation delay={0.4} direction="right" offset={40}>
            <article className="from-brand-primary-700 via-brand-primary to-brand-primary relative h-full overflow-hidden rounded-[24px] bg-gradient-to-br p-7 shadow-[0_24px_60px_rgba(57,24,74,0.35)] md:p-9">
              <span
                className="bg-brand-secondary/30 pointer-events-none absolute -top-20 -right-20 size-56 rounded-full blur-3xl"
                aria-hidden="true"
              />
              <span
                className="bg-brand-cta/10 pointer-events-none absolute -bottom-24 -left-16 size-56 rounded-full blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <p className="text-brand-cta mb-3 text-[11px] font-bold tracking-[0.14em] uppercase">
                  The Activ8 Asia approach
                </p>
                <h3 className="mb-6 text-xl font-bold text-white md:text-[22px]">Outsourcing with Activ8 Asia</h3>
                <ul className="space-y-4">
                  {activ8Way.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-white/90 md:text-[15px]">
                      <span
                        className="bg-brand-cta text-neutral-dark mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full"
                        aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" className="size-3">
                          <path
                            d="M3.5 8.5l3 3 6-7"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </RevealAnimation>
        </div>

        {/* CTA */}
        <RevealAnimation delay={0.5}>
          <div className="mt-10 flex justify-center md:mt-12">
            <Link
              href="/contact-us"
              className="group bg-neutral-dark inline-flex items-center gap-4 rounded-full py-2 pr-2 pl-6 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_12px_30px_rgba(51,51,51,0.25)]">
              Talk to an Outsourcing Specialist
              <span className="bg-brand-cta text-neutral-dark flex size-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1">
                <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden="true">
                  <path
                    d="M4 10h12M11 5l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default SolutionL1Section4;
