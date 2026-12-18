import RevealAnimation from '@/components/animation/RevealAnimation';
import { ArrowIcon, Eyebrow, headingClass, HeadingText, isCta } from '@/components/industries/IndustryShared';
import { IIndustryHubCard, IIndustryL1Groups } from '@/interface/industries';
import { cn } from '@/utils/cn';
import Link from 'next/link';

interface Props {
  groups: IIndustryL1Groups;
  cards: IIndustryHubCard[];
}

/* Section 2: Industry groups (one card per hub file, sub-industry links from its sectors) */
const IndustryL1Section2 = ({ groups, cards }: Props) => {
  if (!cards.length) return null;

  return (
    <section
      id="industry-groups"
      className="dark:bg-background-6 scroll-mt-28 bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="industry-groups-heading">
      <div className="main-container">
        {/* heading */}
        <div className="mx-auto mb-10 max-w-[720px] text-center md:mb-12 lg:mx-0 lg:text-left">
          {groups.badge && (
            <RevealAnimation delay={0.05}>
              <div>
                <Eyebrow>{groups.badge}</Eyebrow>
              </div>
            </RevealAnimation>
          )}
          <RevealAnimation delay={0.1}>
            <h2 id="industry-groups-heading" className={cn('dark:text-accent text-neutral-dark mb-5', headingClass)}>
              <HeadingText text={groups.heading} highlight={groups.highlight} />
            </h2>
          </RevealAnimation>
          {groups.description && (
            <RevealAnimation delay={0.15}>
              <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
                {groups.description}
              </p>
            </RevealAnimation>
          )}
        </div>

        {/* cards */}
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {cards.map((card, index) => {
            const cta = isCta(index);
            return (
              <li key={card.slug} id={`industry-group-${card.slug}`} className="scroll-mt-32">
                <RevealAnimation delay={0.2 + index * 0.08} className="h-full">
                  <article
                    className={cn(
                      'dark:bg-background-5 relative flex h-full flex-col overflow-hidden rounded-[28px] border bg-white p-7 transition-all duration-300 hover:-translate-y-1 md:p-8 dark:border-white/10',
                      cta
                        ? 'border-brand-cta/15 hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
                        : 'border-brand-secondary-200 hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
                    )}>
                    {/* tag + count */}
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          'text-xs font-bold tracking-[0.14em] uppercase',
                          cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                        )}>
                        {card.tag}
                      </span>
                      <span className="bg-brand-secondary-50 text-neutral-dark/60 dark:text-accent/60 rounded-full px-3 py-1 text-xs font-semibold dark:bg-white/5">
                        {card.links.length} industries
                      </span>
                    </div>

                    <h3 className="dark:text-accent text-neutral-dark mb-2 text-2xl font-bold tracking-[-0.01em]">
                      {card.title}
                    </h3>
                    {card.descriptor && (
                      <p className="dark:text-accent/80 text-neutral-dark/80 mb-3 text-sm font-semibold">
                        {card.descriptor}
                      </p>
                    )}
                    <p className="dark:text-accent/70 text-neutral-dark/70 mb-6 text-[15px] leading-relaxed">
                      {card.description}
                    </p>

                    {/* sub-industry links */}
                    <ul className="mb-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2" aria-label={`${card.title} industries`}>
                      {card.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="group/item border-brand-secondary-200 hover:border-brand-secondary-dark hover:bg-brand-secondary-50 text-neutral-dark dark:text-accent/80 flex h-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-300 dark:border-white/10">
                            <span>{link.title}</span>
                            <ArrowIcon className="text-brand-secondary-dark size-3.5 shrink-0 opacity-40 transition-opacity duration-300 group-hover/item:opacity-100" />
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={card.href}
                      style={{ borderColor: 'var(--color-brand-primary)' }}
                      className="text-brand-primary border hover:bg-brand-primary dark:text-accent mt-auto inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:text-white">
                      {card.ctaLabel}
                      <ArrowIcon />
                    </Link>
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

export default IndustryL1Section2;
