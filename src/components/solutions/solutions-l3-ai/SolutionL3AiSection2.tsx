import RevealAnimation from '@/components/animation/RevealAnimation';
import SolutionIcon from '@/components/solutions/SolutionIcon';
import { IL3AiFeatures } from '@/interface/solutions';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { ArrowIcon, CheckTile, isCta, SectionGlows, SectionHeading } from './SolutionL3AiShared';

interface Props {
  features: IL3AiFeatures;
}

/* What the AI does: feature cards (+ optional "included in every team" checklist) */
const SolutionL3AiSection2 = ({ features }: Props) => {
  const twoCol = features.columns === 2;

  return (
    <section
      className="dark:bg-background-6 relative scroll-mt-28 overflow-hidden bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="ai-features-heading">
      <SectionGlows />

      <div className="main-container relative z-10">
        <SectionHeading data={features} id="ai-features-heading" />

        <ul className={cn('grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6', !twoCol && 'lg:grid-cols-3')}>
          {features.items.map((item, index) => {
            const cta = isCta(index);
            return (
              <RevealAnimation key={item.title} delay={0.2 + Math.min(index, 5) * 0.06} className="h-full">
                <li
                  className={cn(
                    'group dark:bg-background-5 border-brand-secondary-200 relative flex h-full flex-col overflow-hidden rounded-[22px] border bg-white p-6 transition-all duration-300 hover:-translate-y-1 md:p-7 dark:border-white/10',
                    cta
                      ? 'hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
                      : 'hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
                  )}>
                  {/* top accent bar */}
                  <span
                    className={cn(
                      'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
                      cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                    )}
                    aria-hidden="true"
                  />

                  <span
                    className={cn(
                      'mb-5 flex size-11 items-center justify-center rounded-xl transition-colors duration-300 group-hover:text-white',
                      cta
                        ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
                        : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
                    )}>
                    <SolutionIcon name={item.icon} />
                  </span>

                  {item.tag &&
                    (item.tagHref ? (
                      <Link
                        href={item.tagHref}
                        className="bg-brand-secondary-50 border-brand-secondary-200 text-neutral-dark/70 hover:border-brand-secondary-dark/40 hover:text-brand-secondary-dark mb-3 w-fit rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-300 dark:border-white/10 dark:bg-white/5 dark:text-white/70">
                        {item.tag}
                      </Link>
                    ) : (
                      <span className="bg-brand-secondary-50 border-brand-secondary-200 text-neutral-dark/70 mb-3 w-fit rounded-full border px-3 py-1 text-xs font-medium dark:border-white/10 dark:bg-white/5 dark:text-white/70">
                        {item.tag}
                      </span>
                    ))}

                  <p
                    className={cn(
                      'mb-2 text-[11px] font-bold tracking-[0.12em] uppercase',
                      cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                    )}>
                    {item.eyebrow}
                  </p>
                  <h3 className="dark:text-accent text-neutral-dark mb-2 text-lg font-bold tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="dark:text-accent/60 text-neutral-dark/60 mb-6 text-sm leading-relaxed">
                    {item.description}
                  </p>

                  {item.outcome && (
                    <p
                      className={cn(
                        'mt-auto flex items-center gap-2 text-sm font-semibold',
                        cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                      )}>
                      <ArrowIcon className="size-4 shrink-0" />
                      {item.outcome}
                    </p>
                  )}
                </li>
              </RevealAnimation>
            );
          })}
        </ul>

        {features.included && features.included.items.length > 0 && (
          <RevealAnimation delay={0.3}>
            <div className="dark:bg-background-5 border-brand-secondary-200 mt-5 rounded-[22px] border bg-white p-6 md:p-7 lg:mt-6 dark:border-white/10">
              <h3 className="dark:text-accent text-neutral-dark mb-5 text-lg font-bold tracking-[-0.01em]">
                {features.included.heading}
              </h3>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.included.items.map((item) => (
                  <li
                    key={item}
                    className="dark:text-accent/85 text-neutral-dark/85 flex items-start gap-3 text-[15px] leading-snug">
                    <CheckTile />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </RevealAnimation>
        )}
      </div>
    </section>
  );
};

export default SolutionL3AiSection2;
