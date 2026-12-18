import RevealAnimation from '@/components/animation/RevealAnimation';
import { IL3AiSplit } from '@/interface/solutions';
import { cn } from '@/utils/cn';
import { isCta, SectionHeading } from './SolutionL3AiShared';

interface Props {
  split: IL3AiSplit;
}

/* AI vs people: who handles what, plus a safeguards note */
const SolutionL3AiSection3 = ({ split }: Props) => {
  return (
    <section
      className="dark:bg-background-6 bg-neutral-light py-16 md:py-20 lg:py-24"
      aria-labelledby="ai-split-heading">
      <div className="main-container">
        <SectionHeading data={split} id="ai-split-heading" />

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {split.cards.map((card, index) => {
            const cta = isCta(index);
            return (
              <RevealAnimation key={card.title} delay={0.2 + index * 0.08} className="h-full">
                <li
                  className={cn(
                    'group dark:bg-background-5 relative flex h-full flex-col overflow-hidden rounded-4xl border border-transparent bg-white p-7 transition-all duration-300 hover:-translate-y-1 lg:p-8 dark:border-white/10',
                    cta
                      ? 'hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
                      : 'hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
                  )}>
                  <span
                    className={cn(
                      'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
                      cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                    )}
                    aria-hidden="true"
                  />

                  <div className="mb-6 flex items-center gap-3">
                    <span
                      className={cn(
                        'flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white',
                        cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                      )}
                      aria-hidden="true">
                      {card.initials}
                    </span>
                    <h3 className="dark:text-accent text-neutral-dark text-xl leading-[130%] font-semibold">
                      {card.title}
                    </h3>
                  </div>

                  <ul className="space-y-3.5">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="dark:text-accent/80 text-neutral-dark/80 flex items-start gap-3 text-[15px] leading-snug">
                        <span
                          className={cn(
                            'mt-[7px] size-2 shrink-0 rounded-full',
                            cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                          )}
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              </RevealAnimation>
            );
          })}
        </ul>

        {split.note && (
          <RevealAnimation delay={0.3}>
            <p className="dark:text-accent/60 text-neutral-dark/60 mx-auto mt-8 flex max-w-[760px] items-start justify-center gap-2 text-center text-sm">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-brand-secondary-dark mt-px size-4 shrink-0"
                aria-hidden="true">
                <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6L12 3z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              {split.note}
            </p>
          </RevealAnimation>
        )}
      </div>
    </section>
  );
};

export default SolutionL3AiSection3;
