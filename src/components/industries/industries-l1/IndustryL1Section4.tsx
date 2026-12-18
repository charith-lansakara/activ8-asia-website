import RevealAnimation from '@/components/animation/RevealAnimation';
import { ArrowIcon, DotPattern, Eyebrow, headingClass, HeadingText } from '@/components/industries/IndustryShared';
import { IIndustryL1Adapt } from '@/interface/industries';
import { cn } from '@/utils/cn';
import Link from 'next/link';

interface Props {
  adapt: IIndustryL1Adapt;
}

/* Section 4: How we adapt to your industry (3 points + onboarding strip) */
const IndustryL1Section4 = ({ adapt }: Props) => {
  return (
    <section className="dark:bg-background-6 bg-white py-16 md:py-20 lg:py-24" aria-labelledby="industry-adapt-heading">
      <div className="main-container">
        {/* heading */}
        <div className="mx-auto mb-10 max-w-[720px] text-center md:mb-12 lg:mx-0 lg:text-left">
          {adapt.badge && (
            <RevealAnimation delay={0.05}>
              <div>
                <Eyebrow>{adapt.badge}</Eyebrow>
              </div>
            </RevealAnimation>
          )}
          <RevealAnimation delay={0.1}>
            <h2 id="industry-adapt-heading" className={cn('dark:text-accent text-neutral-dark mb-5', headingClass)}>
              <HeadingText text={adapt.heading} highlight={adapt.highlight} />
            </h2>
          </RevealAnimation>
          {adapt.description && (
            <RevealAnimation delay={0.15}>
              <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
                {adapt.description}
              </p>
            </RevealAnimation>
          )}
        </div>

        {/* points */}
        <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {adapt.points.map((point, index) => (
            <li key={point.title}>
              <RevealAnimation delay={0.2 + index * 0.08} className="h-full">
                <div className="relative h-full pt-6">
                  <span
                    className={cn(
                      'absolute inset-x-0 top-0 h-1 rounded-full',
                      index === 1 ? 'bg-brand-cta' : 'bg-brand-primary',
                    )}
                    aria-hidden="true"
                  />
                  <h3 className="dark:text-accent text-neutral-dark mb-3 text-xl font-bold tracking-[-0.01em]">
                    {point.title}
                  </h3>
                  <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </RevealAnimation>
            </li>
          ))}
        </ol>

        {/* onboarding strip */}
        {adapt.steps.length > 0 && (
          <RevealAnimation delay={0.3}>
            <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative mt-12 overflow-hidden rounded-[24px] bg-gradient-to-br p-5 md:mt-14 md:p-6">
              <DotPattern />
              <ol className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-label="Onboarding steps">
                {adapt.steps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3 px-2 py-2">
                    <span className="bg-brand-cta flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="text-[15px] leading-snug font-semibold text-white">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </RevealAnimation>
        )}

        {adapt.cta && (
          <RevealAnimation delay={0.35}>
            <div className="mt-8 flex justify-center">
              <Link
                href={adapt.cta.href}
                style={{ borderColor: 'var(--color-brand-primary)' }}
                className="text-brand-primary border hover:bg-brand-primary dark:text-accent inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:text-white">
                {adapt.cta.label}
                <ArrowIcon />
              </Link>
            </div>
          </RevealAnimation>
        )}
      </div>
    </section>
  );
};

export default IndustryL1Section4;
