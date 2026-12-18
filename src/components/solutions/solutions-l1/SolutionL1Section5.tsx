import RevealAnimation from '@/components/animation/RevealAnimation';
import { getTestimonial, toQuote } from '@/data/testimonials';

// Featured client quote: src/data/testimonials.ts
const testimonial = toQuote(getTestimonial('dileep-udara-shyamantha'));

const proofStat: { value: string; label: string; note?: string } = {
  value: '8+',
  label: 'Projects onboarded in a year',
};

const initials = testimonial.name
  .split(' ')
  .map((n) => n[0])
  .join('')
  .slice(0, 2);

const SolutionL1Section5 = () => {
  return (
    <section className="dark:bg-background-6 bg-neutral-light py-14 md:py-20 lg:py-24" aria-labelledby="proof-heading">
      <div className="main-container">
        {/* heading */}
        <div className="mx-auto mb-10 max-w-[600px] text-center md:mb-12">
          <RevealAnimation delay={0.1}>
            <span className="bg-brand-secondary-100 text-brand-secondary-dark mb-5 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase">
              The proof
            </span>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h2
              id="proof-heading"
              className="dark:text-accent text-neutral-dark text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              Outsourcing results our partners can measure.
            </h2>
          </RevealAnimation>
        </div>

        {/* cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* testimonial */}
          <RevealAnimation delay={0.3}>
            <figure className="dark:bg-background-5 border-neutral-dark/6 flex h-full flex-col justify-between rounded-[24px] border bg-white p-7 shadow-[0_10px_30px_rgba(51,51,51,0.04)] md:col-span-7 md:p-9 dark:border-white/10">
              <div>
                <div className="mb-5 flex gap-1" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <svg key={i} viewBox="0 0 20 20" className="fill-brand-cta size-4" aria-hidden="true">
                      <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="dark:text-accent text-neutral-dark text-lg leading-snug font-medium md:text-[22px] md:leading-[1.4]">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-8 flex items-center gap-3">
                <span className="from-brand-secondary-dark to-brand-secondary flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white">
                  {initials}
                </span>
                <div>
                  <p className="dark:text-accent text-neutral-dark text-sm font-bold">{testimonial.name}</p>
                  <p className="dark:text-accent/55 text-neutral-dark/55 text-xs">{testimonial.role}</p>
                </div>
              </figcaption>
            </figure>
          </RevealAnimation>

          {/* stat card */}
          <RevealAnimation delay={0.4}>
            <div className="border-brand-cta/20 from-brand-cta-soft via-brand-cta-soft to-brand-cta-soft relative flex h-full flex-col justify-center overflow-hidden rounded-[24px] border bg-gradient-to-br p-7 md:col-span-5 md:p-9">
              <span
                className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-white/50 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <p className="text-neutral-dark text-[52px] leading-none font-extrabold tracking-[-0.04em] md:text-[64px]">
                  {proofStat.value}
                </p>
                <p className="text-brand-cta-dark mt-3 text-sm font-bold">{proofStat.label}</p>
                {proofStat.note && (
                  <p className="text-neutral-dark/55 mt-4 max-w-[300px] text-xs leading-relaxed">{proofStat.note}</p>
                )}
              </div>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default SolutionL1Section5;
