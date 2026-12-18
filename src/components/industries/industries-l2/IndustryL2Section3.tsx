import RevealAnimation from '@/components/animation/RevealAnimation';
import IndustryIcon from '@/components/industries/IndustryIcon';
import { DotPattern, headingClass, HeadingText, isCta } from '@/components/industries/IndustryShared';
import { IIndustryProof } from '@/interface/industries';
import { cn } from '@/utils/cn';

interface Props {
  proof: IIndustryProof;
}

/* Section 3: Why Activ8 Asia (proof strip) */
const IndustryL2Section3 = ({ proof }: Props) => {
  return (
    <section
      className="bg-ns-ivory dark:bg-background-6 relative overflow-hidden py-16 md:py-20 lg:py-24"
      aria-labelledby="industry-proof-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute -top-32 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mb-12 flex flex-col items-center gap-6 text-center md:mb-14 lg:flex-row lg:text-left lg:items-end lg:justify-between lg:gap-12">
          <RevealAnimation delay={0.1}>
            <h2
              id="industry-proof-heading"
              className={cn('dark:text-accent text-neutral-dark max-w-[620px]', headingClass)}>
              <HeadingText text={proof.heading} highlight={proof.highlight} />
            </h2>
          </RevealAnimation>
          {proof.description && (
            <RevealAnimation delay={0.15}>
              <p className="dark:text-accent/70 text-neutral-dark/70 border-brand-cta max-w-[520px] leading-relaxed lg:mb-2 lg:border-l-2 lg:pl-4">
                {proof.description}
              </p>
            </RevealAnimation>
          )}
        </div>

        {/* badges */}
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" aria-label="Why Activ8 Asia">
          {proof.badges.map((badge, index) => {
            const cta = isCta(index);
            return (
              <li key={badge.label}>
                <RevealAnimation delay={0.2 + index * 0.05} className="h-full">
                  <div
                    className={cn(
                      'group dark:bg-background-5 flex h-full items-center gap-4 rounded-2xl border bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 dark:border-white/10',
                      cta
                        ? 'border-brand-cta/15 hover:shadow-[0_18px_40px_rgba(252,71,71,0.10)]'
                        : 'border-brand-secondary-200 hover:shadow-[0_18px_40px_rgba(127,68,159,0.12)]',
                    )}>
                    <span
                      className={cn(
                        'flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 group-hover:text-white',
                        cta
                          ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
                          : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
                      )}>
                      <IndustryIcon name={badge.icon} />
                    </span>
                    <p className="dark:text-accent text-neutral-dark text-[15px] leading-snug font-semibold">
                      {badge.label}
                    </p>
                  </div>
                </RevealAnimation>
              </li>
            );
          })}
        </ul>

        {/* recognition callout */}
        {proof.recognition && (
          <RevealAnimation delay={0.3}>
            <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative mt-6 flex flex-col items-center gap-5 overflow-hidden rounded-[28px] bg-gradient-to-br p-7 text-center md:mt-8 md:flex-row md:gap-7 md:p-9 md:text-left">
              <DotPattern />
              <span
                className="bg-brand-cta/25 pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full blur-3xl"
                aria-hidden="true"
              />
              <span className="text-brand-cta relative z-10 flex size-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                <IndustryIcon name="award" className="size-8" />
              </span>
              <div className="relative z-10">
                <p className="mb-1 text-xl font-bold text-white md:text-2xl">{proof.recognition.title}</p>
                <p className="text-white/70">{proof.recognition.description}</p>
              </div>
            </div>
          </RevealAnimation>
        )}
      </div>
    </section>
  );
};

export default IndustryL2Section3;
