import RevealAnimation from '@/components/animation/RevealAnimation';
import SolutionIcon from '@/components/solutions/SolutionIcon';
import { IL2Outcomes } from '@/interface/solutions';

interface Props {
  outcomes: IL2Outcomes;
}

const SolutionL2Section4 = ({ outcomes }: Props) => {
  return (
    <section
      className="dark:bg-background-6 bg-neutral-light py-14 md:py-20 lg:py-24"
      aria-labelledby="outcomes-heading">
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="from-brand-primary-700 via-brand-primary to-brand-secondary-dark relative overflow-hidden rounded-[32px] bg-gradient-to-br px-7 py-12 md:px-12 md:py-14 lg:px-14 lg:py-16">
            {/* decoration */}
            <span
              className="bg-neutral-dark/40 pointer-events-none absolute -top-24 -left-24 size-80 rounded-full blur-3xl"
              aria-hidden="true"
            />
            <span
              className="bg-brand-secondary/40 pointer-events-none absolute -right-20 -bottom-24 size-80 rounded-full blur-3xl"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '22px 22px',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="mx-auto mb-10 max-w-[640px] text-center md:mb-12 lg:mx-0 lg:text-left">
                {outcomes.badge && (
                  <span className="bg-brand-cta text-neutral-dark mb-5 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase">
                    {outcomes.badge}
                  </span>
                )}
                <h2
                  id="outcomes-heading"
                  className="text-[32px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white md:text-[42px] xl:text-[48px]">
                  {outcomes.heading}
                </h2>
                {outcomes.description && (
                  <p className="mt-4 text-base leading-relaxed text-white/70">{outcomes.description}</p>
                )}
              </div>

              <ul className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
                {outcomes.items.map((item, index) => (
                  <RevealAnimation key={item.title} delay={0.2 + index * 0.1}>
                    <li className="group text-center md:text-left">
                      <span className="text-brand-cta group-hover:bg-brand-cta group-hover:text-neutral-dark mx-auto mb-5 flex size-11 items-center justify-center rounded-xl md:mx-0 border border-white/10 bg-white/10 backdrop-blur transition-all duration-300">
                        <SolutionIcon name={item.icon} />
                      </span>
                      <h3 className="mb-2 text-lg font-bold tracking-[-0.01em] text-white md:text-xl">{item.title}</h3>
                      <p className="mx-auto max-w-[320px] text-sm leading-relaxed text-white/70 md:mx-0">{item.description}</p>
                    </li>
                  </RevealAnimation>
                ))}
              </ul>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default SolutionL2Section4;
