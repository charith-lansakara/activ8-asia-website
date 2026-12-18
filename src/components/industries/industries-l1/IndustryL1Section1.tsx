import RevealAnimation from '@/components/animation/RevealAnimation';
import { ArrowIcon, DotPattern, Eyebrow, Highlight, PillButton } from '@/components/industries/IndustryShared';
import { IIndustryHubCard, IIndustryL1Hero } from '@/interface/industries';
import Image from 'next/image';
import Link from 'next/link';

interface Props {
  hero: IIndustryL1Hero;
  cards: IIndustryHubCard[];
  /** total sub-industries, replaces "{count}" in the chips */
  count: number;
}

/* Section 1: Hero (dark) with the "Find your industry" card, built from the hub files */
const IndustryL1Section1 = ({ hero, cards, count }: Props) => {
  const chips = hero.chips.map((chip) => chip.replace('{count}', String(count)));

  return (
    <section
      className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative bg-gradient-to-br pt-[150px] pb-16 md:pb-24 xl:pt-[180px]"
      aria-labelledby="industries-hero-heading">
      {/* pattern + glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <DotPattern />
        <span className="bg-brand-secondary/30 absolute -top-24 -left-24 size-96 rounded-full blur-3xl" />
        <span className="bg-brand-cta/25 absolute -right-24 -bottom-24 size-96 rounded-full blur-3xl" />
      </div>

      <div className="main-container relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* ---------- copy ---------- */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <RevealAnimation instant delay={0.05}>
              <nav aria-label="Breadcrumb" className="mb-8">
                <ol className="flex items-center justify-center gap-2 text-sm lg:justify-start">
                  <li>
                    <Link href="/" className="text-white/60 transition-colors duration-300 hover:text-white">
                      Home
                    </Link>
                  </li>
                  <li className="text-white/50" aria-hidden="true">
                    ›
                  </li>
                  <li className="text-white/85" aria-current="page">
                    {hero.eyebrow}
                  </li>
                </ol>
              </nav>
            </RevealAnimation>

            <RevealAnimation instant delay={0.1}>
              <div>
                <Eyebrow onDark>{hero.eyebrow}</Eyebrow>
              </div>
            </RevealAnimation>

            <RevealAnimation instant delay={0.15}>
              <h1
                id="industries-hero-heading"
                className="mb-6 text-[42px] leading-[1.02] font-extrabold tracking-[-0.03em] text-white md:text-[58px] xl:text-[68px]">
                {hero.heading.before}
                {hero.heading.highlight && (
                  <>
                    {' '}
                    <Highlight onDark>{hero.heading.highlight}</Highlight>
                  </>
                )}
                {hero.heading.after}
              </h1>
            </RevealAnimation>

            <RevealAnimation instant delay={0.2}>
              <p className="mx-auto mb-4 max-w-[620px] text-base lg:mx-0 leading-relaxed font-medium text-white/85 md:text-lg">
                {hero.lead}
              </p>
            </RevealAnimation>

            <RevealAnimation instant delay={0.25}>
              <p className="mx-auto mb-8 max-w-[620px] text-base lg:mx-0 leading-relaxed text-white/60">{hero.description}</p>
            </RevealAnimation>

            <RevealAnimation instant delay={0.3}>
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <PillButton cta={hero.primaryCta} className="justify-center" />
                {hero.secondaryCta && <PillButton cta={hero.secondaryCta} variant="secondary" onDark />}
              </div>
            </RevealAnimation>

            {chips.length > 0 && (
              <RevealAnimation instant delay={0.35}>
                <ul className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start" aria-label="At a glance">
                  {chips.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
                      {chip}
                    </li>
                  ))}
                </ul>
              </RevealAnimation>
            )}
          </div>

          {/* ---------- finder card + image ---------- */}
          {cards.length > 0 && (
            <div className="lg:col-span-5">
              <RevealAnimation instant delay={0.3} direction="right" offset={60}>
                <nav
                  aria-label={hero.finder.title}
                  className="relative overflow-hidden rounded-[24px] bg-white p-5 shadow-[0_30px_80px_rgba(0,0,0,0.25)] md:p-6">
                  <span
                    className="from-brand-secondary-dark to-brand-cta absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
                    aria-hidden="true"
                  />
                  <p className="text-neutral-dark text-lg font-bold">{hero.finder.title}</p>
                  {hero.finder.description && (
                    <p className="text-neutral-dark/60 mb-4 text-sm">{hero.finder.description}</p>
                  )}

                  <ul className="space-y-2.5">
                    {cards.map((card) => (
                      <li key={card.slug}>
                        <Link
                          href={card.href}
                          className="group border-brand-secondary-200 hover:border-brand-secondary-dark hover:bg-brand-secondary-50 flex items-center gap-3 rounded-2xl border px-4 py-3 transition-all duration-300">
                          <span className="min-w-0 flex-1">
                            <span className="text-brand-primary group-hover:text-brand-secondary-dark block text-[15px] leading-snug font-bold transition-colors duration-300">
                              {card.title}
                            </span>
                            <span className="text-neutral-dark/60 mt-0.5 block text-xs leading-snug">
                              {card.links.map((link) => link.title).join(' · ')}
                            </span>
                          </span>
                          <span className="text-brand-cta shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                            <ArrowIcon />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {/* hero image: 1190x1280 file, shown as a landscape crop here */}
                  <figure className="bg-brand-secondary-50 relative mt-4 aspect-video w-full overflow-hidden rounded-2xl">
                    <Image
                      src={hero.image}
                      alt={hero.alt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 480px, 100vw"
                      className="object-cover"
                    />
                  </figure>
                </nav>
              </RevealAnimation>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default IndustryL1Section1;
