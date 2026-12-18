import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';
import { cn } from '@/utils/cn';
import { ReactNode } from 'react';

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'size-5',
  'aria-hidden': true,
};

const steps: { label: string; height: string; icon: ReactNode }[] = [
  {
    label: 'Join',
    height: 'h-[120px] md:h-[140px]',
    icon: (
      <svg {...iconProps}>
        <circle cx="10" cy="8" r="3.5" />
        <path d="M3.5 20v-1a6.5 6.5 0 0 1 13 0v1M19 8v6M16 11h6" />
      </svg>
    ),
  },
  {
    label: 'Learn',
    height: 'h-[160px] md:h-[190px]',
    icon: (
      <svg {...iconProps}>
        <path d="M2.5 9 12 4.5 21.5 9 12 13.5z" />
        <path d="M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11" />
      </svg>
    ),
  },
  {
    label: 'Lead',
    height: 'h-[200px] md:h-[240px]',
    icon: (
      <svg {...iconProps}>
        <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
      </svg>
    ),
  },
  {
    label: 'Grow',
    height: 'h-[240px] md:h-[290px]',
    icon: (
      <svg {...iconProps}>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
];

// ⚠ CLIENT TO CONFIRM: replace with one real promotion story (with the team member's permission)
const promotionStory = {
  quote:
    "It's been 2 months since I've joined the company and so far, the experience has been really amazing. Specially the company culture is something I genuinely appreciate and as a new joiner I feel glad to be a part of this company full of supportive and friendly people. Excited to go ahead!",
  name: 'Nethari Joshep',
  journey: '2 Months at Activ8 Asia',
};

const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const LifeAtActiv8AsiaSection3 = ({ className }: { className?: string }) => {
  return (
    <section
      className={cn('dark:bg-background-6 relative overflow-hidden bg-white py-16 md:py-20 lg:py-24', className)}
      aria-labelledby="career-growth-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-10 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-10 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* ---------- LEFT: copy ---------- */}
          <div className="text-center lg:col-span-5 lg:text-left">
            <RevealAnimation delay={0.1}>
              <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase">
                <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                Learning &amp; Professional Growth
              </span>
            </RevealAnimation>

            <RevealAnimation delay={0.15}>
              <h2
                id="career-growth-heading"
                className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                Build a Career,{' '}
                <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                  Not Just a Job
                </span>
              </h2>
            </RevealAnimation>

            <RevealAnimation delay={0.2}>
              <p className="dark:text-accent/70 text-neutral-dark/70 mb-8 text-base leading-relaxed md:text-lg">
                Activ8 Asia supports continuous learning through professional development programmes, on-the-job
                coaching and certification opportunities. Team members can develop their skills and progress into roles
                such as team leads, trainers and managers as they grow within the organisation.
              </p>
            </RevealAnimation>

            <RevealAnimation delay={0.25}>
              <div className="flex justify-center lg:justify-start">
                <LinkButton
                  href="/company/careers/"
                  btnClass="btn-lg-v2 border-0 !bg-brand-cta !text-white hover:!bg-brand-cta-hover shadow-[0_14px_35px_rgba(252,71,71,0.30)]">
                  View Open Roles
                </LinkButton>
              </div>
            </RevealAnimation>
          </div>

          {/* ---------- RIGHT: career staircase + story ---------- */}
          <div className="lg:col-span-7">
            {/* staircase */}
            <ol
              className="bg-brand-secondary-50 dark:bg-background-5 relative grid grid-cols-4 items-end gap-3 rounded-[28px] p-5 pt-10 md:gap-4 md:p-7 md:pt-12"
              aria-label="Career path: Join, Learn, Lead, Grow">
              {/* rising dashed path */}
              <svg
                className="pointer-events-none absolute inset-x-6 top-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)]"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true">
                <path
                  d="M4 78 L33 62 L62 42 L96 18"
                  fill="none"
                  stroke="#fc4747"
                  strokeOpacity="0.35"
                  strokeWidth="0.6"
                  strokeDasharray="2 2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {steps.map((step, index) => {
                const cta = isCta(index);
                const last = index === steps.length - 1;
                return (
                  <li key={step.label} className="relative">
                    <RevealAnimation delay={0.25 + index * 0.1}>
                      <div
                        className={cn(
                          'group relative flex flex-col items-center justify-between overflow-hidden rounded-2xl p-3 pt-4 text-center transition-transform duration-300 hover:-translate-y-1 md:p-4',
                          step.height,
                          last
                            ? 'from-brand-primary-900 via-brand-primary-700 to-brand-primary bg-gradient-to-b text-white shadow-[0_20px_40px_rgba(57,24,74,0.30)]'
                            : 'dark:bg-background-6 border-brand-secondary-200 border bg-white shadow-[0_10px_30px_rgba(127,68,159,0.08)] dark:border-white/10',
                        )}>
                        {/* top accent bar */}
                        {!last && (
                          <span
                            className={cn(
                              'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
                              cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                            )}
                            aria-hidden="true"
                          />
                        )}

                        <span
                          className={cn(
                            'flex size-10 items-center justify-center rounded-xl md:size-11',
                            last
                              ? 'text-brand-cta bg-white/10 ring-1 ring-white/15'
                              : cta
                                ? 'bg-brand-cta/10 text-brand-cta'
                                : 'bg-brand-secondary-100 text-brand-secondary-dark',
                          )}>
                          {step.icon}
                        </span>

                        <div>
                          <p
                            className={cn(
                              'text-[11px] font-bold tracking-[0.14em] uppercase',
                              last ? 'text-white/60' : 'dark:text-accent/40 text-neutral-dark/40',
                            )}>
                            Step {String(index + 1).padStart(2, '0')}
                          </p>
                          <p
                            className={cn(
                              'text-lg font-extrabold md:text-xl',
                              last ? 'text-white' : 'dark:text-accent text-neutral-dark',
                            )}>
                            {step.label}
                          </p>
                        </div>
                      </div>
                    </RevealAnimation>
                  </li>
                );
              })}
            </ol>

            {/* promotion story */}
            <RevealAnimation delay={0.5}>
              <figure className="dark:bg-background-5 border-brand-secondary-200 relative mt-5 flex flex-col gap-5 overflow-hidden rounded-[24px] border bg-white p-6 sm:flex-row sm:items-center md:p-7 dark:border-white/10">
                <span
                  className="from-brand-secondary-dark to-brand-cta absolute inset-y-0 left-0 w-1 bg-gradient-to-b"
                  aria-hidden="true"
                />
                <span
                  className="from-brand-secondary-dark to-brand-primary ring-brand-secondary-50 flex size-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-base font-bold text-white ring-4 dark:ring-white/10"
                  aria-hidden="true">
                  {initials(promotionStory.name)}
                </span>
                <div>
                  <blockquote className="dark:text-accent text-neutral-dark mb-2 text-base leading-relaxed font-medium md:text-lg">
                    &ldquo;{promotionStory.quote}&rdquo;
                  </blockquote>
                  <figcaption className="text-sm">
                    <span className="dark:text-accent text-neutral-dark font-bold">{promotionStory.name}</span>
                    <span className="text-brand-cta mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span className="dark:text-accent/60 text-neutral-dark/60">{promotionStory.journey}</span>
                  </figcaption>
                </div>
              </figure>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

LifeAtActiv8AsiaSection3.displayName = 'LifeAtActiv8AsiaSection3';
export default LifeAtActiv8AsiaSection3;
