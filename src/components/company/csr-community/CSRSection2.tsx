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

interface Pillar {
  id: string;
  title: string;
  copy: string;
  icon: (className: string) => ReactNode;
}

const pillars: Pillar[] = [
  {
    id: 'environmental-stewardship',
    title: 'Environmental Stewardship',
    copy: 'Reducing our footprint and giving back to nature through projects like Go Plant a Tree.',
    icon: (className) => (
      <svg {...iconProps} className={className}>
        <path d="M5 19c0-8 5-13 14-14-.5 9-5.5 14-13 14z" />
        <path d="M5 19c3-4 6-6.5 9.5-8.5" />
      </svg>
    ),
  },
  {
    id: 'ethical-business-practices',
    title: 'Ethical Business Practices',
    copy: 'Honest, transparent operations with every client, partner and team member.',
    icon: (className) => (
      <svg {...iconProps} className={className}>
        <path d="M12 4v16M7 20h10" />
        <path d="M5 7h14" />
        <path d="M5 7l-2.5 6a2.5 2.5 0 0 0 5 0z" />
        <path d="M19 7l-2.5 6a2.5 2.5 0 0 0 5 0z" />
      </svg>
    ),
  },
  {
    id: 'employee-empowerment',
    title: 'Employee Empowerment',
    copy: "Supporting our people's wellbeing, growth and voice.",
    icon: (className) => (
      <svg {...iconProps} className={className}>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1" />
        <path d="M18 16.5s-2.5-1.5-2.5-3.2a1.3 1.3 0 0 1 2.5-.6 1.3 1.3 0 0 1 2.5.6c0 1.7-2.5 3.2-2.5 3.2z" />
      </svg>
    ),
  },
  {
    id: 'technology-for-good',
    title: 'Technology for Good',
    copy: "Using innovation to solve real community problems, and balancing AI's impact on the planet.",
    icon: (className) => (
      <svg {...iconProps} className={className}>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M10 10h4v4h-4z" />
        <path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" />
      </svg>
    ),
  },
];

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const CSRSection2 = () => {
  return (
    <section
      id="csr-pillars"
      className="bg-ns-linen dark:bg-background-6 relative overflow-hidden py-16 md:py-20 lg:py-24"
      aria-labelledby="csr-pillars-heading">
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
              id="csr-pillars-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              Four Pillars of{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Responsible Business
              </span>
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.15}>
            <span
              className="from-brand-secondary-dark to-brand-cta mx-auto block h-1 w-16 rounded-full bg-gradient-to-r"
              aria-hidden="true"
            />
          </RevealAnimation>
        </div>

        {/* pillar cards */}
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {pillars.map((pillar, index) => {
            const cta = isCta(index);
            return (
              <li key={pillar.id}>
                <RevealAnimation delay={0.2 + index * 0.08} className="h-full">
                  <article
                    className={cn(
                      'group dark:bg-background-5 relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white p-7 transition-all duration-300 hover:-translate-y-1 dark:border-white/10',
                      cta
                        ? 'border-brand-cta/15 hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
                        : 'border-brand-secondary-200 hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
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
                        'pointer-events-none absolute -right-6 -bottom-6 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6',
                        cta ? 'text-brand-cta/[0.07]' : 'text-brand-secondary-dark/[0.07]',
                      )}
                      aria-hidden="true">
                      {pillar.icon('size-32')}
                    </span>

                    <div className="relative z-10 flex h-full flex-col">
                      <div className="mb-8 flex items-start justify-between">
                        <span
                          className={cn(
                            'flex size-14 items-center justify-center rounded-2xl transition-colors duration-300 group-hover:text-white',
                            cta
                              ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
                              : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
                          )}>
                          {pillar.icon('size-7')}
                        </span>
                        <span
                          className={cn(
                            'text-4xl leading-none font-bold transition-colors duration-300',
                            cta
                              ? 'text-neutral-dark/10 group-hover:text-brand-cta/30'
                              : 'text-neutral-dark/10 group-hover:text-brand-secondary/40',
                            'dark:text-accent/15',
                          )}>
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="dark:text-accent text-neutral-dark mb-3 text-xl leading-[130%] font-bold">
                        {pillar.title}
                      </h3>
                      <p className="dark:text-accent/70 text-neutral-dark/70 leading-relaxed">{pillar.copy}</p>
                    </div>
                  </article>
                </RevealAnimation>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

CSRSection2.displayName = 'CSRSection2';
export default CSRSection2;
