import RevealAnimation from '@/components/animation/RevealAnimation';
import { headingClass, HeadingText, isCta, PillButton } from '@/components/industries/IndustryShared';
import { IIndustryProcess } from '@/interface/industries';
import { cn } from '@/utils/cn';

interface Props {
  process: IIndustryProcess;
}

const pad = (n: number) => String(n).padStart(2, '0');

const StepNode = ({ index }: { index: number }) => (
  <span className="relative z-10 flex size-14 shrink-0 items-center justify-center">
    <span
      className={cn(
        'absolute inset-0 rounded-full opacity-20',
        isCta(index) ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
      )}
      aria-hidden="true"
    />
    <span
      className={cn(
        'relative flex size-10 items-center justify-center rounded-full text-sm font-bold text-white shadow-[0_8px_20px_rgba(57,24,74,0.25)]',
        isCta(index) ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
      )}>
      {pad(index + 1)}
    </span>
  </span>
);

const stepCardClass = (index: number) =>
  cn(
    'dark:bg-background-5 relative h-full overflow-hidden rounded-3xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 dark:border-white/10',
    isCta(index)
      ? 'border-brand-cta/15 hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
      : 'border-brand-secondary-200 hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
  );

const AccentBar = ({ index }: { index: number }) => (
  <span
    className={cn(
      'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
      isCta(index) ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
    )}
    aria-hidden="true"
  />
);

/* Section 5: How it works */
const IndustryL2Section5 = ({ process }: Props) => {
  const count = process.steps.length;

  return (
    <section
      className="bg-neutral-light dark:bg-background-6 relative overflow-hidden py-16 md:py-20 lg:py-24"
      aria-labelledby="industry-process-heading">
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
              id="industry-process-heading"
              className={cn('dark:text-accent text-neutral-dark mb-6', headingClass)}>
              <HeadingText text={process.heading} highlight={process.highlight} />
            </h2>
          </RevealAnimation>
          {process.description && (
            <RevealAnimation delay={0.15}>
              <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
                {process.description}
              </p>
            </RevealAnimation>
          )}
        </div>

        {/* ---------- DESKTOP: horizontal process ---------- */}
        <ol
          className="relative hidden gap-5 lg:grid"
          style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
          aria-label="How it works">
          <span
            className="from-brand-secondary-dark via-brand-secondary to-brand-cta pointer-events-none absolute top-[27px] h-1 rounded-full bg-gradient-to-r"
            style={{ left: `${50 / count}%`, right: `${50 / count}%` }}
            aria-hidden="true"
          />
          {process.steps.map((step, index) => (
            <li key={step.title} className="min-w-0">
              <RevealAnimation delay={0.2 + index * 0.08}>
                <div className="flex h-full flex-col items-center">
                  <StepNode index={index} />
                  <span className="from-brand-secondary/40 to-brand-cta/40 h-6 w-px bg-gradient-to-b" aria-hidden="true" />
                  <div className={cn(stepCardClass(index), 'w-full flex-1')}>
                    <AccentBar index={index} />
                    <h3 className="dark:text-accent text-neutral-dark mb-2 text-lg leading-snug font-bold">
                      {step.title}
                    </h3>
                    <p className="dark:text-accent/70 text-neutral-dark/70 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </RevealAnimation>
            </li>
          ))}
        </ol>

        {/* ---------- MOBILE / TABLET: vertical process ---------- */}
        <ol className="relative mx-auto max-w-[620px] space-y-5 lg:hidden" aria-label="How it works">
          <span
            className="from-brand-secondary-dark via-brand-secondary to-brand-cta pointer-events-none absolute top-7 bottom-7 left-[26px] w-1 rounded-full bg-gradient-to-b"
            aria-hidden="true"
          />
          {process.steps.map((step, index) => (
            <li key={step.title}>
              <RevealAnimation delay={0.2 + index * 0.06}>
                <div className="flex items-start gap-4">
                  <StepNode index={index} />
                  <div className={cn(stepCardClass(index), 'flex-1')}>
                    <AccentBar index={index} />
                    <h3 className="dark:text-accent text-neutral-dark mb-2 text-lg leading-snug font-bold">
                      {step.title}
                    </h3>
                    <p className="dark:text-accent/70 text-neutral-dark/70 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </RevealAnimation>
            </li>
          ))}
        </ol>

        {process.cta && (
          <RevealAnimation delay={0.3}>
            <div className="mt-12 flex justify-center md:mt-14">
              <PillButton cta={process.cta} />
            </div>
          </RevealAnimation>
        )}
      </div>
    </section>
  );
};

export default IndustryL2Section5;
