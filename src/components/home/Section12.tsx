import gradientBg from '@public/images/ns-img-523.png';
import Image from 'next/image';
import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';

const trustPoints = [
  {
    label: 'Trusted by 30+ Businesses',
    icon: (
      <path d="M9 8a3.5 3.5 0 1 0 0-.01M2.5 20v-1a6.5 6.5 0 0 1 13 0v1M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5a6.5 6.5 0 0 1 3 5.5" />
    ),
  },
  {
    label: 'Clients across 7+ Industries',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z" />
      </>
    ),
  },
  {
    label: 'Dedicated team from day one',
    icon: (
      <>
        <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6L12 3z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
];

const Section12 = () => {
  return (
    <section className="py-[50px] md:py-20 lg:py-[100px]" aria-labelledby="final-cta-heading">
      <div className="mx-auto px-5 lg:max-w-[980px] xl:max-w-[1260px] xl:px-0 2xl:max-w-[1440px]">
        <RevealAnimation delay={0.1}>
          <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-[28px] bg-gradient-to-br px-6 py-16 md:px-10 md:py-20 lg:py-[100px] xl:px-20">
            {/* decorative */}
            <RevealAnimation delay={0.1} offset={200}>
              <div className="pointer-events-none absolute -bottom-52 left-7 z-0 h-[600px] w-[600px] -translate-x-1/2 rotate-120 opacity-40 mix-blend-screen select-none">
                <figure>
                  <Image src={gradientBg} alt="Activ8 Asia brand gradient background" aria-hidden="true" className="h-full w-full object-cover" />
                </figure>
              </div>
            </RevealAnimation>
            <RevealAnimation delay={0.1} offset={200} direction="right">
              <div className="pointer-events-none absolute -top-52 right-7 z-0 h-[600px] w-[600px] translate-x-1/2 -rotate-60 opacity-30 mix-blend-screen select-none">
                <figure>
                  <Image src={gradientBg} alt="Activ8 Asia brand gradient background" aria-hidden="true" className="h-full w-full object-cover" />
                </figure>
              </div>
            </RevealAnimation>
            <span
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '24px 24px',
              }}
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute top-1/2 left-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute top-1/2 left-1/2 size-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5"
              aria-hidden="true"
            />

            {/* content */}
            <div className="relative z-10 mx-auto max-w-[760px] text-center">
              <RevealAnimation delay={0.15}>
                <span className="text-brand-cta mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-[0.12em] uppercase backdrop-blur">
                  <span className="relative flex size-2">
                    <span className="bg-brand-cta/70 absolute inset-0 animate-ping rounded-full" />
                    <span className="bg-brand-cta relative size-2 rounded-full" />
                  </span>
                  Your team is ready
                </span>
              </RevealAnimation>

              <RevealAnimation delay={0.2}>
                <h2
                  id="final-cta-heading"
                  className="mb-5 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white md:text-[44px] xl:text-[52px]">
                  Ready to Outsource{' '}
                  <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                    with Confidence?
                  </span>
                </h2>
              </RevealAnimation>

              <RevealAnimation delay={0.25}>
                <p className="mx-auto mb-10 max-w-[560px] text-white/70">
                  Join the businesses that trust Activ8 Asia to run their business process operations. There&apos;s a
                  dedicated team ready for you.
                </p>
              </RevealAnimation>

              {/* CTAs */}
              <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <RevealAnimation delay={0.3} direction="left" offset={40}>
                  <div className="flex w-full max-w-full justify-center sm:w-auto">
                    <LinkButton
                      href="#lead-form"
                      btnClass="btn-lg-v2 lg:btn-xl-v2 max-w-full border-0 !normal-case !text-sm sm:!text-base !bg-brand-cta !text-white hover:!bg-brand-cta-hover shadow-[0_14px_40px_rgba(252,71,71,0.35)]">
                      Get My Free BPO Consultation
                    </LinkButton>
                  </div>
                </RevealAnimation>
                <RevealAnimation delay={0.35} direction="right" offset={40}>
                  <div className="flex w-full max-w-full justify-center sm:w-auto">
                    <LinkButton
                      href="#bpo-buyers-guide"
                      btnClass="btn-lg-v2 lg:btn-xl-v2 max-w-full !normal-case !text-sm sm:!text-base !bg-white/5 !text-white border border-white/30 backdrop-blur hover:!bg-white/15">
                      <span className="sm:hidden">Download the BPO Guide</span>
                      <span className="hidden sm:inline">Download the Free BPO Partner Guide</span>
                    </LinkButton>
                  </div>
                </RevealAnimation>
              </div>

              {/* trust row */}
              <RevealAnimation delay={0.4}>
                <ul className="flex flex-col items-center justify-center gap-4 border-t border-white/10 pt-8 sm:flex-row sm:gap-8">
                  {trustPoints.map((t) => (
                    <li key={t.label} className="text-tagline-2 flex items-center gap-2.5 text-white/75">
                      <span className="text-brand-secondary-light flex size-8 items-center justify-center rounded-full bg-white/10">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="size-4"
                          aria-hidden="true">
                          {t.icon}
                        </svg>
                      </span>
                      {t.label}
                    </li>
                  ))}
                </ul>
              </RevealAnimation>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default Section12;
