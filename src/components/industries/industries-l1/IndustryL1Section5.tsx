import RevealAnimation from '@/components/animation/RevealAnimation';
import { ArrowIcon, DotPattern, Eyebrow, headingClass, HeadingText, isCta } from '@/components/industries/IndustryShared';
import { IIndustryHubStoryCard, IIndustryL1Results } from '@/interface/industries';
import { cn } from '@/utils/cn';
import Link from 'next/link';

interface Props {
  results: IIndustryL1Results;
  stories: IIndustryHubStoryCard[];
}

/* Section 5: Results across industries (one story per hub file, the first one featured) */
const IndustryL1Section5 = ({ results, stories }: Props) => {
  if (!stories.length) return null;

  const [featured, ...rest] = stories;
  const linkLabel = results.linkLabel ?? 'Read the story';

  return (
    <section
      className="dark:bg-background-6 bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="industry-results-heading">
      <div className="main-container">
        {/* heading */}
        <div className="mb-10 flex flex-col items-center gap-6 text-center md:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:text-left">
          <div className="max-w-[720px]">
            {results.badge && (
              <RevealAnimation delay={0.05}>
                <div>
                  <Eyebrow>{results.badge}</Eyebrow>
                </div>
              </RevealAnimation>
            )}
            <RevealAnimation delay={0.1}>
              <h2 id="industry-results-heading" className={cn('dark:text-accent text-neutral-dark mb-5', headingClass)}>
                <HeadingText text={results.heading} highlight={results.highlight} />
              </h2>
            </RevealAnimation>
            {results.description && (
              <RevealAnimation delay={0.15}>
                <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
                  {results.description}
                </p>
              </RevealAnimation>
            )}
          </div>
          {results.link && (
            <RevealAnimation delay={0.2}>
              <Link
                href={results.link.href}
                className="text-brand-cta inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3 lg:mb-2">
                {results.link.label}
                <ArrowIcon />
              </Link>
            </RevealAnimation>
          )}
        </div>

        {/* featured story */}
        <RevealAnimation delay={0.2}>
          <article className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-[28px] bg-gradient-to-br p-7 md:p-10">
            <DotPattern />
            <span
              className="bg-brand-cta/25 pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-6">
                <span className="bg-brand-cta mb-5 inline-flex rounded-full px-3 py-1 text-xs font-bold text-white">
                  {featured.tag}
                </span>
                <p className="mb-2 text-sm font-semibold text-white/70">{featured.client}</p>
                <h3 className="text-[28px] leading-[1.1] font-extrabold tracking-[-0.02em] text-white md:text-[40px]">
                  {featured.headline}
                </h3>
              </div>

              <div className="lg:col-span-6">
                <p className="mb-6 text-base leading-relaxed text-white/75">{featured.summary}</p>

                {featured.stats && featured.stats.length > 0 && (
                  <ul className="mb-6 grid grid-cols-3 gap-2 sm:gap-3" aria-label="Results">
                    {featured.stats.map((stat) => (
                      <li key={stat.label} className="rounded-2xl border border-white/15 bg-white/5 p-3">
                        <p className="text-brand-cta text-lg leading-none font-extrabold whitespace-nowrap md:text-[28px]">
                          {stat.value}
                        </p>
                        <p className="mt-2 text-xs leading-snug text-white/70">{stat.label}</p>
                      </li>
                    ))}
                  </ul>
                )}

                {featured.href && (
                  <Link
                    href={featured.href}
                    className="text-brand-cta inline-flex w-fit items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3">
                    {linkLabel}
                    <span className="sr-only">: {featured.headline}</span>
                    <ArrowIcon />
                  </Link>
                )}
              </div>
            </div>
          </article>
        </RevealAnimation>

        {/* other stories */}
        {rest.length > 0 && (
          <ul className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-6 lg:gap-6">
            {rest.map((story, index) => {
              const cta = isCta(index);
              return (
                <li key={story.slug}>
                  <RevealAnimation delay={0.25 + index * 0.08} className="h-full">
                    <article
                      className={cn(
                        'dark:bg-background-5 flex h-full flex-col rounded-[24px] border bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 md:p-7 dark:border-white/10',
                        cta
                          ? 'border-brand-cta/15 hover:shadow-[0_18px_40px_rgba(252,71,71,0.10)]'
                          : 'border-brand-secondary-200 hover:shadow-[0_18px_40px_rgba(127,68,159,0.12)]',
                      )}>
                      <span className="bg-brand-secondary-100 text-brand-secondary-dark mb-4 inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold">
                        {story.tag}
                      </span>
                      <p className="dark:text-accent/60 text-neutral-dark/60 mb-2 text-sm font-semibold">{story.client}</p>
                      <h3 className="dark:text-accent text-neutral-dark mb-3 text-xl leading-snug font-bold">
                        {story.headline}
                      </h3>
                      <p className="dark:text-accent/70 text-neutral-dark/70 mb-5 text-sm leading-relaxed">
                        {story.summary}
                      </p>
                      {story.href && (
                        <Link
                          href={story.href}
                          className="text-brand-cta mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3">
                          {linkLabel}
                          <span className="sr-only">: {story.headline}</span>
                          <ArrowIcon />
                        </Link>
                      )}
                    </article>
                  </RevealAnimation>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};

export default IndustryL1Section5;
