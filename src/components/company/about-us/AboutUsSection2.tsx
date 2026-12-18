import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';

interface Milestone {
  title: string;
  year?: string; // ⚠ add the year for each milestone once confirmed by the client
}

const milestones: Milestone[] = [
  { title: 'Founded', year: '2021' },
  { title: 'First International Client' },
  { title: 'London Office' },
  { title: 'Melbourne Office' },
  { title: 'Kurunegala Office' },
  { title: 'Great Place to Work Certification' },
];

/* alternate purple / CTA accents for rhythm */
const isCta = (index: number) => index % 2 === 1;

const Node = ({ index }: { index: number }) => (
  <span className="relative z-10 flex size-12 shrink-0 items-center justify-center">
    <span
      className={cn(
        'absolute inset-0 rounded-full opacity-20',
        isCta(index) ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
      )}
      aria-hidden="true"
    />
    <span
      className={cn(
        'relative flex size-9 items-center justify-center rounded-full text-xs font-bold text-white shadow-[0_8px_20px_rgba(57,24,74,0.25)]',
        isCta(index) ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
      )}>
      {String(index + 1).padStart(2, '0')}
    </span>
  </span>
);

const Card = ({ milestone, index, className }: { milestone: Milestone; index: number; className?: string }) => (
  <div
    className={cn(
      'group dark:bg-background-5 hover:border-brand-cta/40 border-neutral-dark/6 relative flex w-full flex-col justify-center overflow-hidden rounded-2xl border bg-white p-5 shadow-[0_10px_30px_rgba(51,51,51,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(252,71,71,0.12)] dark:border-white/10',
      className,
    )}>
    {/* accent bar */}
    <span
      className={cn(
        'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
        isCta(index) ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
      )}
      aria-hidden="true"
    />
    {milestone.year && <p className="text-brand-cta mb-1 text-sm font-extrabold tracking-wide">{milestone.year}</p>}
    <h3 className="dark:text-accent text-neutral-dark text-base leading-snug font-bold">{milestone.title}</h3>
  </div>
);

const Stem = () => (
  <span className="from-brand-secondary/40 to-brand-cta/40 h-6 w-px bg-gradient-to-b" aria-hidden="true" />
);

const AboutUsSection2 = () => {
  return (
    <section
      className="bg-ns-linen dark:bg-background-6 relative overflow-hidden py-16 md:py-20 lg:py-24"
      aria-labelledby="our-story-heading">
      {/* soft decorative glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute -top-32 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative">
        {/* heading */}
        <div className="mx-auto max-w-[820px] text-center">
          <RevealAnimation delay={0.1}>
            <h2
              id="our-story-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              From Startup to{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Trusted Outsourcing Partner
              </span>
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
              Every journey starts with a first step. Ours began as a small startup with a clear goal: help businesses
              do more by handling the work that slows them down. By learning fast, investing in modern technology and
              building a team that cares, we grew into a trusted name in Sri Lanka&apos;s BPO industry.
            </p>
          </RevealAnimation>
        </div>

        {/* ---------- DESKTOP: alternating horizontal timeline ---------- */}
        <ol className="relative mt-16 hidden grid-cols-6 gap-4 lg:grid" aria-label="Activ8 Asia milestones">
          {/* main line, aligned to node centres (170px slot + 24px half node) */}
          <span
            className="from-brand-secondary-dark via-brand-secondary to-brand-cta pointer-events-none absolute top-[192px] right-[8%] left-[8%] h-1 rounded-full bg-gradient-to-r"
            aria-hidden="true"
          />

          {milestones.map((m, index) => {
            const isTop = index % 2 === 0;
            return (
              <li key={m.title} className="flex flex-col items-center">
                {/* top slot */}
                <div className="flex h-[170px] w-full flex-col items-center justify-end">
                  {isTop && (
                    <RevealAnimation delay={0.3 + index * 0.1}>
                      <div className="flex w-full flex-col items-center">
                        <Card milestone={m} index={index} className="h-[96px]" />
                        <Stem />
                      </div>
                    </RevealAnimation>
                  )}
                </div>

                <RevealAnimation delay={0.25 + index * 0.1}>
                  <div>
                    <Node index={index} />
                  </div>
                </RevealAnimation>

                {/* bottom slot */}
                <div className="flex h-[170px] w-full flex-col items-center justify-start">
                  {!isTop && (
                    <RevealAnimation delay={0.3 + index * 0.1}>
                      <div className="flex w-full flex-col items-center">
                        <Stem />
                        <Card milestone={m} index={index} className="h-[96px]" />
                      </div>
                    </RevealAnimation>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {/* ---------- MOBILE / TABLET: vertical timeline ---------- */}
        <ol className="relative mx-auto mt-12 max-w-[560px] space-y-5 lg:hidden" aria-label="Activ8 Asia milestones">
          <span
            className="from-brand-secondary-dark via-brand-secondary to-brand-cta pointer-events-none absolute top-6 bottom-6 left-[22px] w-1 rounded-full bg-gradient-to-b"
            aria-hidden="true"
          />
          {milestones.map((m, index) => (
            <li key={m.title}>
              <RevealAnimation delay={0.2 + index * 0.08}>
                <div className="flex items-center gap-4">
                  <Node index={index} />
                  <Card milestone={m} index={index} />
                </div>
              </RevealAnimation>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

AboutUsSection2.displayName = 'AboutUsSection2';
export default AboutUsSection2;
