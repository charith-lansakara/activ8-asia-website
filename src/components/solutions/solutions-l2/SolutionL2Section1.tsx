import { IL2Hero, IL2Overview } from '@/interface/solutions';
import Image from 'next/image';
import Link from 'next/link';
import RevealAnimation from '../../animation/RevealAnimation';

interface Props {
  hero: IL2Hero;
  overview: IL2Overview;
}

/* shared image frame — keeps both images identical in size (1190x1280) */
const ImageFrame = ({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) => (
  <figure className="bg-neutral-light relative aspect-[1190/1280] w-full overflow-hidden rounded-[24px] shadow-[0_24px_60px_rgba(51,51,51,0.12)]">
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes="(min-width: 1024px) 1190px, 100vw"
      className="object-cover"
    />
  </figure>
);

const SolutionL2Section1 = ({ hero, overview }: Props) => {
  return (
    <section className="dark:bg-background-6 bg-neutral-light pt-[150px] pb-16 md:pb-24 xl:pt-[180px]">
      {/* ================= HERO ================= */}
      <div className="main-container">
        <div className="flex flex-col items-center gap-y-14 lg:flex-row lg:gap-x-10 xl:gap-x-14">
          {/* content */}
          <div className="w-full flex-1 text-center lg:text-left">
            <RevealAnimation delay={0.1}>
              <span className="bg-brand-cta text-neutral-dark mb-6 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase">
                {hero.badge}
              </span>
            </RevealAnimation>

            <RevealAnimation delay={0.2}>
              <h1 className="dark:text-accent text-neutral-dark mb-6 text-[42px] leading-[1.02] font-extrabold tracking-[-0.03em] md:text-[58px] xl:text-[68px]">
                {hero.heading.before}
                {hero.heading.highlight && (
                  <>
                    {' '}
                    <span className="from-brand-secondary-dark to-brand-secondary bg-gradient-to-r box-decoration-clone bg-clip-text pr-[0.15em] text-transparent italic">
                      {hero.heading.highlight}
                    </span>
                  </>
                )}
                {hero.heading.after}
              </h1>
            </RevealAnimation>

            <RevealAnimation delay={0.3}>
              <p className="dark:text-accent/60 text-neutral-dark/60 mx-auto mb-10 max-w-[460px] text-base leading-relaxed lg:mx-0">
                {hero.description}
              </p>
            </RevealAnimation>

            <RevealAnimation delay={0.4}>
              <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Link
                  href={hero.primaryCta.href}
                  className="group bg-neutral-dark inline-flex items-center gap-4 rounded-full py-2 pr-2 pl-6 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_12px_30px_rgba(51,51,51,0.25)]">
                  {hero.primaryCta.label}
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
                {hero.secondaryCta && (
                  <Link
                    href={hero.secondaryCta.href}
                    className="dark:text-accent border-neutral-dark/15 text-neutral-dark hover:border-neutral-dark/40 inline-flex items-center rounded-full border bg-white px-6 py-[15px] text-sm font-semibold transition-all duration-300 dark:border-white/20 dark:bg-transparent">
                    {hero.secondaryCta.label}
                  </Link>
                )}
              </div>
            </RevealAnimation>
          </div>

          {/* image */}
          <div className="w-full flex-1">
            <RevealAnimation delay={0.3} direction="right" offset={60}>
              <div className="relative mx-auto w-full max-w-[1190px] pt-4 pr-4 lg:mr-0 lg:ml-auto">
                {/* yellow offset block */}
                <div
                  className="bg-brand-cta-soft absolute top-0 right-0 h-3/4 w-2/3 rounded-[28px]"
                  aria-hidden="true"
                />

                <div className="relative">
                  <ImageFrame src={hero.image} alt={hero.alt} priority />
                </div>

                {hero.statCard && (
                  <div className="absolute -right-2 bottom-8 rounded-2xl bg-white/95 px-5 py-4 shadow-[0_20px_50px_rgba(51,51,51,0.15)] backdrop-blur md:-right-6">
                    <p className="text-neutral-dark text-2xl leading-none font-extrabold tracking-[-0.02em]">
                      {hero.statCard.value}
                    </p>
                    <p className="text-neutral-dark/55 mt-1.5 text-[11px]">{hero.statCard.label}</p>
                  </div>
                )}
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>

      {/* ================= OVERVIEW ================= */}
      <div className="main-container mt-20 md:mt-28">
        <div className="flex flex-col items-center gap-y-14 lg:flex-row lg:gap-x-14 xl:gap-x-20">
          {/* image */}
          <div className="order-2 w-full flex-1 lg:order-1">
            <RevealAnimation delay={0.2} direction="left" offset={60}>
              <div className="mx-auto w-full max-w-[1190px] pt-4 pr-4 lg:mr-auto lg:ml-0">
                <ImageFrame src={overview.image} alt={overview.alt} />
              </div>
            </RevealAnimation>
          </div>

          {/* content */}
          <div className="order-1 w-full flex-1 text-center lg:order-2 lg:text-left">
            <RevealAnimation delay={0.1}>
              <span className="bg-brand-secondary-100 text-brand-secondary-dark mb-5 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase">
                {overview.badge}
              </span>
            </RevealAnimation>

            <RevealAnimation delay={0.2}>
              <h2 className="dark:text-accent text-neutral-dark mb-5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.03em] md:text-[42px] xl:text-[48px]">
                {overview.heading}
              </h2>
            </RevealAnimation>

            <RevealAnimation delay={0.3}>
              <p className="dark:text-accent/60 text-neutral-dark/60 mx-auto mb-7 max-w-[520px] text-base leading-relaxed lg:mx-0">
                {overview.description}
              </p>
            </RevealAnimation>

            <ul className="mx-auto w-fit space-y-3.5 text-left lg:mx-0">
              {overview.points.map((point, i) => (
                <RevealAnimation key={point} delay={0.35 + i * 0.06}>
                  <li className="dark:text-accent/85 text-neutral-dark/85 flex items-center gap-3 text-[15px]">
                    <span
                      className="bg-brand-cta-soft text-brand-cta-dark flex size-5 shrink-0 items-center justify-center rounded-md"
                      aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none" className="size-3">
                        <path
                          d="M3.5 8.5l3 3 6-7"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    {point}
                  </li>
                </RevealAnimation>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionL2Section1;
