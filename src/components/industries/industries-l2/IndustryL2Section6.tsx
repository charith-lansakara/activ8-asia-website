import RevealAnimation from '@/components/animation/RevealAnimation';
import IndustryIcon from '@/components/industries/IndustryIcon';
import { DotPattern, HeadingText, isCta, PillButton } from '@/components/industries/IndustryShared';
import { IIndustryWhy } from '@/interface/industries';
import { cn } from '@/utils/cn';

interface Props {
  why: IIndustryWhy;
}

/* Section 6: Why choose Activ8 Asia */
const IndustryL2Section6 = ({ why }: Props) => {
  return (
    <section className="dark:bg-background-6 relative bg-white py-16 md:py-20 lg:py-24" aria-labelledby="industry-why-heading">
      {/* soft glows (own clipped layer so the sticky panel keeps working) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="bg-brand-secondary/15 absolute top-10 -left-32 size-96 rounded-full blur-3xl" />
        <span className="bg-brand-cta/10 absolute -right-32 bottom-10 size-96 rounded-full blur-3xl" />
      </div>

      <div className="main-container relative z-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* ---------- LEFT: heading panel ---------- */}
          <div className="lg:col-span-5">
            <RevealAnimation delay={0.1} className="lg:sticky lg:top-28">
              <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-[28px] bg-gradient-to-br p-8 md:p-10">
                <DotPattern />
                <span
                  className="bg-brand-cta/25 pointer-events-none absolute -right-20 -bottom-20 size-64 rounded-full blur-3xl"
                  aria-hidden="true"
                />
                <span
                  className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-16 size-56 rounded-full blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative z-10 text-center lg:text-left">
                  <h2
                    id="industry-why-heading"
                    className="mb-8 text-[30px] leading-[1.1] font-extrabold tracking-[-0.03em] text-white md:text-[38px] xl:text-[42px]">
                    <HeadingText text={why.heading} highlight={why.highlight} onDark />
                  </h2>
                  {why.cta && (
                    <div className="flex justify-center lg:justify-start">
                      <PillButton cta={why.cta} />
                    </div>
                  )}
                </div>
              </div>
            </RevealAnimation>
          </div>

          {/* ---------- RIGHT: points ---------- */}
          <ul className="space-y-4 lg:col-span-7">
            {why.points.map((point, index) => {
              const cta = isCta(index);
              return (
                <li key={point.label}>
                  <RevealAnimation delay={0.2 + index * 0.08} direction="right" offset={40}>
                    <article
                      className={cn(
                        'group dark:bg-background-5 relative flex items-start gap-5 overflow-hidden rounded-[22px] border bg-white p-6 transition-all duration-500 hover:-translate-y-1 md:gap-6 md:p-7 dark:border-white/10',
                        cta
                          ? 'border-brand-cta/15 hover:border-brand-cta/40 hover:shadow-[0_20px_50px_rgba(252,71,71,0.12)]'
                          : 'border-brand-secondary-200 hover:border-brand-secondary/50 hover:shadow-[0_20px_50px_rgba(127,68,159,0.15)]',
                      )}>
                      {/* left accent bar that grows on hover */}
                      <span
                        className={cn(
                          'absolute inset-y-0 left-0 w-1 origin-top scale-y-0 transition-transform duration-500 group-hover:scale-y-100',
                          cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                        )}
                        aria-hidden="true"
                      />

                      <span
                        className={cn(
                          'flex size-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-500 group-hover:scale-110 group-hover:text-white',
                          cta
                            ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
                            : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
                        )}>
                        <IndustryIcon name={point.icon} className="size-6" />
                      </span>

                      <div>
                        <h3
                          className={cn(
                            'mb-1.5 text-xs font-bold tracking-[0.14em] uppercase',
                            cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                          )}>
                          {point.label}
                        </h3>
                        <p className="dark:text-accent/80 text-neutral-dark/80 leading-relaxed md:text-lg">{point.text}</p>
                      </div>
                    </article>
                  </RevealAnimation>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default IndustryL2Section6;
