import RevealAnimation from '@/components/animation/RevealAnimation';
import { clientLogos, logoStyle } from '@/data/clientLogos';
import Image from 'next/image';

const SolutionL1Section6 = () => {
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
          {/* label with accent lines */}
          <RevealAnimation delay={0.1}>
            <div className="mb-8 flex items-center gap-4">
              <span
                className="to-brand-secondary h-px w-10 bg-gradient-to-r from-transparent md:w-16"
                aria-hidden="true"
              />
              <h2
                id="trusted-by-heading"
                className="dark:text-accent/60 text-neutral-dark/60 text-xs font-semibold tracking-[0.22em] uppercase md:text-sm">
                Trusted by teams worldwide
              </h2>
              <span className="to-brand-cta h-px w-10 bg-gradient-to-l from-transparent md:w-16" aria-hidden="true" />
            </div>
          </RevealAnimation>

          {/* client logos */}
          <RevealAnimation delay={0.2}>
            <ul
              className="mb-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14"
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

export default SolutionL1Section6;
