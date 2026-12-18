import RevealAnimation from '@/components/animation/RevealAnimation';
import IndustryIcon from '@/components/industries/IndustryIcon';
import { Eyebrow, headingClass, HeadingText, isCta } from '@/components/industries/IndustryShared';
import { IIndustryL1Proof } from '@/interface/industries';
import { cn } from '@/utils/cn';

interface Props {
  proof: IIndustryL1Proof;
}

/* Section 3: Proof strip (copy + award on the left, 2x2 stats on the right) */
const IndustryL1Section3 = ({ proof }: Props) => {
  return (
    <section
      className="bg-brand-secondary-50 dark:bg-background-6 py-16 md:py-20 lg:py-24"
      aria-labelledby="industry-proof-heading">
      <div className="main-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* ---------- copy ---------- */}
          <div className="text-center lg:col-span-5 lg:text-left">
            {proof.badge && (
              <RevealAnimation delay={0.05}>
                <div>
                  <Eyebrow>{proof.badge}</Eyebrow>
                </div>
              </RevealAnimation>
            )}
            <RevealAnimation delay={0.1}>
              <h2 id="industry-proof-heading" className={cn('dark:text-accent text-neutral-dark mb-5', headingClass)}>
                <HeadingText text={proof.heading} highlight={proof.highlight} />
              </h2>
            </RevealAnimation>
            {proof.description && (
              <RevealAnimation delay={0.15}>
                <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
                  {proof.description}
                </p>
              </RevealAnimation>
            )}

            {proof.award && (
              <RevealAnimation delay={0.2}>
                <div className="mt-8 flex items-center justify-center gap-4 text-left lg:justify-start">
                  <span className="bg-brand-cta flex size-12 shrink-0 items-center justify-center rounded-full text-white">
                    <IndustryIcon name="award" />
                  </span>
                  <div>
                    <p className="dark:text-accent text-neutral-dark text-base font-bold">{proof.award.title}</p>
                    {proof.award.description && (
                      <p className="dark:text-accent/60 text-neutral-dark/60 text-sm">{proof.award.description}</p>
                    )}
                  </div>
                </div>
              </RevealAnimation>
            )}
          </div>

          {/* ---------- stats ---------- */}
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5" aria-label="Activ8 Asia in numbers">
            {proof.stats.map((stat, index) => (
              <li key={stat.label}>
                <RevealAnimation delay={0.2 + index * 0.05} className="h-full">
                  <div className="dark:bg-background-5 border-brand-secondary-200 h-full rounded-[24px] border bg-white p-6 text-center transition-all sm:text-left duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(127,68,159,0.12)] md:p-7 dark:border-white/10">
                    <p
                      className={cn(
                        'mb-2 text-[34px] leading-none font-extrabold tracking-[-0.03em] md:text-[44px]',
                        isCta(index) ? 'text-brand-cta' : 'text-brand-primary dark:text-accent',
                      )}>
                      {stat.value}
                    </p>
                    <p className="dark:text-accent/70 text-neutral-dark/70 text-sm">{stat.label}</p>
                  </div>
                </RevealAnimation>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default IndustryL1Section3;
