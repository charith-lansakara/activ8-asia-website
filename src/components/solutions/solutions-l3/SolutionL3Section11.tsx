import RevealAnimation from '@/components/animation/RevealAnimation';
import { IL3Cta } from '@/interface/solutions';
import Link from 'next/link';

interface Props {
  cta: IL3Cta;
  headingId?: string;
}

const SolutionL3Section11 = ({ cta, headingId = 'solution-cta-heading' }: Props) => {
  return (
    <section className="dark:bg-background-6 bg-neutral-light pb-14 md:pb-20 lg:pb-24" aria-labelledby={headingId}>
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-[28px] bg-gradient-to-br px-7 py-10 shadow-[0_24px_60px_rgba(57,24,74,0.30)] md:px-12 md:py-12 lg:px-14">
            {/* soft glows */}
            <span
              className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-16 size-72 rounded-full blur-3xl"
              aria-hidden="true"
            />
            <span
              className="bg-brand-cta/25 pointer-events-none absolute -right-16 -bottom-28 size-72 rounded-full blur-3xl"
              aria-hidden="true"
            />
            {/* dot pattern */}
            <span
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '22px 22px',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center gap-8 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
              <div className="max-w-[680px]">
                <h2
                  id={headingId}
                  className="mb-3 text-[30px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white md:text-[40px] xl:text-[46px]">
                  {cta.heading}
                </h2>
                <p className="text-sm text-white/75 md:text-base">{cta.description}</p>
              </div>

              <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href={cta.primaryButton.href}
                  className="group bg-brand-cta hover:bg-brand-cta-hover inline-flex h-[52px] w-full items-center justify-between gap-4 rounded-full py-2 pr-2 pl-6 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_14px_34px_rgba(252,71,71,0.40)] sm:w-fit sm:justify-start">
                  {cta.primaryButton.label}
                  <span className="text-brand-cta flex size-9 shrink-0 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:translate-x-1">
                    <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden="true">
                      <path
                        d="M4 10h12M11 5l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
                {cta.secondaryButton && (
                  <Link
                    href={cta.secondaryButton.href}
                    className="inline-flex h-[52px] w-full items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:border-white/70 hover:bg-white/20 sm:w-fit">
                    {cta.secondaryButton.label}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default SolutionL3Section11;
