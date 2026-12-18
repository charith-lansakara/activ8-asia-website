import Link from 'next/link';
import RevealAnimation from '@/components/animation/RevealAnimation';

const SolutionL1Section8 = () => {
  return (
    <section
      className="dark:bg-background-6 bg-neutral-light pb-14 md:pb-20 lg:pb-24"
      aria-labelledby="service-cta-heading">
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
              <div className="max-w-[760px]">
                <h2
                  id="service-cta-heading"
                  className="mb-3 text-[30px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white md:text-[40px] xl:text-[46px]">
                  Let’s Find the Right Outsourcing Solution{' '}
                  <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                    for Your Business ?
                  </span>
                </h2>
                <p className="text-sm text-white/75 md:text-base">
                  Speak with our outsourcing specialists to discuss your requirements, explore the right service model,
                  and identify opportunities to improve your operations.
                </p>
              </div>

              <Link
                href="/#lead-form"
                className="group bg-brand-cta hover:bg-brand-cta-hover inline-flex w-fit shrink-0 items-center gap-4 rounded-full py-2 pr-2 pl-6 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_14px_34px_rgba(252,71,71,0.40)]">
                Get a free consultation
                <span className="text-brand-cta flex size-9 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:translate-x-1">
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
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default SolutionL1Section8;
