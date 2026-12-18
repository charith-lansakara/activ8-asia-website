import RevealAnimation from '@/components/animation/RevealAnimation';
import IndustryIcon from '@/components/industries/IndustryIcon';
import { ArrowIcon, headingClass, HeadingText, isCta } from '@/components/industries/IndustryShared';
import { IIndustrySectorCard, IIndustrySectors } from '@/interface/industries';
import { cn } from '@/utils/cn';
import Link from 'next/link';

interface Props {
  sectors: IIndustrySectors;
  items: IIndustrySectorCard[];
}

/* Section 2: Industries we support (sub-industry cards) */
const IndustryL2Section2 = ({ sectors, items }: Props) => {
  if (!items.length) return null;

  return (
    <section
      id="industries-we-support"
      className="dark:bg-background-6 relative scroll-mt-28 overflow-hidden bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="industries-we-support-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-20 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-20 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto mb-12 max-w-[820px] text-center md:mb-16">
          <RevealAnimation delay={0.1}>
            <h2
              id="industries-we-support-heading"
              className={cn('dark:text-accent text-neutral-dark mb-6', headingClass)}>
              <HeadingText text={sectors.heading} highlight={sectors.highlight} />
            </h2>
          </RevealAnimation>
          {sectors.description && (
            <RevealAnimation delay={0.15}>
              <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
                {sectors.description}
              </p>
            </RevealAnimation>
          )}
        </div>

        {/* cards */}
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {items.map((item, index) => {
            const cta = isCta(index);
            return (
              <li key={item.slug} id={`industry-${item.slug}`} className="scroll-mt-32">
                <RevealAnimation delay={0.2 + index * 0.08} className="h-full">
                  <article
                    className={cn(
                      'group dark:bg-background-5 relative flex h-full flex-col overflow-hidden rounded-[28px] border bg-white p-7 transition-all duration-300 hover:-translate-y-1 md:p-8 dark:border-white/10',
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
                        'pointer-events-none absolute -right-8 -bottom-8 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6',
                        cta ? 'text-brand-cta/[0.06]' : 'text-brand-secondary-dark/[0.06]',
                      )}
                      aria-hidden="true">
                      <IndustryIcon name={item.icon} className="size-40" />
                    </span>

                    <div className="relative z-10 flex h-full flex-col">
                      <div className="mb-6 flex items-start justify-between gap-4">
                        <span
                          className={cn(
                            'flex size-14 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300 group-hover:text-white',
                            cta
                              ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
                              : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
                          )}>
                          <IndustryIcon name={item.icon} className="size-7" />
                        </span>
                        <span className="text-neutral-dark/10 dark:text-accent/15 text-4xl leading-none font-bold">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="dark:text-accent text-neutral-dark mb-1 text-2xl font-bold tracking-[-0.01em]">
                        {item.title}
                      </h3>
                      <p
                        className={cn(
                          'mb-4 text-sm font-semibold',
                          cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                        )}>
                        {item.descriptor}
                      </p>
                      <p className="dark:text-accent/70 text-neutral-dark/70 mb-6 leading-relaxed">{item.description}</p>

                      {/* service chips */}
                      <ul className="mb-8 flex flex-wrap gap-2" aria-label={`${item.title} services`}>
                        {item.chips.map((chip) => (
                          <li
                            key={chip}
                            className="bg-brand-secondary-50 text-neutral-dark/80 dark:text-accent/70 rounded-full px-3 py-1.5 text-xs font-medium dark:bg-white/5">
                            {chip}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={item.href}
                        className={cn(
                          'mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3',
                          cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                        )}>
                        {item.hasPage ? item.ctaLabel : `Talk to us about ${item.title}`}
                        <ArrowIcon />
                      </Link>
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

export default IndustryL2Section2;
