import RevealAnimation from '../animation/RevealAnimation';
import LastUpdatedDate from '../shared/LastUpdatedDate';

const PrivacyHero = () => {
  return (
    <section
      className="dark:bg-background-6 bg-neutral-light relative overflow-hidden pt-[150px] pb-12 md:pb-16 xl:pt-[180px] xl:pb-20"
      aria-labelledby="privacy-hero-heading">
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
            <span className="bg-brand-cta text-neutral-dark mb-6 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase">
              Legal
            </span>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <h1
              id="privacy-hero-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[56px] xl:text-[64px]">
              Privacy Policy for{' '}
              <span className="from-brand-secondary-dark to-brand-secondary -mr-[0.12em] inline-block bg-gradient-to-r bg-clip-text pr-[0.12em] whitespace-nowrap text-transparent italic">
                Activ8 Asia
              </span>
            </h1>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <p className="dark:text-accent/70 border-brand-secondary-200 text-neutral-dark/70 mb-8 inline-flex items-center rounded-full border bg-white px-4 py-1.5 text-sm font-semibold dark:border-white/10 dark:bg-white/5">
              Last updated: <LastUpdatedDate />
            </p>
          </RevealAnimation>

          <RevealAnimation delay={0.4}>
            <p className="dark:text-accent/60 text-neutral-dark/60 mx-auto max-w-[720px] text-base leading-relaxed md:text-lg">
              At Activ8 Asia (Pvt) Ltd., we are committed to protecting your privacy and ensuring that your personal
              information is handled responsibly and transparently. This Privacy Policy explains how we collect, use,
              and safeguard your data when you visit our website or use our services.
            </p>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

PrivacyHero.displayName = 'PrivacyHero';
export default PrivacyHero;
