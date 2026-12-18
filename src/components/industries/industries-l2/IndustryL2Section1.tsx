import RevealAnimation from '@/components/animation/RevealAnimation';
import { Highlight, PillButton } from '@/components/industries/IndustryShared';
import { IIndustryL2Hero } from '@/interface/industries';
import Image from 'next/image';

interface Props {
  hero: IIndustryL2Hero;
}

/* Section 1: Hero (matches the Solutions L2 hero) */
const IndustryL2Section1 = ({ hero }: Props) => {
  return (
    <section
      className="dark:bg-background-6 bg-neutral-light pt-[150px] pb-16 md:pb-24 xl:pt-[180px]"
      aria-labelledby="industry-hero-heading">
      <div className="main-container">
        <div className="flex flex-col items-center gap-y-14 lg:flex-row lg:gap-x-10 xl:gap-x-14">
          {/* ---------- copy ---------- */}
          <div className="w-full flex-1 text-center lg:text-left">
            <RevealAnimation instant delay={0.1}>
              <h1
                id="industry-hero-heading"
                className="dark:text-accent text-neutral-dark mb-6 text-[42px] leading-[1.02] font-extrabold tracking-[-0.03em] md:text-[58px] xl:text-[68px]">
                {hero.heading.before}
                {hero.heading.highlight && (
                  <>
                    {' '}
                    <Highlight>{hero.heading.highlight}</Highlight>
                  </>
                )}
                {hero.heading.after}
              </h1>
            </RevealAnimation>

            <RevealAnimation instant delay={0.2}>
              <p className="dark:text-accent text-neutral-dark border-brand-cta mx-auto mb-5 max-w-[520px] border-l-2 pl-4 text-left text-base leading-relaxed font-medium md:text-lg lg:mx-0">
                {hero.lead}
              </p>
            </RevealAnimation>

            <RevealAnimation instant delay={0.3}>
              <p className="dark:text-accent/60 text-neutral-dark/60 mx-auto mb-10 max-w-[520px] text-base leading-relaxed lg:mx-0">
                {hero.description}
              </p>
            </RevealAnimation>

            <RevealAnimation instant delay={0.4}>
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <PillButton cta={hero.primaryCta} />
                {hero.secondaryCta && <PillButton cta={hero.secondaryCta} variant="secondary" />}
              </div>
            </RevealAnimation>
          </div>

          {/* ---------- image ---------- */}
          <div className="w-full flex-1">
            <RevealAnimation instant delay={0.3} direction="right" offset={60}>
              <div className="relative mx-auto w-full max-w-[1190px] pt-4 pr-4 lg:mr-0 lg:ml-auto">
                {/* soft offset block */}
                <div
                  className="bg-brand-cta-soft absolute top-0 right-0 h-3/4 w-2/3 rounded-[28px]"
                  aria-hidden="true"
                />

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

                {/* caption card */}
                {hero.caption && (
                  <div className="absolute -right-2 bottom-8 max-w-[300px] overflow-hidden rounded-2xl bg-white/95 px-5 py-4 text-left shadow-[0_20px_50px_rgba(51,51,51,0.15)] backdrop-blur md:-right-6">
                    <span
                      className="from-brand-secondary-dark to-brand-cta absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r"
                      aria-hidden="true"
                    />
                    <p className="text-neutral-dark text-sm leading-relaxed font-medium">{hero.caption}</p>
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

export default IndustryL2Section1;
