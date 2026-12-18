import SolutionIcon from '@/components/solutions/SolutionIcon';
import { ISolutionL2Card } from '@/interface/solutions';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import RevealAnimation from '../../animation/RevealAnimation';

interface Props {
  practices: ISolutionL2Card[];
}

const numberWords = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const toWord = (n: number) => numberWords[n] ?? String(n);

/* alternate purple / CTA accents, matching the rest of the site */
const isCta = (index: number) => index % 2 === 1;

const SolutionL1Section3 = ({ practices }: Props) => {
  if (!practices.length) return null;

  return (
    <section
      className="dark:bg-background-6 bg-neutral-light py-14 md:py-20 lg:py-24"
      aria-labelledby="practices-heading">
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

          {/* heading */}
          <div className="relative mx-auto mb-10 max-w-[560px] text-center md:mb-12 lg:mx-0 lg:text-left">
            <RevealAnimation delay={0.1}>
              <span className="bg-brand-cta/10 text-brand-cta mb-5 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase">
                What we do
              </span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2
                id="practices-heading"
                className="dark:text-accent text-neutral-dark mb-4 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                {toWord(practices.length)} {practices.length === 1 ? 'outsourcing practice' : 'outsourcing practices'}.{' '}
                One{' '}
                <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                  accountable
                </span>{' '}
                partner.
              </h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="dark:text-accent/60 text-neutral-dark/60 text-base leading-relaxed">
                We build every engagement around your business goals, with dedicated teams, transparent reporting, and
                clear SLAs. Choose one service or combine multiple practices under one trusted partner.
              </p>
            </RevealAnimation>
          </div>

          {/* cards */}
          <div className="relative grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            {practices.map((p, index) => (
              <RevealAnimation key={p.slug} delay={0.3 + index * 0.08} className="h-full">
                <article
                  className={cn(
                    'group dark:bg-background-5 relative flex h-full flex-col overflow-hidden rounded-[24px] border border-transparent bg-white p-6 transition-all duration-300 hover:-translate-y-1 md:p-7',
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

                  {/* top row */}
                  <div className="mb-5 flex items-start justify-between">
                    <span
                      className={cn(
                        'flex size-11 items-center justify-center rounded-xl transition-colors duration-300 group-hover:text-white',
                        isCta(index)
                          ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
                          : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
                      )}>
                      <SolutionIcon name={p.icon} />
                    </span>
                    <span
                      className={cn(
                        'text-2xl leading-none font-extrabold',
                        isCta(index) ? 'text-brand-cta/25' : 'text-brand-secondary/30',
                      )}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="dark:text-accent text-neutral-dark mb-2.5 text-xl font-bold tracking-[-0.01em] md:text-[22px]">
                    {p.title}
                  </h3>
                  <p className="dark:text-accent/60 text-neutral-dark/60 mb-5 text-sm leading-relaxed">
                    {p.description}
                  </p>

                  {p.tags && p.tags.length > 0 && (
                    <ul className="mb-6 flex flex-wrap gap-2" aria-label={`${p.title} solutions`}>
                      {p.tags.map((tag) => (
                        <li
                          key={tag}
                          className="dark:text-accent bg-brand-secondary-50 text-neutral-dark/80 rounded-full px-3.5 py-1.5 text-xs font-semibold dark:bg-white/10">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link
                    href={`/solutions/${p.slug}`}
                    className={cn(
                      'mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3',
                      isCta(index) ? 'text-brand-cta' : 'text-brand-secondary-dark',
                    )}>
                    {p.linkLabel ?? 'Explore practice'}
                    <span aria-hidden="true">→</span>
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

export default SolutionL1Section3;
