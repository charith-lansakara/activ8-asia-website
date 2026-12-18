import SolutionIcon from '@/components/solutions/SolutionIcon';
import { IL3Hero } from '@/interface/solutions';
import Image from 'next/image';
import Link from 'next/link';
import RevealAnimation from '../../animation/RevealAnimation';

interface Props {
  hero: IL3Hero;
}

const SolutionL3Section1 = ({ hero }: Props) => {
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
                {hero.badge}
              </span>
            </RevealAnimation>

            <RevealAnimation delay={0.2}>
              <h1
                id="solution-hero-heading"
                className="dark:text-accent text-neutral-dark mb-6 text-[44px] leading-[1.02] font-extrabold tracking-[-0.03em] md:text-[64px] xl:text-[76px]">
                {hero.heading.before}
                {hero.heading.highlight && (
                  <>
                    {' '}
                    <span className="from-brand-secondary-dark to-brand-secondary bg-gradient-to-r box-decoration-clone bg-clip-text pr-[0.14em] text-transparent italic">
                      {hero.heading.highlight}
                    </span>
                  </>
                )}
                {hero.heading.after}
              </h1>
            </RevealAnimation>

            <RevealAnimation delay={0.3}>
              <p className="dark:text-accent/60 text-neutral-dark/60 mx-auto mb-10 max-w-[440px] text-base leading-relaxed md:text-lg lg:mx-0">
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

          {/* ---------- RIGHT: image + floating cards ---------- */}
          <div className="w-full flex-1">
            <RevealAnimation delay={0.3} direction="right" offset={60}>
              <div className="relative mx-auto w-full max-w-[1190px] pr-4 pb-10 lg:mr-0 lg:ml-auto">
                {/* yellow offset block */}
                <div
                  className="bg-brand-cta-soft absolute top-[45%] right-0 bottom-0 left-[28%] rounded-[24px]"
                  aria-hidden="true"
                />

                {/* photo — fixed at 1190x1280 */}
                <figure className="bg-neutral-light relative aspect-[1190/1280] w-full overflow-hidden rounded-[24px] shadow-[0_24px_60px_rgba(51,51,51,0.12)]">
                  <Image
                    src={hero.image}
                    alt={hero.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 1190px, 100vw"
                    className="object-cover"
                  />
                </figure>

                {/* floating stat card */}
                {hero.floatingStat && (
                  <div className="absolute right-0 bottom-[14%] flex items-center gap-3 rounded-2xl bg-white/95 py-3 pr-6 pl-3 shadow-[0_20px_50px_rgba(127,68,159,0.18)] backdrop-blur md:-right-6">
                    <span className="bg-brand-secondary-dark flex size-11 items-center justify-center rounded-xl text-white">
                      <SolutionIcon name={hero.floatingStat.icon ?? 'phone'} />
                    </span>
                    <div>
                      <p className="text-neutral-dark text-base leading-tight font-bold">{hero.floatingStat.value}</p>
                      <p className="text-neutral-dark/55 text-[11px]">{hero.floatingStat.label}</p>
                    </div>
                  </div>
                )}
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionL3Section1;