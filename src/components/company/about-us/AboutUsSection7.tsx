import RevealAnimation from '@/components/animation/RevealAnimation';
import Section10 from '@/components/home/Section10'; // adjust to Section10's actual path
import { clientLogos, logoStyle } from '@/data/clientLogos';
import Image from 'next/image';
import Marquee from 'react-fast-marquee';

const edgeFade = 'linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)';

const AboutUsSection7 = () => {
  return (
    <>
      <section
        className="dark:bg-background-6 relative overflow-hidden bg-[#F4F4F4] py-16 md:py-20 lg:py-24"
        aria-labelledby="trust-heading">
        {/* soft decorative glows */}
        <span
          className="bg-brand-secondary/10 pointer-events-none absolute -top-32 -left-32 size-96 rounded-full blur-3xl"
          aria-hidden="true"
        />
        <span
          className="bg-brand-cta/10 pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full blur-3xl"
          aria-hidden="true"
        />

        {/* ---------- heading ---------- */}
        <div className="main-container relative">
          <RevealAnimation delay={0.1}>
            <h3
              id="trust-heading"
              className="dark:text-accent text-neutral-dark mx-auto mb-10 max-w-[760px] text-center text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:mb-12 md:text-[44px] xl:text-[52px]">
              Recognised, Certified and{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Trusted
              </span>
            </h3>
          </RevealAnimation>
        </div>

        {/* ---------- client logo carousel ---------- */}
        <RevealAnimation delay={0.2}>
          <div
            className="relative"
            style={{ maskImage: edgeFade, WebkitMaskImage: edgeFade }}
            aria-label="Client logos">
            <Marquee autoFill speed={35} gradient={false} pauseOnHover>
              <div className="flex items-center py-4">
                {clientLogos.map((logo) => (
                  <figure
                    key={logo.id}
                    className="group dark:hover:bg-white/10 hover:border-brand-cta/40 mx-3 flex h-[84px] w-[200px] shrink-0 items-center justify-center rounded-2xl border border-white bg-white shadow-[0_6px_20px_rgba(51,51,51,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(127,68,159,0.15)] md:h-[92px] md:w-[220px] dark:border-white/10 dark:bg-white/5">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={logo.width}
                      height={logo.height}
                      loading="lazy"
                      style={logoStyle(logo)}
                    className="h-[calc(2rem*var(--logo-scale))] w-[130px] object-contain opacity-80 transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 md:h-[calc(2.25rem*var(--logo-scale))] md:w-[150px] dark:brightness-0 dark:invert"
                    />
                  </figure>
                ))}
              </div>
            </Marquee>
          </div>
        </RevealAnimation>
      </section>

      {/* ---------- client stories (shared with homepage) ---------- */}
      <Section10 className="pt-16 md:pt-20 lg:pt-24 xl:pt-24" />
    </>
  );
};

export default AboutUsSection7;
