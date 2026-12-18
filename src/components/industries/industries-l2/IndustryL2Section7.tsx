import RevealAnimation from '@/components/animation/RevealAnimation';
import IndustryIcon from '@/components/industries/IndustryIcon';
import { CheckIcon, headingClass, HeadingText, isCta, PillButton } from '@/components/industries/IndustryShared';
import { IIndustrySecurity } from '@/interface/industries';
import { cn } from '@/utils/cn';
import Link from 'next/link';

interface Props {
  security: IIndustrySecurity;
}

/* Section 7: Security & compliance */
const IndustryL2Section7 = ({ security }: Props) => {
  return (
    <section
      className="bg-ns-ivory dark:bg-background-6 relative overflow-hidden py-16 md:py-20 lg:py-24"
      aria-labelledby="industry-security-heading">
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute -top-32 -right-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* ---------- LEFT: copy + regulations ---------- */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <RevealAnimation delay={0.1}>
              <span className="text-brand-secondary-dark bg-brand-secondary-100 mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl lg:mx-0">
                <IndustryIcon name="lock" className="size-7" />
              </span>
            </RevealAnimation>
            <RevealAnimation delay={0.15}>
              <h2
                id="industry-security-heading"
                className={cn('dark:text-accent text-neutral-dark mb-6', headingClass)}>
                <HeadingText text={security.heading} highlight={security.highlight} />
              </h2>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <p className="dark:text-accent/70 text-neutral-dark/70 mb-8 text-base leading-relaxed md:text-lg">
                {security.description}
              </p>
            </RevealAnimation>

            {security.regulations.length > 0 && (
              <RevealAnimation delay={0.25}>
                <div className="mb-8">
                  <p className="dark:text-accent/50 text-neutral-dark/50 mb-3 flex items-center justify-center gap-2 text-xs font-bold tracking-[0.14em] uppercase lg:justify-start">
                    <span className="from-brand-secondary-dark to-brand-cta h-px w-6 bg-gradient-to-r" aria-hidden="true" />
                    {security.regulationsLabel ?? 'Regulations we work within'}
                  </p>
                  <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
                    {security.regulations.map((reg, index) => {
                      const cta = isCta(index);
                      return (
                        <li
                          key={reg}
                          className={cn(
                            'dark:bg-background-5 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-medium dark:border-white/10',
                            cta
                              ? 'border-brand-cta/20 text-neutral-dark/80 dark:text-accent/80'
                              : 'border-brand-secondary-200 text-neutral-dark/80 dark:text-accent/80',
                          )}>
                          <span
                            className={cn('size-1.5 rounded-full', cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark')}
                            aria-hidden="true"
                          />
                          {reg}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </RevealAnimation>
            )}

            {(security.cta || security.download) && (
              <RevealAnimation delay={0.3}>
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                  {security.cta && <PillButton cta={security.cta} variant="purple" />}
                  {security.download && (
                    <Link
                      href={security.download.href}
                      className="text-brand-secondary-dark hover:text-brand-primary inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-300">
                      <IndustryIcon name="document" className="size-4" />
                      {security.download.label}
                    </Link>
                  )}
                </div>
              </RevealAnimation>
            )}
          </div>

          {/* ---------- RIGHT: capabilities ---------- */}
          <div className="lg:col-span-6">
            <RevealAnimation delay={0.2} direction="right" offset={40}>
              <div className="dark:bg-background-5 border-brand-secondary-200 relative overflow-hidden rounded-[28px] border bg-white p-7 shadow-[0_24px_60px_rgba(127,68,159,0.10)] md:p-9 dark:border-white/10">
                <span
                  className="from-brand-secondary-dark to-brand-cta absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
                  aria-hidden="true"
                />
                <p className="dark:text-accent text-neutral-dark mb-6 flex items-center gap-3 text-lg font-bold">
                  <span className="text-brand-cta bg-brand-cta/10 flex size-9 items-center justify-center rounded-xl">
                    <IndustryIcon name="shield" className="size-5" />
                  </span>
                  {security.capabilitiesLabel ?? 'How we protect your data'}
                </p>
                <ul className="space-y-4">
                  {security.capabilities.map((item, index) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className={cn(
                          'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md text-white',
                          isCta(index) ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                        )}
                        aria-hidden="true">
                        <CheckIcon />
                      </span>
                      <span className="dark:text-accent/80 text-neutral-dark/80 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryL2Section7;
