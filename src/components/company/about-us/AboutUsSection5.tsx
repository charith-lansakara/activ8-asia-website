import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';
import { cn } from '@/utils/cn';

const reasons = [
  {
    title: 'Scale Without the Complexity',
    text: 'Flexible teams that can grow with your workload and business needs.',
  },
  {
    title: 'One Point of Contact',
    text: 'Client-centric delivery with clear communication and a dedicated contact.',
  },
  {
    title: 'Quality You Can Measure',
    text: 'Regular audits, QA checks and performance monitoring to maintain service standards.',
  },
  {
    title: 'Technology-Enabled Operations',
    text: 'CRM systems, data analytics and automated workflows built into day-to-day delivery.',
  },
  {
    title: 'Local Expertise, Global Reach',
    text: 'Operational support from Sri Lanka, with a growing presence across the UK and Australia.',
  },
];

/* alternate purple / CTA accents, matching the other About sections */
const isCta = (index: number) => index % 2 === 1;

const AboutUsSection5 = () => {
  return (
    <section className="dark:bg-background-6 bg-white py-16 md:py-20 lg:py-24" aria-labelledby="why-choose-heading">
      <div className="main-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* ---------- LEFT: heading panel ---------- */}
          <div className="lg:col-span-5">
            <RevealAnimation delay={0.1} className="lg:sticky lg:top-28">
              <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-[28px] bg-gradient-to-br p-8 md:p-10">
                {/* decorative glows */}
                <span
                  className="bg-brand-cta/25 pointer-events-none absolute -right-20 -bottom-20 size-64 rounded-full blur-3xl"
                  aria-hidden="true"
                />
                <span
                  className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-16 size-56 rounded-full blur-3xl"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                    backgroundSize: '22px 22px',
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 text-center lg:text-left">
                  <h2
                    id="why-choose-heading"
                    className="mb-5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.03em] text-white md:text-[40px] xl:text-[46px]">
                    Why Businesses Choose{' '}
                    <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                      Activ8 Asia
                    </span>{' '}
                    for Outsourcing
                  </h2>
                  <p className="mb-8 text-base leading-relaxed text-white/75 md:text-lg">
                    Businesses choose Activ8 Asia for scalable outsourcing, accountable delivery and technology-enabled
                    operations that help them improve efficiency without losing control.
                  </p>
                  <LinkButton
                    href="/contact-us"
                    btnClass="btn-lg-v2 border-0 !bg-brand-cta !text-white hover:!bg-brand-cta-hover">
                    Request a Consultation
                  </LinkButton>
                </div>
              </div>
            </RevealAnimation>
          </div>

          {/* ---------- RIGHT: reasons list ---------- */}
          <ol className="space-y-4 lg:col-span-7">
            {reasons.map((reason, index) => (
              <li key={reason.title}>
                <RevealAnimation delay={0.2 + index * 0.08} direction="right" offset={40}>
                  <article
                    className={cn(
                      'group dark:bg-background-5 relative flex items-start gap-5 overflow-hidden rounded-[22px] border bg-white p-6 transition-all duration-500 hover:-translate-y-1 md:gap-6 md:p-7 dark:border-white/10',
                      isCta(index)
                        ? 'border-brand-cta/15 hover:border-brand-cta/40 hover:shadow-[0_20px_50px_rgba(252,71,71,0.12)]'
                        : 'border-brand-secondary-200 hover:border-brand-secondary/50 hover:shadow-[0_20px_50px_rgba(127,68,159,0.15)]',
                    )}>
                    {/* left accent bar that grows on hover */}
                    <span
                      className={cn(
                        'absolute inset-y-0 left-0 w-1 origin-top scale-y-0 transition-transform duration-500 group-hover:scale-y-100',
                        isCta(index) ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                      )}
                      aria-hidden="true"
                    />

                    {/* number */}
                    <span
                      className={cn(
                        'flex size-12 shrink-0 items-center justify-center rounded-2xl text-base font-extrabold transition-all duration-500 group-hover:scale-110',
                        isCta(index)
                          ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta group-hover:text-white'
                          : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark group-hover:text-white',
                      )}>
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div>
                      <h3 className="dark:text-accent text-neutral-dark mb-1.5 text-lg font-bold tracking-[-0.01em] md:text-xl">
                        {reason.title}
                      </h3>
                      <p className="dark:text-accent/70 text-neutral-dark/70 leading-relaxed">{reason.text}</p>
                    </div>
                  </article>
                </RevealAnimation>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection5;
