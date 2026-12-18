import solutionImg from '@public/images/solutions/2.jpg';
import solutionImgHover from '@public/images/solutions/1.jpg';
import Image from 'next/image';
import Link from 'next/link';
import RevealAnimation from '../../animation/RevealAnimation';

const SolutionL1Section1 = () => {
  return (
    <section
      className="dark:bg-background-6 bg-neutral-light relative overflow-hidden pt-[150px] pb-16 md:pb-20 xl:pt-[180px] xl:pb-24"
      aria-labelledby="solution-hero-heading">
      <div className="main-container">
        <div className="flex flex-col items-center gap-y-16 lg:flex-row lg:gap-x-12 xl:gap-x-16">
          {/* ---------- LEFT: content ---------- */}
          <div className="w-full flex-1 text-center lg:text-left">
            <RevealAnimation delay={0.1}>
              <span className="bg-brand-cta text-neutral-dark mb-6 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase">
                Our services
              </span>
            </RevealAnimation>

            <RevealAnimation delay={0.2}>
              <h1
                id="solution-hero-heading"
                className="dark:text-accent text-neutral-dark mb-6 text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[56px] xl:text-[64px]">
                Outsourcing Services in{' '}
                <span className="from-brand-secondary-dark to-brand-secondary -mr-[0.12em] inline-block bg-gradient-to-r bg-clip-text pr-[0.12em] whitespace-nowrap text-transparent italic">
                  Sri Lanka
                </span>
                , Built Around Your Business Goals
              </h1>
            </RevealAnimation>

            <RevealAnimation delay={0.3}>
              <p className="dark:text-accent/60 text-neutral-dark/60 mx-auto mb-10 max-w-[520px] text-base leading-relaxed md:text-lg lg:mx-0">
                Activ8 Asia provides reliable outsourcing services in Sri Lanka across customer experience, BPO,
                operational support, and managed operations. One experienced team, clear SLAs, and accountable delivery
                to help your business scale.
              </p>
            </RevealAnimation>

            <RevealAnimation delay={0.4}>
              <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Link
                  href="/#lead-form"
                  className="group bg-neutral-dark inline-flex items-center gap-4 rounded-full py-2 pr-2 pl-6 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_12px_30px_rgba(51,51,51,0.25)]">
                  Get a quote
                  <span className="bg-brand-cta text-neutral-dark flex size-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1">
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
                <Link
                  href="/contact-us"
                  className="dark:text-accent border-neutral-dark/15 text-neutral-dark hover:border-neutral-dark/40 inline-flex items-center rounded-full border bg-white px-6 py-[15px] text-sm font-semibold transition-all duration-300 dark:border-white/20 dark:bg-transparent">
                  Book a call
                </Link>
              </div>
            </RevealAnimation>
          </div>

          {/* ---------- RIGHT: image + floating cards ---------- */}
          <div className="w-full flex-1">
            <RevealAnimation delay={0.3} direction="right" offset={60}>
              <div className="relative mx-auto w-full max-w-[1190px] pr-4 pb-10 lg:mr-0 lg:ml-auto">
                <div
                  className="bg-brand-cta-soft absolute top-[45%] right-0 bottom-0 left-[28%] rounded-[24px]"
                  aria-hidden="true"
                />

                {/* photo — fixed at 1190x1280, swaps to 2.jpg on hover */}
                <figure className="group/photo bg-neutral-light relative aspect-[1190/1280] w-full overflow-hidden rounded-[24px] shadow-[0_24px_60px_rgba(51,51,51,0.12)]">
                  <Image
                    src={solutionImg}
                    alt="Activ8 Asia outsourcing team in Sri Lanka"
                    fill
                    priority
                    sizes="(min-width: 1024px) 1190px, 100vw"
                    className="object-cover transition-opacity duration-500 ease-out group-hover/photo:opacity-0"
                  />
                  <Image
                    src={solutionImgHover}
                    alt="Activ8 Asia team delivering outsourcing services"
                    aria-hidden="true"
                    fill
                    sizes="(min-width: 1024px) 1190px, 100vw"
                    className="object-cover opacity-0 transition-opacity duration-500 ease-out group-hover/photo:opacity-100"
                  />
                </figure>

                {/* live support pill */}
                <div className="text-neutral-dark absolute top-4 right-8 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold shadow-[0_8px_24px_rgba(51,51,51,0.12)]">
                  <span className="relative flex size-2">
                    <span className="bg-brand-cta/60 absolute inset-0 animate-ping rounded-full" />
                    <span className="bg-brand-cta relative size-2 rounded-full" />
                  </span>
                  Live support 24/7
                </div>

                {/* practices card */}
                <div className="absolute bottom-[18%] -left-4 flex max-w-[300px] items-center gap-3 rounded-2xl bg-white/95 py-3 pr-6 pl-3 shadow-[0_20px_50px_rgba(127,68,159,0.18)] backdrop-blur md:-left-8">
                  <span className="bg-brand-secondary-dark flex size-11 shrink-0 items-center justify-center rounded-xl text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-5"
                      aria-hidden="true">
                      <path d="M12 3 3 7.5l9 4.5 9-4.5L12 3Z" />
                      <path d="m3 12 9 4.5 9-4.5" />
                      <path d="m3 16.5 9 4.5 9-4.5" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-neutral-dark text-base leading-tight font-bold">4 practices · 1 partner</p>
                    <p className="text-neutral-dark/55 text-[11px] leading-snug">
                      One delivery lead for everything you outsource
                    </p>
                  </div>
                </div>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionL1Section1;
