import RevealAnimation from '@/components/animation/RevealAnimation';

const AboutUsSection1 = () => {
  return (
    <section
      className="dark:bg-background-6 relative overflow-hidden bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="who-we-are-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/20 pointer-events-none absolute top-0 -left-24 size-80 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="mx-auto max-w-[820px] text-center">
          <RevealAnimation delay={0.1}>
            <h2
              id="who-we-are-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              Who Is Activ8 Asia?
            </h2>
          </RevealAnimation>

          <RevealAnimation delay={0.15}>
            <span
              className="from-brand-secondary-dark to-brand-cta mx-auto mb-7 block h-1 w-16 rounded-full bg-gradient-to-r"
              aria-hidden="true"
            />
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
              Activ8 Asia is a{' '}
              <span className="text-brand-secondary-dark font-semibold">
                Human-Centered CX and Business Process Transformation Partner
              </span>{' '}
              based in Colombo, Sri Lanka, providing customer experience, BPO, operational enablement and managed
              operations solutions. We help businesses across finance, healthcare, telecom, retail and other industries{' '}
              <span className="text-neutral-dark dark:text-accent font-semibold">
                improve customer experiences, streamline operations and scale efficiently.
              </span>
            </p>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection1;
