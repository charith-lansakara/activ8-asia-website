import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import Link from 'next/link';

const GLOBAL_PRESENCE = '/company/global-presence/';

const locations = [
  { id: 'colombo', city: 'Colombo 04', country: 'Sri Lanka', code: 'LK' },
  { id: 'kurunegala', city: 'Kurunegala', country: 'Sri Lanka', code: 'LK' },
  { id: 'london', city: 'London', country: 'United Kingdom', code: 'UK' },
  { id: 'melbourne', city: 'Melbourne', country: 'Australia', code: 'AU' },
];

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-6" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
    <path
      d="M3 8h10M9 4l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LifeAtActiv8AsiaSection6 = () => {
  return (
    <section
      className="dark:bg-background-6 bg-ns-ivory relative overflow-hidden py-16 md:py-20 lg:py-24"
      aria-labelledby="where-you-work-heading">
      {/* soft decorative glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute -top-32 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto mb-12 max-w-[820px] text-center md:mb-14">
          <RevealAnimation delay={0.1}>
            <h2
              id="where-you-work-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              Find Your Place in{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Our Team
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

        {/* locations */}
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6" aria-label="Our office locations">
          {locations.map((loc, index) => {
            const cta = isCta(index);
            return (
              <li key={loc.id}>
                <RevealAnimation delay={0.2 + index * 0.08} className="h-full">
                  <Link
                    href={`${GLOBAL_PRESENCE}#office-${loc.id}`}
                    className={cn(
                      'group dark:bg-background-5 relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white p-7 transition-all duration-300 hover:-translate-y-1 dark:border-white/10',
                      cta
                        ? 'border-brand-cta/15 hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
                        : 'border-brand-secondary-200 hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
                    )}>
                    {/* top accent bar */}
                    <span
                      className={cn(
                        'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
                        cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                      )}
                      aria-hidden="true"
                    />
                    {/* watermark country code */}
                    <span
                      className={cn(
                        'pointer-events-none absolute -right-2 -bottom-6 text-[96px] leading-none font-extrabold select-none',
                        cta ? 'text-brand-cta/[0.06]' : 'text-brand-secondary-dark/[0.06]',
                      )}
                      aria-hidden="true">
                      {loc.code}
                    </span>

                    <div className="relative z-10 flex h-full flex-col">
                      <span
                        className={cn(
                          'mb-8 flex size-14 items-center justify-center rounded-2xl transition-colors duration-300 group-hover:text-white',
                          cta
                            ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
                            : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
                        )}>
                        <PinIcon />
                      </span>

                      <h3 className="dark:text-accent text-neutral-dark text-2xl font-bold">{loc.city}</h3>
                      <p className="dark:text-accent/60 text-neutral-dark/60 mb-8">{loc.country}</p>

                      <span
                        className={cn(
                          'mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3',
                          cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                        )}>
                        View office
                        <ArrowIcon />
                      </span>
                    </div>
                  </Link>
                </RevealAnimation>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

LifeAtActiv8AsiaSection6.displayName = 'LifeAtActiv8AsiaSection6';
export default LifeAtActiv8AsiaSection6;
