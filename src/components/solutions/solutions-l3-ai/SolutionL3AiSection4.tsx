import RevealAnimation from '@/components/animation/RevealAnimation';
import { IL3AiSteps } from '@/interface/solutions';
import { cn } from '@/utils/cn';
import { ArrowIcon, CheckIcon, isCta, SectionHeading } from './SolutionL3AiShared';

interface Props {
  steps: IL3AiSteps;
}

/* How we add AI: numbered steps with connectors */
const SolutionL3AiSection4 = ({ steps }: Props) => {
  return (
    <section
      className="dark:bg-background-6 bg-neutral-light py-16 md:py-20 lg:py-24"
      aria-labelledby="ai-steps-heading">
      <div className="main-container">
        <SectionHeading data={steps} id="ai-steps-heading" />

        <ol className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {steps.items.map((step, index) => {
            const cta = isCta(index);
            const isLast = index === steps.items.length - 1;
            return (
              <RevealAnimation key={step.title} delay={0.2 + index * 0.08} className="h-full">
                <li className="relative h-full">
                  <article
                    className={cn(
                      'group dark:bg-background-5 relative flex h-full flex-col overflow-hidden rounded-4xl border border-transparent bg-white p-7 transition-all duration-300 hover:-translate-y-1 lg:p-8 dark:border-white/10',
                      cta
                        ? 'hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
                        : 'hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
                    )}>
                    {/* top accent bar */}
                    <span
                      className={cn(
                        'absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100',
                        cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                      )}
                      aria-hidden="true"
                    />

                    <div className="mb-6 flex items-start justify-between">
                      <span
                        className={cn(
                          'flex size-12 items-center justify-center rounded-full text-lg font-bold transition-colors duration-300 group-hover:text-white',
                          cta
                            ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
                            : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
                        )}>
                        {index + 1}
                      </span>
                      <span
                        className={cn(
                          'dark:text-accent/15 text-4xl leading-none font-bold transition-colors duration-300',
                          cta
                            ? 'text-neutral-dark/15 group-hover:text-brand-cta/30'
                            : 'text-neutral-dark/15 group-hover:text-brand-secondary/40',
                        )}
                        aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="dark:text-accent text-neutral-dark mb-3 text-xl leading-[130%] font-semibold">
                      {step.title}
                    </h3>
                    <p className="dark:text-accent/70 text-neutral-dark/70 mb-6">{step.description}</p>

                    {step.note && (
                      <p
                        className={cn(
                          'mt-auto flex items-center gap-2 text-sm font-semibold',
                          cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                        )}>
                        <CheckIcon className="size-3.5 shrink-0" />
                        {step.note}
                      </p>
                    )}
                  </article>

                  {/* connector to next step (desktop) */}
                  {!isLast && (
                    <span
                      className="dark:bg-background-5 border-brand-secondary-200 text-brand-secondary-dark absolute top-1/2 -right-[26px] z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full border bg-white shadow-[0_6px_20px_rgba(127,68,159,0.10)] md:flex lg:-right-[28px] dark:border-white/10"
                      aria-hidden="true">
                      <ArrowIcon className="size-3.5" />
                    </span>
                  )}
                </li>
              </RevealAnimation>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default SolutionL3AiSection4;
