import RevealAnimation from '@/components/animation/RevealAnimation';
import { clientLogos, logoStyle } from '@/data/clientLogos';
import Image from 'next/image';

const Section13 = () => {
  return (
    <section
      className="dark:bg-background-6 bg-neutral-light relative overflow-hidden py-12 md:py-16 lg:py-20"
      aria-labelledby="trusted-by-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/10 pointer-events-none absolute top-1/2 -left-24 size-72 -translate-y-1/2 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute top-1/2 -right-24 size-72 -translate-y-1/2 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative">
        <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
          {/* heading */}
          <div className="mb-10 space-y-4 md:mb-12">
            <RevealAnimation delay={0.1}>
              <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase">
                <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                Our Clients
              </span>
            </RevealAnimation>
            <RevealAnimation delay={0.15}>
              <h2
                id="trusted-by-heading"
                className="text-secondary dark:text-accent text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                Trusted by Teams{' '}
                <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                  Worldwide
                </span>
              </h2>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <span
                className="from-brand-secondary-dark to-brand-cta mx-auto block h-1 w-16 rounded-full bg-gradient-to-r"
                aria-hidden="true"
              />
            </RevealAnimation>
          </div>

          {/* client logos */}
          <RevealAnimation delay={0.2}>
            <ul
              className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14"
              aria-label="Clients">
              {clientLogos.map((client) => (
                <li
                  key={client.id}
                  className="flex h-[calc(var(--logo-h)*0.8)] items-center md:h-[var(--logo-h)]"
                  style={logoStyle(client)}>
                  <Image
                    src={client.src}
                    alt={client.alt}
                    width={client.width}
                    height={client.height}
                    className="h-full w-auto max-w-[var(--logo-w)] object-contain opacity-80 transition-all duration-300 hover:scale-105 hover:opacity-100 hover:grayscale-0 dark:brightness-0 dark:invert dark:hover:brightness-100 dark:hover:invert-0"
                  />
                </li>
              ))}
            </ul>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default Section13;
