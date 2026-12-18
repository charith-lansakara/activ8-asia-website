import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';

const iconBase = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const groups = [
  {
    title: 'Executive leadership',
    text: 'The directors setting our vision and guiding growth across the USA, UK and Australia.',
    icon: (
      <svg {...iconBase} className="size-6">
        <path d="M4 18l2-9 4 4 2-6 2 6 4-4 2 9z" />
        <path d="M4 21h16" />
      </svg>
    ),
  },
  {
    title: 'Operations leadership',
    text: 'The people behind our service quality, SLA performance and day-to-day client delivery.',
    icon: (
      <svg {...iconBase} className="size-6">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
      </svg>
    ),
  },
  {
    title: 'Technology & people',
    text: 'The leaders driving our digital tools, training and the culture that keeps our teams growing.',
    icon: (
      <svg {...iconBase} className="size-6">
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1" />
        <path d="M16 4.5a3.5 3.5 0 0 1 0 7" />
        <path d="M18.5 14.5a6.5 6.5 0 0 1 3 5.5" />
      </svg>
    ),
  },
];

/* Leadership team: "coming soon" placeholder until profiles are published */
const LeadershipTeamSection1 = () => {
  return (
    <section
      className="bg-neutral-light dark:bg-background-6 relative overflow-hidden pt-[130px] pb-16 sm:pt-[150px] md:pb-20 lg:pb-24 xl:pt-[180px]"
      aria-labelledby="leadership-heading">
      {/* soft glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="bg-brand-secondary/15 absolute top-24 -left-32 size-96 rounded-full blur-3xl" />
        <span className="bg-brand-cta/10 absolute -right-32 bottom-20 size-96 rounded-full blur-3xl" />
      </div>

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto max-w-[760px] text-center">
          <RevealAnimation delay={0.1}>
            <p className="text-brand-secondary-dark mb-5 text-sm font-semibold tracking-[0.18em] uppercase">Leadership Team</p>
          </RevealAnimation>

          <RevealAnimation delay={0.15}>
            <h1
              id="leadership-heading"
              className="dark:text-accent text-neutral-dark mb-5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[34px] md:mb-6 md:text-[44px] xl:text-[56px]">
              Meet the People Behind{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Activ8 Asia
              </span>
            </h1>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <p className="dark:text-accent/70 text-neutral-dark/70 mx-auto max-w-[620px] text-base leading-relaxed md:text-lg">
              We&apos;re putting the finishing touches on our leadership profiles. Soon you&apos;ll be able to meet the
              team guiding our people, our clients and our growth. In the meantime, learn more about who we are.
            </p>
          </RevealAnimation>

          <RevealAnimation delay={0.25}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 md:mt-10 md:flex-row">
              <LinkButton href="/company/about-us/" btnClass="btn-md-v2 border-0 !bg-brand-cta !text-white hover:!bg-brand-cta-hover">
                About Activ8 Asia
              </LinkButton>
              <LinkButton href="/company/careers/" btnClass="btn-md-v2 border-0 !bg-brand-secondary-dark !text-white hover:!bg-brand-primary">
                Join our team
              </LinkButton>
            </div>
          </RevealAnimation>
        </div>

        {/* placeholder profile cards */}
        <div className="mx-auto mt-14 max-w-[1080px] md:mt-20">
          <RevealAnimation delay={0.3}>
            <p className="dark:text-accent/60 text-neutral-dark/60 mb-6 text-center text-sm font-semibold tracking-[0.15em] uppercase md:mb-8">
              Profiles coming soon
            </p>
          </RevealAnimation>

          <ul className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3 lg:gap-6">
            {groups.map((item, index) => {
              const cta = index % 2 === 1;
              return (
                <RevealAnimation key={item.title} delay={0.35 + index * 0.05}>
                  <li className="dark:bg-background-5 border-brand-secondary-200 relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white p-6 shadow-[0_16px_40px_rgba(127,68,159,0.08)] md:p-7 dark:border-white/10">
                    <span
                      className={
                        cta
                          ? 'from-brand-cta to-brand-secondary absolute inset-x-0 top-0 h-1 bg-gradient-to-r'
                          : 'from-brand-secondary-dark to-brand-cta absolute inset-x-0 top-0 h-1 bg-gradient-to-r'
                      }
                      aria-hidden="true"
                    />

                    {/* avatar placeholders */}
                    <div className="mb-6 flex items-center" aria-hidden="true">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="bg-brand-secondary-100 dark:bg-background-6 -ml-3 flex size-14 items-center justify-center rounded-full ring-4 ring-white first:ml-0 dark:ring-white/10">
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="text-brand-secondary/40 size-8 animate-pulse motion-reduce:animate-none">
                            <circle cx="12" cy="9" r="4" />
                            <path d="M4 21a8 8 0 0 1 16 0z" />
                          </svg>
                        </span>
                      ))}
                      <span
                        className={
                          cta
                            ? 'bg-brand-cta/10 text-brand-cta ml-auto flex size-12 items-center justify-center rounded-2xl'
                            : 'bg-brand-secondary-100 text-brand-secondary-dark ml-auto flex size-12 items-center justify-center rounded-2xl'
                        }>
                        {item.icon}
                      </span>
                    </div>

                    <h2 className="dark:text-accent text-neutral-dark mb-2 text-xl font-bold">{item.title}</h2>
                    <p className="dark:text-accent/70 text-neutral-dark/70 leading-relaxed">{item.text}</p>

                    {/* placeholder shimmer lines */}
                    <div className="mt-6 space-y-2.5" aria-hidden="true">
                      <span className="bg-brand-secondary-100/70 block h-2 w-full animate-pulse rounded-full motion-reduce:animate-none dark:bg-white/10" />
                      <span className="bg-brand-secondary-100/70 block h-2 w-3/5 animate-pulse rounded-full motion-reduce:animate-none dark:bg-white/10" />
                    </div>
                  </li>
                </RevealAnimation>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default LeadershipTeamSection1;
