import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';
import LifeAtActiv8AsiaHeroVideoBackground from './LifeAtActiv8AsiaHeroVideoBackground';

const LifeAtActiv8AsiaHero = () => {
  return (
    <section
      className="lp:pt-[220px] bg-brand-primary-900 relative isolate overflow-hidden pt-[150px] pb-24 lg:pb-32"
      aria-labelledby="life-hero-heading">
      {/* Video background, forced to cover the full hero height */}
      <div
        className="absolute inset-0 -z-10 [&_img]:!h-full [&_img]:!object-cover [&_video]:!h-full [&_video]:!w-full [&_video]:!object-cover [&>*]:!absolute [&>*]:!inset-0 [&>*]:!h-full [&>*]:!w-full"
        aria-hidden="true">
        <LifeAtActiv8AsiaHeroVideoBackground />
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
        <div className="mx-auto max-w-[760px] space-y-8 text-center lg:mx-0 lg:space-y-10 lg:text-left">
          <div className="space-y-5">
            {/* heading */}
            <RevealAnimation instant delay={0.1}>
              <h1
                id="life-hero-heading"
                className="text-neutral-white lg:text-heading-1 text-heading-3 leading-[105%] font-bold">
                Life at Activ8 Asia:
                <br />
                Where Careers Get{' '}
                <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                  Activated
                </span>
              </h1>
            </RevealAnimation>

            {/* description */}
            <RevealAnimation instant delay={0.2}>
              <p className="text-neutral-white/80 mx-auto max-w-[620px] lg:mx-0">
                We call it an innovative playground where creativity knows no bounds. Here you&apos;ll learn fast, grow
                faster and celebrate every win with a team that feels like family.
              </p>
            </RevealAnimation>
          </div>

          {/* buttons */}
          <div
            className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
            aria-label="Call to action buttons">
            <RevealAnimation instant delay={0.3} direction="left" offset={50}>
              <div className="flex w-full justify-center sm:w-auto">
                <LinkButton
                  href="/company/careers/"
                  btnClass="btn-lg-v2 lg:btn-xl-v2 border-0 !bg-brand-cta !text-white hover:!bg-brand-cta-hover shadow-[0_14px_35px_rgba(252,71,71,0.35)]">
                  View Open Roles
                </LinkButton>
              </div>
            </RevealAnimation>
            <RevealAnimation instant delay={0.4} direction="left" offset={50}>
              <div className="flex w-full justify-center sm:w-auto">
                <LinkButton
                  href="/company/leadership-team/"
                  btnClass="btn-lg-v2 lg:btn-xl-v2 !bg-white/10 !text-neutral-white border border-white/40 backdrop-blur hover:!bg-white/20">
                  Meet the Team
                </LinkButton>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LifeAtActiv8AsiaHero;
