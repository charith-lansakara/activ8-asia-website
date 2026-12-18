import { IL2Process } from '@/interface/solutions';
import RevealAnimation from '../../animation/RevealAnimation';

interface Props {
  process: IL2Process;
}

const SolutionL3Section5 = ({ process }: Props) => {
  return (
    <section
      className="dark:bg-background-6 bg-neutral-light py-14 md:py-20 lg:py-24"
      aria-labelledby="how-it-works-heading">
      <div className="main-container">
        {/* heading */}
        <div className="mx-auto mb-10 max-w-[560px] text-center md:mb-12 lg:mx-0 lg:text-left">
          <RevealAnimation delay={0.1}>
            <span className="bg-brand-secondary-100 text-brand-secondary-dark mb-5 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase">
              {process.badge}
            </span>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h2
              id="how-it-works-heading"
              className="dark:text-accent text-neutral-dark text-[32px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[42px] xl:text-[48px]">
              {process.heading}
            </h2>
          </RevealAnimation>
        </div>

        {/* steps */}
        <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* connector line (desktop) */}
          <span
            className="border-brand-cta/40 pointer-events-none absolute top-[52px] right-[12%] left-[12%] hidden h-px border-t border-dashed lg:block"
            aria-hidden="true"
          />

          {process.steps.map((step, index) => (
            <RevealAnimation key={step.title} delay={0.3 + index * 0.08}>
              <li className="group dark:bg-background-5 border-neutral-dark/6 hover:border-brand-cta/40 relative flex h-full flex-col rounded-[22px] border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(252,71,71,0.14)] md:p-7 dark:border-white/10">
                <span className="bg-brand-cta-soft text-brand-cta-dark group-hover:bg-brand-cta group-hover:text-neutral-dark mb-5 flex size-11 items-center justify-center rounded-xl text-base font-extrabold transition-all duration-300">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="dark:text-accent text-neutral-dark mb-2 text-lg font-bold tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="dark:text-accent/60 text-neutral-dark/60 text-sm leading-relaxed">{step.description}</p>
              </li>
            </RevealAnimation>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default SolutionL3Section5;
