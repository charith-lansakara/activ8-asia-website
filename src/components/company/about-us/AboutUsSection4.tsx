import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import { ReactNode } from 'react';

const iconPaths: Record<string, ReactNode> = {
  innovation: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
    </>
  ),
  integrity: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6L12 3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  success: (
    <>
      <path d="M4 4v16h16" />
      <path d="M7 15l4-4 3 3 5-6" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1" />
      <path d="M16 4.5a3.5 3.5 0 0 1 0 7" />
      <path d="M18.5 14.5a6.5 6.5 0 0 1 3 5.5" />
    </>
  ),
};

const Icon = ({ name, className }: { name: string; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true">
    {iconPaths[name]}
  </svg>
);

const values = [
  {
    icon: 'innovation',
    title: 'Innovation',
    text: 'We look for smarter ways to work, from CRM and analytics to automated workflows.',
  },
  {
    icon: 'integrity',
    title: 'Integrity',
    text: 'Clear communication, honest reporting and regular quality audits.',
  },
  {
    icon: 'success',
    title: 'Client Success',
    text: 'Your growth is how we measure ours.',
  },
  {
    icon: 'people',
    title: 'People First',
    text: 'Happy, skilled teams create happy customers.',
  },
];

/* alternate purple / CTA accents, matching the timeline section */
const isCta = (index: number) => index % 2 === 1;

const AboutUsSection4 = () => {
  return (
    <section
      className="bg-ns-ivory dark:bg-background-6 relative overflow-hidden py-16 md:py-20 lg:py-24"
      aria-labelledby="our-values-heading">
      {/* soft decorative glows */}
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -top-32 -right-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative">
        <RevealAnimation delay={0.1}>
          <h2
            id="our-values-heading"
            className="dark:text-accent text-neutral-dark mx-auto mb-10 max-w-[760px] text-center text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:mb-14 md:text-[44px] xl:text-[52px]">
            The Values That{' '}
            <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
              Activate
            </span>{' '}
            Everything We Do
          </h2>
        </RevealAnimation>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {values.map((value, index) => (
            <li key={value.title}>
              <RevealAnimation delay={0.2 + index * 0.08} className="h-full">
                <article
                  className={cn(
                    'group dark:bg-background-5 relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-[24px] border bg-white p-7 transition-all duration-500 hover:-translate-y-2 dark:border-white/10',
                    isCta(index)
                      ? 'border-brand-cta/15 hover:border-brand-cta/40 hover:shadow-[0_24px_60px_rgba(252,71,71,0.15)]'
                      : 'border-brand-secondary-200 hover:border-brand-secondary/50 hover:shadow-[0_24px_60px_rgba(127,68,159,0.18)]',
                  )}>
                  {/* top accent bar */}
                  <span
                    className={cn(
                      'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
                      isCta(index) ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                    )}
                    aria-hidden="true"
                  />

                  {/* hover wash */}
                  <span
                    className={cn(
                      'pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100',
                      isCta(index) ? 'from-brand-cta/[0.06]' : 'from-brand-secondary/[0.08]',
                    )}
                    aria-hidden="true"
                  />

                  {/* large watermark icon */}
                  <Icon
                    name={value.icon}
                    className={cn(
                      'pointer-events-none absolute -right-6 -bottom-6 size-36 opacity-[0.06] transition-all duration-500 group-hover:-rotate-6 group-hover:opacity-[0.12]',
                      isCta(index) ? 'text-brand-cta' : 'text-brand-secondary-dark',
                    )}
                  />

                  <div className="relative z-10 flex h-full flex-col">
                    {/* icon tile */}
                    <span
                      className={cn(
                        'mb-6 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-[0_10px_24px_rgba(57,24,74,0.20)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6',
                        isCta(index)
                          ? 'from-brand-cta to-brand-cta-dark'
                          : 'from-brand-secondary to-brand-secondary-dark',
                      )}>
                      <Icon name={value.icon} className="size-6" />
                    </span>

                    <h3 className="dark:text-accent text-neutral-dark mb-3 text-xl font-bold tracking-[-0.01em]">
                      {value.title}
                    </h3>
                    <p className="dark:text-accent/70 text-neutral-dark/70 leading-relaxed">{value.text}</p>

                    {/* bottom accent that grows on hover */}
                    <span
                      className={cn(
                        'mt-auto block h-[3px] w-10 rounded-full pt-0 transition-all duration-500 group-hover:w-20',
                        isCta(index) ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                      )}
                      aria-hidden="true"
                    />
                  </div>
                </article>
              </RevealAnimation>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AboutUsSection4;
