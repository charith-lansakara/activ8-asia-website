import RevealAnimation from '@/components/animation/RevealAnimation';
import { Eyebrow, sectionTitleClass } from './CaseStudyShared';

/* Overview + "At a glance" (counts come from the case study files) */
const CaseStudiesOverview = ({ clients, industries, operations }: { clients: number; industries: number; operations: number }) => {
  const glance = [
    `${clients} ${clients === 1 ? 'client' : 'clients'} across ${industries} ${industries === 1 ? 'industry' : 'industries'}`,
    `${operations} ${operations === 1 ? 'operation' : 'operations'} run end to end`,
    'Customer experience, contact centre, tele-sales, verification and back-office services',
    'All teams based in Sri Lanka',
    "Every result measured against the client's own targets",
  ];

  return (
    <section className="dark:bg-background-6 bg-white pb-16 md:pb-20 lg:pb-24" aria-labelledby="cs-overview-heading">
      <div className="main-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <RevealAnimation delay={0.1}>
              <div>
                <Eyebrow>Overview</Eyebrow>
                <h2 id="cs-overview-heading" className={`${sectionTitleClass} mb-6`}>
                  BPO and contact centre results,{' '}
                  <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">explained</span>
                </h2>
              </div>
            </RevealAnimation>
            <RevealAnimation delay={0.15}>
              <div className="dark:text-accent/70 text-neutral-dark/70 space-y-5 text-base leading-relaxed md:text-lg">
                <p>
                  Activ8 Asia is a BPO and customer experience company based in Sri Lanka. We run customer service, sales calls,
                  verification and back-office work for businesses that want to grow without building a large in-house team.
                </p>
                <p>
                  Each case study below shows a real operation we took over: the problem the client faced, what our team
                  changed, and the results, such as shorter calls, more calls answered on time, higher sales and lower staff
                  turnover.
                </p>
              </div>
            </RevealAnimation>
          </div>

          <div className="lg:col-span-5">
            <RevealAnimation delay={0.2}>
              <div className="dark:bg-background-5 border-brand-secondary-200 rounded-3xl border bg-white p-6 shadow-3 md:p-8 dark:border-white/10">
                <h3 className="dark:text-accent text-neutral-dark mb-5 flex items-center gap-3 text-lg font-bold">
                  <span className="bg-brand-cta flex size-9 items-center justify-center rounded-xl text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden="true">
                      <rect x="4" y="4" width="16" height="16" rx="3" />
                      <path d="M8.5 12l2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  At a glance
                </h3>
                <ul className="space-y-3">
                  {glance.map((g) => (
                    <li key={g} className="dark:text-accent/80 text-neutral-dark/80 flex items-start gap-3 leading-relaxed">
                      <span className="bg-brand-secondary-dark mt-2.5 size-1.5 shrink-0 rounded-full" aria-hidden="true" />
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesOverview;
