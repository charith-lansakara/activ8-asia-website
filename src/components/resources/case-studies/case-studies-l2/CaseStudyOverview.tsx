import RevealAnimation from '@/components/animation/RevealAnimation';
import { HeadingText } from '@/components/industries/IndustryShared';
import { ICaseStudy } from '@/interface/caseStudies';
import Link from 'next/link';
import { Eyebrow, sectionTitleClass } from '../CaseStudyShared';

/* Overview, key takeaways and "Services we provided" */
const CaseStudyOverview = ({ study }: { study: ICaseStudy }) => {
  const { overview, services } = study;

  return (
    <section className="dark:bg-background-6 bg-white py-16 md:py-20 lg:py-24" aria-labelledby="case-overview-heading">
      <div className="main-container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 xl:gap-20">
          {/* overview */}
          <div className="text-center lg:text-left">
            <RevealAnimation delay={0.1}>
              <div>
                <Eyebrow>Overview</Eyebrow>
                <h2 id="case-overview-heading" className={`${sectionTitleClass} mb-6`}>
                  <HeadingText text={overview.heading} highlight={overview.highlight} />
                </h2>
              </div>
            </RevealAnimation>
            <RevealAnimation delay={0.15}>
              <div className="dark:text-accent/70 text-neutral-dark/70 mb-8 space-y-5 text-base leading-relaxed md:text-lg">
                {overview.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </RevealAnimation>

            {overview.takeaways.length > 0 && (
              <RevealAnimation delay={0.2}>
                <div className="dark:bg-background-5 border-brand-secondary-200 rounded-3xl border bg-white p-6 text-left shadow-3 md:p-8 dark:border-white/10">
                  <h3 className="dark:text-accent text-neutral-dark mb-5 flex items-center gap-3 text-lg font-bold">
                    <span className="bg-brand-cta flex size-9 items-center justify-center rounded-xl text-white">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden="true">
                        <rect x="4" y="4" width="16" height="16" rx="3" />
                        <path d="M8.5 12l2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    Key takeaways
                  </h3>
                  <ul className="space-y-3">
                    {overview.takeaways.map((t) => (
                      <li key={t} className="dark:text-accent/80 text-neutral-dark/80 flex items-start gap-3 leading-relaxed">
                        <span className="bg-brand-secondary-dark mt-2.5 size-1.5 shrink-0 rounded-full" aria-hidden="true" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealAnimation>
            )}
          </div>

          {/* services */}
          {services.items.length > 0 && (
            <RevealAnimation delay={0.2}>
              <aside className="bg-neutral-light dark:bg-background-5 rounded-3xl p-6 md:p-8 lg:sticky lg:top-32">
                <h3 className="dark:text-accent/60 text-neutral-dark/60 mb-3 text-xs font-bold tracking-[0.14em] uppercase">
                  Services we provided
                </h3>
                {services.intro && (
                  <p className="dark:text-accent/70 text-neutral-dark/70 mb-5 text-sm leading-relaxed">{services.intro}</p>
                )}
                <ul className="flex flex-wrap gap-2">
                  {services.items.map((s, i) => (
                    <li key={s.label}>
                      <Link
                        href={s.href}
                        className="dark:bg-background-6 dark:text-accent text-neutral-dark hover:border-brand-secondary-dark hover:text-brand-secondary-dark border-brand-secondary-200 inline-flex items-center gap-2 rounded-full border bg-white px-3.5 py-2 text-sm font-semibold transition-all duration-300 dark:border-white/10">
                        <span
                          className={i % 2 ? 'bg-brand-cta size-1.5 rounded-full' : 'bg-brand-secondary-dark size-1.5 rounded-full'}
                          aria-hidden="true"
                        />
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            </RevealAnimation>
          )}
        </div>
      </div>
    </section>
  );
};

export default CaseStudyOverview;
