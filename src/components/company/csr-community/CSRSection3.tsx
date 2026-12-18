import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';
import { cn } from '@/utils/cn';
import { getCsrCards } from '@/utils/csr';
import CSRStoriesGrid from './CSRStoriesGrid';

/* Section 3: CSR projects (cards come from src/data/csr/*.md) */
const CSRSection3 = ({ className }: { className?: string }) => {
  const cards = getCsrCards();

  return (
    <section
      id="csr-initiatives"
      className={cn('dark:bg-background-6 relative scroll-mt-24 bg-white py-16 md:py-20 lg:py-24', className)}
      aria-labelledby="csr-initiatives-heading">
      {/* soft glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="bg-brand-secondary/15 absolute top-20 -left-32 size-96 rounded-full blur-3xl" />
        <span className="bg-brand-cta/10 absolute -right-32 bottom-20 size-96 rounded-full blur-3xl" />
      </div>

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto mb-12 max-w-[820px] text-center md:mb-16">
          <RevealAnimation delay={0.1}>
            <h2
              id="csr-initiatives-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              CSR Projects in Sri Lanka{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Making a Difference
              </span>
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.15}>
            <span
              className="from-brand-secondary-dark to-brand-cta mx-auto block h-1 w-16 rounded-full bg-gradient-to-r"
              aria-hidden="true"
            />
          </RevealAnimation>
        </div>

        {cards.length > 0 && <CSRStoriesGrid cards={cards} />}

        {/* CTA */}
        <RevealAnimation delay={0.3}>
          <div className="mt-12 text-center md:mt-16">
            <LinkButton
              href="/contact-us"
              btnClass="btn-lg-v2 border-0 !bg-brand-secondary-dark !text-white hover:!bg-brand-primary">
              Speak With Our Team
            </LinkButton>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

CSRSection3.displayName = 'CSRSection3';
export default CSRSection3;
