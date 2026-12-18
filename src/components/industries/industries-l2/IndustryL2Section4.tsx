import RevealAnimation from '@/components/animation/RevealAnimation';
import IndustryIcon from '@/components/industries/IndustryIcon';
import { ArrowIcon, DotPattern, headingClass, HeadingText, isCta } from '@/components/industries/IndustryShared';
import { IIndustryStories } from '@/interface/industries';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';

interface Props {
  stories: IIndustryStories;
}

const QuoteMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20 10C11.2 13 6 19.6 6 28v10h14V24h-7c.4-5 3.5-8.8 9-10.8L20 10zm22 0c-8.8 3-14 9.6-14 18v10h14V24h-7c.4-5 3.5-8.8 9-10.8L42 10z" />
  </svg>
);

/* "Jane Perera" -> "JP" */
const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('');

/* small uppercase label used inside the cards */
const CardLabel = ({ children, onDark }: { children: string; onDark?: boolean }) => (
  <p
    className={cn(
      'mb-2 text-[11px] font-bold tracking-[0.14em] uppercase',
      onDark ? 'text-white/50' : 'dark:text-accent/50 text-neutral-dark/45',
    )}>
    {children}
  </p>
);

/* Section 4: Featured stories (case study card + blog card + topic tags) */
const IndustryL2Section4 = ({ stories }: Props) => {
  const { caseStudy, blog, topics = [] } = stories;
  const cardCount = (caseStudy ? 1 : 0) + (blog ? 1 : 0);

  // nothing to show yet
  if (!cardCount && !topics.length) return null;

  return (
    <section
      className="dark:bg-background-6 relative bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="industry-stories-heading">
      {/* soft glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="bg-brand-secondary/15 absolute top-10 -right-32 size-96 rounded-full blur-3xl" />
        <span className="bg-brand-cta/10 absolute -bottom-32 -left-32 size-96 rounded-full blur-3xl" />
      </div>

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto mb-12 max-w-[820px] text-center md:mb-14">
          <RevealAnimation delay={0.1}>
            <h2
              id="industry-stories-heading"
              className={cn('dark:text-accent text-neutral-dark mb-6', headingClass)}>
              <HeadingText text={stories.heading} highlight={stories.highlight} />
            </h2>
          </RevealAnimation>
          {stories.description && (
            <RevealAnimation delay={0.15}>
              <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
                {stories.description}
              </p>
            </RevealAnimation>
          )}
        </div>

        {/* story cards */}
        {cardCount > 0 && (
          <div
            className={cn(
              'mx-auto grid grid-cols-1 gap-5 lg:gap-6',
              cardCount === 2 ? 'max-w-[1160px] lg:grid-cols-[1.15fr_1fr]' : 'max-w-[680px]',
            )}>
            {/* ---------- card 1: case study ---------- */}
            {caseStudy && (
              <RevealAnimation delay={0.2} className="h-full">
                <article className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative flex h-full flex-col overflow-hidden rounded-[28px] bg-gradient-to-br p-7 md:p-9">
                  <DotPattern />
                  <span
                    className="bg-brand-cta/25 pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full blur-3xl"
                    aria-hidden="true"
                  />
                  <QuoteMark className="pointer-events-none absolute top-6 right-6 size-16 text-white/10 md:size-20" />

                  <div className="relative z-10 flex h-full flex-col">
                    <span className="text-brand-cta mb-7 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-[0.12em] uppercase ring-1 ring-white/15">
                      <span className="bg-brand-cta size-1.5 rounded-full" aria-hidden="true" />
                      Case study
                    </span>

                    {/* headline result */}
                    <CardLabel onDark>Headline result</CardLabel>
                    <h3 className="from-brand-secondary-light to-brand-cta mb-7 max-w-[480px] bg-gradient-to-r bg-clip-text pr-10 text-[28px] leading-[1.1] font-extrabold tracking-[-0.02em] text-transparent md:text-[34px]">
                      {caseStudy.result}
                    </h3>

                    {/* testimonial */}
                    <figure className="mb-8 border-l-2 border-white/20 pl-5">
                      <blockquote className="text-base leading-relaxed text-white/85 md:text-lg">
                        &ldquo;{caseStudy.quote}&rdquo;
                      </blockquote>
                    </figure>

                    {/* name, role, company + link */}
                    <div className="mt-auto flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3.5">
                        <span
                          className="from-brand-secondary to-brand-cta flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white ring-2 ring-white/20"
                          aria-hidden="true">
                          {initials(caseStudy.name)}
                        </span>
                        <div>
                          <p className="font-bold text-white">{caseStudy.name}</p>
                          <p className="text-sm text-white/65">
                            {caseStudy.role}
                            {caseStudy.company && (
                              <>
                                {', '}
                                <span className="font-semibold text-white/85">{caseStudy.company}</span>
                              </>
                            )}
                          </p>
                        </div>
                      </div>

                      {caseStudy.href && (
                        <Link
                          // href={caseStudy.href}
                          href="#"
                          className="group bg-brand-cta hover:bg-brand-cta-hover inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(252,71,71,0.30)] transition-all duration-300 max-sm:self-center">
                          {caseStudy.linkLabel || 'Read the full story'}
                          <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              </RevealAnimation>
            )}

            {/* ---------- card 2: blog story ---------- */}
            {blog && (
              <RevealAnimation delay={0.28} className="h-full">
                <Link
                  // href={blog.href}
                  href="#"
                  className="group dark:bg-background-5 border-brand-secondary-200 hover:border-brand-secondary/40 relative flex h-full flex-col overflow-hidden rounded-[28px] border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)] dark:border-white/10">
                  {/* cover: replace with blog.image when available */}
                  <div className="from-brand-secondary-50 to-brand-cta-soft dark:from-brand-primary-700 dark:to-brand-primary-900 relative aspect-[16/9] shrink-0 overflow-hidden bg-gradient-to-br">
                    {blog.image ? (
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        sizes="(min-width: 1024px) 540px, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="text-brand-secondary-dark flex size-16 items-center justify-center rounded-3xl bg-white shadow-[0_12px_30px_rgba(127,68,159,0.15)]">
                          <IndustryIcon name="document" className="size-8" />
                        </span>
                      </span>
                    )}
                    <span className="text-brand-secondary-dark absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold tracking-[0.12em] uppercase shadow-sm">
                      <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                      Blog
                    </span>
                  </div>
                  <span className="from-brand-secondary-dark to-brand-cta h-1 w-full bg-gradient-to-r" aria-hidden="true" />

                  <div className="flex flex-1 flex-col p-7 md:p-8">
                    <h3 className="dark:text-accent text-neutral-dark group-hover:text-brand-secondary-dark mb-3 text-xl leading-snug font-bold transition-colors duration-300 md:text-2xl">
                      {blog.title}
                    </h3>
                    <p className="dark:text-accent/70 text-neutral-dark/70 mb-7 leading-relaxed">{blog.teaser}</p>

                    <div className="border-brand-secondary-200 mt-auto flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
                      {blog.author && (
                        <div className="flex items-center gap-3">
                          <span className="bg-brand-secondary-100 text-brand-secondary-dark flex size-10 shrink-0 items-center justify-center rounded-full">
                            <IndustryIcon name="user-check" className="size-5" />
                          </span>
                          <div>
                            <CardLabel>Author / source</CardLabel>
                            <p className="dark:text-accent text-neutral-dark -mt-1.5 text-sm font-semibold">{blog.author}</p>
                          </div>
                        </div>
                      )}
                      <span className="text-brand-secondary-dark inline-flex w-fit items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3 max-sm:self-center sm:ml-auto">
                        {blog.linkLabel || 'Read the article'}
                        <ArrowIcon />
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealAnimation>
            )}
          </div>
        )}

        {/* topic tags */}
        {topics.length > 0 && (
          <RevealAnimation delay={0.3}>
            <div className={cn('mx-auto max-w-[1160px] text-center', cardCount > 0 && 'mt-12 md:mt-14')}>
              <p className="dark:text-accent/50 text-neutral-dark/50 mb-5 text-xs font-bold tracking-[0.14em] uppercase">
                Explore related topics
              </p>
              <ul className="flex flex-wrap justify-center gap-2.5" aria-label="Topics">
                {topics.map((topic, index) => {
                  const cta = isCta(index);
                  return (
                    <li
                      key={topic}
                      className={cn(
                        'dark:bg-background-5 dark:text-accent/80 text-neutral-dark/80 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-medium dark:border-white/10',
                        cta ? 'border-brand-cta/20' : 'border-brand-secondary-200',
                      )}>
                      <span
                        className={cn('size-1.5 rounded-full', cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark')}
                        aria-hidden="true"
                      />
                      {topic}
                    </li>
                  );
                })}
              </ul>
            </div>
          </RevealAnimation>
        )}
      </div>
    </section>
  );
};

export default IndustryL2Section4;
