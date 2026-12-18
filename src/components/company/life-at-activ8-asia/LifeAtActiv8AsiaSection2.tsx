import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import { ReactNode } from 'react';

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

interface CultureCard {
  title: string;
  front: string;
  back: string;
  icon: (className: string) => ReactNode;
}

const cards: CultureCard[] = [
  {
    title: 'Create',
    front: 'Ideas welcome',
    back: 'Your creativity is encouraged, whatever your role.',
    icon: (className) => (
      <svg {...iconProps} className={className}>
        <path d="M9 18h6M10 21h4" />
        <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z" />
      </svg>
    ),
  },
  {
    title: 'Collaborate',
    front: 'Better together',
    back: 'Diverse skills come together to solve real client problems.',
    icon: (className) => (
      <svg {...iconProps} className={className}>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1" />
        <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5a6.5 6.5 0 0 1 3 5.5" />
      </svg>
    ),
  },
  {
    title: 'Grow',
    front: 'Always learning',
    back: 'Ongoing training keeps you ahead of industry trends and new tech.',
    icon: (className) => (
      <svg {...iconProps} className={className}>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
  {
    title: 'Celebrate',
    front: 'Every win counts',
    back: 'From festivals to milestones, we make time to celebrate.',
    icon: (className) => (
      <svg {...iconProps} className={className}>
        <path d="M4 20l4.5-12L16 15.5 4 20z" />
        <path d="M13 4v2M18 6l-1.5 1.5M20 11h-2M15 9l3-3" />
      </svg>
    ),
  },
];

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const LifeAtActiv8AsiaSection2 = () => {
  return (
    <section
      className="bg-ns-linen dark:bg-background-6 relative overflow-hidden py-16 md:py-20 lg:py-24"
      aria-labelledby="culture-heading">
      {/* soft decorative glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute -top-32 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto mb-12 max-w-[820px] text-center md:mb-16">
          <RevealAnimation delay={0.1}>
            <h2
              id="culture-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              What Makes Our BPO{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Work Culture
              </span>{' '}
              Different
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.15}>
            <span
              className="from-brand-secondary-dark to-brand-cta mx-auto block h-1 w-16 rounded-full bg-gradient-to-r"
              aria-hidden="true"
            />
          </RevealAnimation>
        </div>

        {/* flip cards */}
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {cards.map((card, index) => {
            const cta = isCta(index);
            return (
              <li key={card.title}>
                <RevealAnimation delay={0.2 + index * 0.08}>
                  <div
                    tabIndex={0}
                    className="group h-[300px] [perspective:1200px] focus:outline-none"
                    aria-label={`${card.title}: ${card.front}. ${card.back}`}>
                    <div className="relative size-full transition-transform duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)]">
                      {/* ---------- FRONT ---------- */}
                      <div
                        className={cn(
                          'dark:bg-background-5 absolute inset-0 flex flex-col overflow-hidden rounded-3xl border bg-white p-7 [backface-visibility:hidden] dark:border-white/10',
                          cta
                            ? 'border-brand-cta/15 shadow-[0_12px_40px_rgba(252,71,71,0.07)]'
                            : 'border-brand-secondary-200 shadow-[0_12px_40px_rgba(127,68,159,0.08)]',
                        )}>
                        {/* top accent bar */}
                        <span
                          className={cn(
                            'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
                            cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                          )}
                          aria-hidden="true"
                        />
                        {/* watermark icon */}
                        <span
                          className={cn(
                            'pointer-events-none absolute -right-6 -bottom-6',
                            cta ? 'text-brand-cta/[0.07]' : 'text-brand-secondary-dark/[0.07]',
                          )}
                          aria-hidden="true">
                          {card.icon('size-32')}
                        </span>

                        <div className="relative z-10 flex h-full flex-col">
                          <div className="mb-8 flex items-start justify-between">
                            <span
                              className={cn(
                                'flex size-14 items-center justify-center rounded-2xl',
                                cta
                                  ? 'bg-brand-cta/10 text-brand-cta'
                                  : 'bg-brand-secondary-100 text-brand-secondary-dark',
                              )}>
                              {card.icon('size-7')}
                            </span>
                            <span className="text-neutral-dark/10 dark:text-accent/15 text-4xl leading-none font-bold">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                          </div>

                          <h3 className="dark:text-accent text-neutral-dark mb-2 text-2xl font-bold">{card.title}</h3>
                          <p
                            className={cn(
                              'text-lg font-semibold',
                              cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                            )}>
                            {card.front}
                          </p>

                          <span className="dark:text-accent/40 text-neutral-dark/40 mt-auto inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase">
                            <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden="true">
                              <path
                                d="M2.5 8a5.5 5.5 0 0 1 9.4-3.9M13.5 8a5.5 5.5 0 0 1-9.4 3.9M12 1.5v3h-3M4 14.5v-3h3"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            Hover to flip
                          </span>
                        </div>
                      </div>

                      {/* ---------- BACK ---------- */}
                      <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary absolute inset-0 flex [transform:rotateY(180deg)] flex-col justify-center overflow-hidden rounded-3xl bg-gradient-to-br p-7 [backface-visibility:hidden]">
                        <span
                          className="pointer-events-none absolute inset-0 opacity-[0.06]"
                          style={{
                            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                            backgroundSize: '22px 22px',
                          }}
                          aria-hidden="true"
                        />
                        <span
                          className={cn(
                            'pointer-events-none absolute -right-16 -bottom-16 size-48 rounded-full blur-3xl',
                            cta ? 'bg-brand-cta/30' : 'bg-brand-secondary/35',
                          )}
                          aria-hidden="true"
                        />

                        <div className="relative z-10">
                          <span
                            className={cn(
                              'mb-5 flex size-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15',
                              cta ? 'text-brand-cta' : 'text-brand-secondary-light',
                            )}>
                            {card.icon('size-6')}
                          </span>
                          <p className="mb-3 text-xs font-bold tracking-[0.14em] text-white/60 uppercase">
                            {card.title}
                          </p>
                          <p className="text-xl leading-snug font-semibold text-white">{card.back}</p>
                          <span className="bg-brand-cta mt-5 block h-[3px] w-10 rounded-full" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </div>
                </RevealAnimation>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

LifeAtActiv8AsiaSection2.displayName = 'LifeAtActiv8AsiaSection2';
export default LifeAtActiv8AsiaSection2;
