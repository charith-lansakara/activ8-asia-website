import RevealAnimation from '@/components/animation/RevealAnimation';
import GlossaryHeroVideoBackground from './GlossaryHeroVideoBackground';

const GlossaryHero = () => {
  return (
    <section
      className="lp:pt-[220px] bg-brand-primary-900 relative isolate overflow-hidden pt-[150px] pb-24 lg:pb-32"
      aria-labelledby="glossary-hero-heading">
      {/* Video background, forced to cover the full hero height */}
      <div
        className="absolute inset-0 -z-10 [&_img]:!h-full [&_img]:!object-cover [&_video]:!h-full [&_video]:!w-full [&_video]:!object-cover [&>*]:!absolute [&>*]:!inset-0 [&>*]:!h-full [&>*]:!w-full"
        aria-hidden="true">
        <GlossaryHeroVideoBackground />
      </div>

      {/* readability overlay: mostly neutral dark, light on purple */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/50 via-45% to-black/35 xl:via-black/40 xl:via-50% xl:to-transparent"
        aria-hidden="true"
      />
      {/* subtle brand tint */}
      <div
        className="from-brand-primary-900/30 pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r via-transparent to-transparent"
        aria-hidden="true"
      />
      {/* soft top shade for the navbar area */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-black/45 to-transparent"
        aria-hidden="true"
      />
      {/* bottom fade */}
      <div
        className="to-brand-primary-900 pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="mx-auto max-w-[760px] space-y-5 text-center lg:mx-0 lg:text-left">
          {/* heading */}
          <RevealAnimation instant delay={0.1}>
            <h1
              id="glossary-hero-heading"
              className="text-neutral-white lg:text-heading-1 text-heading-3 leading-[105%] font-bold">
              BPO and Customer Experience{' '}
              <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                Glossary
              </span>
            </h1>
          </RevealAnimation>

          {/* description */}
          <RevealAnimation instant delay={0.2}>
            <p className="text-neutral-white/80 mx-auto max-w-[640px] lg:mx-0">
              Outsourcing comes with a lot of jargon. This glossary explains the terms you will see across our website,
              in proposals and in performance reports, in plain, simple language. Use it to get up to speed quickly,
              compare providers with confidence and ask the right questions.
            </p>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default GlossaryHero;
