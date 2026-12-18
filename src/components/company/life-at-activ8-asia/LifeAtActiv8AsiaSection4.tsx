import RevealAnimation from '@/components/animation/RevealAnimation';
import { getLifeCards } from '@/utils/life';
import LifeStoriesGrid from './LifeStoriesGrid';

/* Section 4: celebrations (cards come from src/data/life-at-activ8-asia/*.md) */
const LifeAtActiv8AsiaSection4 = () => {
  const cards = getLifeCards();

  return (
    <section
      id="life-moments"
      className="bg-ns-ivory dark:bg-background-6 relative scroll-mt-24 py-16 md:py-20 lg:py-24"
      aria-labelledby="celebration-wall-heading">
      {/* soft decorative glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="bg-brand-cta/10 absolute -top-32 -right-32 size-96 rounded-full blur-3xl" />
        <span className="bg-brand-secondary/15 absolute -bottom-32 -left-32 size-96 rounded-full blur-3xl" />
      </div>

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto mb-12 max-w-[820px] text-center md:mb-16">
          <RevealAnimation delay={0.1}>
            <h2
              id="celebration-wall-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              We Celebrate{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Every Culture, Every Milestone
              </span>
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.15}>
            <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
              Our calendar is full of reasons to come together. Recent highlights include:
            </p>
          </RevealAnimation>
        </div>

        {cards.length > 0 && <LifeStoriesGrid cards={cards} />}
      </div>
    </section>
  );
};

LifeAtActiv8AsiaSection4.displayName = 'LifeAtActiv8AsiaSection4';
export default LifeAtActiv8AsiaSection4;
