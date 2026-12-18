import { cn } from '@/utils/cn';
// import learnBanner from '@public/images/home/ns-img-610.png';
import learnBanner from '@public/images/home/home_1.jpg';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/Button';

const points = [
  'Stronger operational efficiency, lower operating costs, and business process outsourcing that scales as fast as you do.',
  'Backed by transparent reporting from day one.',
];

const pillars = ['People.', 'Process.', 'Technology.', 'Growth.'];

const Section3 = ({ className, badgeClassName }: { className?: string; badgeClassName?: string }) => {
  return (
    <section
      className={cn(
        'relative overflow-hidden pt-14 pb-24 md:pt-16 md:pb-36 lg:pt-[88px] lg:pb-40 xl:pt-[100px] xl:pb-[200px]',
        className,
      )}
      aria-label="About Activ8 Asia">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-10 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-10 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="flex flex-col items-center gap-y-14 lg:flex-row lg:gap-10 xl:gap-16">
          {/* ---------- LEFT: content ---------- */}
          <div className="w-full lg:w-1/2">
            <div className="text-center lg:text-left">
              <RevealAnimation delay={0.1}>
                <span
                  className={cn(
                    'text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase',
                    badgeClassName,
                  )}>
                  <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                  About Activ8 Asia
                </span>
              </RevealAnimation>

              <RevealAnimation delay={0.15}>
                <p className="text-tagline-2 text-secondary mb-4 flex items-center justify-center gap-2 font-bold lg:justify-start">
                  <span className="relative flex size-2" aria-hidden="true">
                    <span className="bg-brand-cta absolute inline-flex size-full animate-ping rounded-full opacity-60" />
                    <span className="bg-brand-cta relative inline-flex size-2 rounded-full" />
                  </span>
                  Trusted by 30+ businesses across 7+ Industries
                </p>
              </RevealAnimation>

              <RevealAnimation delay={0.2}>
                <h2 className="text-secondary dark:text-accent mx-auto mb-6 max-w-[580px] text-[34px] lg:mx-0 leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                  We Build Capability. We Scale Operations.{' '}
                  <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                    We Deliver Proven Growth.
                  </span>
                </h2>
              </RevealAnimation>

              <div className="mx-auto mb-10 max-w-[560px] space-y-4 lg:mx-0">
                <RevealAnimation delay={0.3}>
                  <p className="text-secondary/70">
                    Activ8 Asia is the Human-Centered CX &amp; Business Process Transformation Partner behind 30+
                    businesses outsourcing their back office, finance, verification and administrative operations across
                    Asia, without adding operational complexity.
                  </p>
                </RevealAnimation>

                <RevealAnimation delay={0.4}>
                  <p className="text-secondary/70">
                    We blend human expertise, structured execution and technology enablement to deliver measurable,
                    verifiable results:
                  </p>
                </RevealAnimation>

                <ul className="space-y-3 pt-1 text-left" aria-label="What you get with Activ8 Asia">
                  {points.map((point, i) => (
                    <li key={point}>
                      <RevealAnimation delay={0.45 + i * 0.08}>
                        <div className="flex items-start gap-3">
                          <span
                            className={cn(
                              'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md',
                              i % 2 === 1 ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                            )}
                            aria-hidden="true">
                            <svg viewBox="0 0 16 16" fill="none" className="size-3">
                              <path
                                d="M3.5 8.5l3 3 6-7"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <span className="text-secondary/80">{point}</span>
                        </div>
                      </RevealAnimation>
                    </li>
                  ))}
                </ul>
              </div>

              <RevealAnimation delay={0.5}>
                <div className="flex justify-center lg:justify-start">
                  <LinkButton
                    href="/company/about-us/"
                    btnClass="btn-xl-v2 border-0 !bg-brand-secondary-dark !normal-case !text-white hover:!bg-brand-primary">
                    Learn More About Activ8 Asia
                  </LinkButton>
                </div>
              </RevealAnimation>
            </div>
          </div>

          {/* ---------- RIGHT: image + tags ---------- */}
          <div className="w-full flex-1">
            <div className="relative mx-auto w-full max-w-[596px] lg:mr-0">
              {/* gradient offset frame */}
              <span
                className="from-brand-secondary-dark to-brand-cta pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-[24px] bg-gradient-to-br opacity-20 md:translate-x-5 md:translate-y-5"
                aria-hidden="true"
              />

              <RevealAnimation delay={0.3} instant>
                <figure className="relative w-full overflow-hidden rounded-[20px] opacity-0 shadow-[0_24px_60px_rgba(57,24,74,0.18)]">
                  <Image
                    src={learnBanner}
                    className="h-full w-full object-cover"
                    alt="Activ8 Asia team collaborating"
                  />
                  <span
                    className="from-brand-primary/30 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent"
                    aria-hidden="true"
                  />
                </figure>
              </RevealAnimation>

              {/* Tag 1, top right */}
              <RevealAnimation delay={0.6} direction="right" offset={40}>
                <div className="absolute top-4 right-4 z-10 w-[140px] overflow-hidden rounded-2xl bg-white/95 p-4 shadow-[0_12px_40px_rgba(127,68,159,0.15)] backdrop-blur md:-top-6 md:-right-6 md:w-[160px]">
                  <span
                    className="from-brand-secondary-dark to-brand-cta absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
                    aria-hidden="true"
                  />
                  <p className="text-secondary text-tagline-2 leading-snug font-semibold">
                    A <br />
                    <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                      Stronger
                    </span>{' '}
                    <br />
                    Tomorrow <br />
                    Together.
                  </p>
                </div>
              </RevealAnimation>

              {/* Tag 2, bottom right */}
              <RevealAnimation delay={0.7} direction="right" offset={40}>
                <div className="absolute right-4 bottom-4 z-10 w-[150px] overflow-hidden rounded-2xl bg-white/95 p-4 shadow-[0_12px_40px_rgba(252,71,71,0.12)] backdrop-blur md:-right-6 md:-bottom-8 md:w-[170px]">
                  <span
                    className="from-brand-cta to-brand-secondary absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
                    aria-hidden="true"
                  />
                  <ul className="text-secondary text-tagline-2 space-y-1 leading-snug font-semibold">
                    {pillars.map((pillar, i) => (
                      <li key={pillar} className="flex items-center gap-2">
                        <span
                          className={cn(
                            'size-1.5 shrink-0 rounded-full',
                            i === pillars.length - 1 ? 'bg-brand-cta' : 'bg-brand-secondary-dark/40',
                          )}
                          aria-hidden="true"
                        />
                        {i === pillars.length - 1 ? (
                          <span className="border-brand-cta border-b-2 pb-0.5">{pillar}</span>
                        ) : (
                          pillar
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealAnimation>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section3;
