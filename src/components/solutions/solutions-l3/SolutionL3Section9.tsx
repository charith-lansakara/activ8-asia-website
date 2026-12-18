import SolutionIcon from '@/components/solutions/SolutionIcon';
import { IL3RelatedItem } from '@/interface/solutions';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import RevealAnimation from '../../animation/RevealAnimation';

interface Props {
  heading: string;
  parentSlug: string;
  items: IL3RelatedItem[];
}

/* alternate purple / CTA accents, matching the rest of the site */
const isCta = (index: number) => index % 2 === 1;

const SolutionL3Section9 = ({ heading, parentSlug, items }: Props) => {
  if (!items.length) return null;

  return (
    <section
      className="dark:bg-background-6 bg-neutral-light py-14 md:py-20 lg:py-24"
      aria-labelledby="related-solutions-heading">
      <div className="main-container">
        <div className="bg-brand-secondary-100 dark:bg-brand-primary-900 relative overflow-hidden rounded-[32px] p-6 sm:p-8 md:p-12 lg:p-14">
          {/* soft glows */}
          <span
            className="bg-brand-secondary/20 pointer-events-none absolute -top-24 -right-24 size-80 rounded-full blur-3xl"
            aria-hidden="true"
          />
          <span
            className="bg-brand-cta/10 pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full blur-3xl"
            aria-hidden="true"
          />

          <RevealAnimation delay={0.1}>
            <h2
              id="related-solutions-heading"
              className="dark:text-accent text-neutral-dark relative mb-8 text-center text-[30px] leading-[1.05] lg:text-left font-extrabold tracking-[-0.03em] md:mb-10 md:text-[40px] xl:text-[46px]">
              {heading}
            </h2>
          </RevealAnimation>

          <div className="relative grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {items.map((s, index) => (
              <RevealAnimation key={s.slug} delay={0.2 + index * 0.08} className="h-full">
                <article
                  className={cn(
                    'group dark:bg-background-5 relative flex h-full flex-col overflow-hidden rounded-[22px] border border-transparent bg-white p-6 transition-all duration-300 hover:-translate-y-1 md:p-7',
                    isCta(index)
                      ? 'hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
                      : 'hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
                  )}>
                  {/* top accent bar */}
                  <span
                    className={cn(
                      'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
                      isCta(index) ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                    )}
                    aria-hidden="true"
                  />

                  <span
                    className={cn(
                      'mb-5 flex size-11 items-center justify-center rounded-xl transition-colors duration-300 group-hover:text-white',
                      isCta(index)
                        ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
                        : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
                    )}>
                    <SolutionIcon name={s.icon} />
                  </span>
                  <h3 className="dark:text-accent text-neutral-dark mb-2 text-lg font-bold tracking-[-0.01em]">
                    {s.title}
                  </h3>
                  <p className="dark:text-accent/60 text-neutral-dark/60 mb-6 text-sm leading-relaxed">
                    {s.description}
                  </p>
                  <Link
                    href={`/solutions/${parentSlug}/${s.slug}`}
                    className={cn(
                      'mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3',
                      isCta(index) ? 'text-brand-cta' : 'text-brand-secondary-dark',
                    )}>
                    {s.ctaLabel ?? 'Learn more'} <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionL3Section9;
