import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import OfficeImageSlider from './OfficeImageSlider';

interface Office {
  id: string;
  city: string;
  location: string;
  countryCode: string;
  role: string;
  copy: string;
  images: string[]; // ⚠ replace with the actual photo paths. 2+ images = slideshow
  address: string; // ⚠ CLIENT TO CONFIRM
  phone: string; // ⚠ CLIENT TO CONFIRM
  isHq?: boolean;
}

const offices: Office[] = [
  {
    id: 'colombo',
    city: 'Colombo 04',
    location: 'Sri Lanka',
    countryCode: 'LK',
    role: 'Head office & main delivery centre',
    copy: 'The heart of Activ8 Asia, where most of our CX, BPO and support teams work.',
    images: [
      '/images/global-presence/colombo/1.jpg',
      '/images/global-presence/colombo/2.jpg',
      '/images/global-presence/colombo/3.jpg',
    ],
    address: 'Street address, Colombo 04, Sri Lanka',
    phone: '+94 00 000 0000',
    isHq: true,
  },
  {
    id: 'kurunegala',
    city: 'Kurunegala',
    location: 'Sri Lanka',
    countryCode: 'LK',
    role: 'Delivery centre',
    copy: 'Bringing world-class BPO jobs and skills beyond Colombo.',
    images: [
      '/images/global-presence/kurunegala/1.jpg',
      '/images/global-presence/kurunegala/2.jpg',
      '/images/global-presence/kurunegala/3.jpg',
    ],
    address: 'Street address, Kurunegala, Sri Lanka',
    phone: '+94 00 000 0000',
  },
  {
    id: 'london',
    city: 'East Ham, London',
    location: 'United Kingdom',
    countryCode: 'UK',
    role: 'Client office: UK & Europe',
    copy: 'Local support for UK businesses, with Sri Lanka delivery behind it.',
    images: ['/images/global-presence/london/1.jpg'],
    address: 'Street address, East Ham, London, UK',
    phone: '+44 0000 000000',
  },
  {
    id: 'melbourne',
    city: 'Melbourne, Victoria',
    location: 'Australia',
    countryCode: 'AU',
    role: 'Client office: Australia & NZ',
    copy: 'Close to our Australian clients, with near same-day time-zone overlap.',
    images: ['/images/global-presence/melbourne/1.jpg'],
    address: 'Street address, Melbourne, Victoria, Australia',
    phone: '+61 0 0000 0000',
  },
];

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4" aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);

const GlobalPresenceSection1 = () => {
  return (
    <section
      id="our-offices"
      className="dark:bg-background-6 relative overflow-hidden bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="our-offices-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-20 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-20 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto mb-12 max-w-[820px] text-center md:mb-16">
          <RevealAnimation delay={0.1}>
            <h2
              id="our-offices-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              Where to{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Find Us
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

        {/* office cards */}
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {offices.map((office, index) => {
            const cta = isCta(index);
            return (
              <li key={office.id} id={`office-${office.id}`} className="scroll-mt-32">
                <RevealAnimation delay={0.2 + index * 0.08} className="h-full">
                  <article
                    className={cn(
                      'group dark:bg-background-5 relative flex h-full flex-col overflow-hidden rounded-[28px] border bg-white transition-all duration-500 hover:-translate-y-1 dark:border-white/10',
                      cta
                        ? 'border-brand-secondary-200 hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
                        : 'border-brand-secondary-200 hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
                    )}>
                    {/* ---------- photo / slideshow ---------- */}
                    <div className="bg-brand-secondary-50 relative h-[220px] shrink-0 overflow-hidden md:h-[260px]">
                      <OfficeImageSlider
                        images={office.images}
                        alt={`Activ8 Asia office in ${office.city}, ${office.location}`}
                      />
                      <span
                        className="from-brand-primary-900/80 via-brand-primary-900/20 pointer-events-none absolute inset-0 z-10 bg-gradient-to-t to-transparent"
                        aria-hidden="true"
                      />

                      {/* badges */}
                      <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2">
                        <span className="text-brand-primary-900 rounded-full bg-white px-3 py-1 text-xs font-bold tracking-wider">
                          {office.countryCode}
                        </span>
                        {office.isHq && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                            <span className="bg-brand-cta size-1.5 rounded-full" aria-hidden="true" />
                            Head office
                          </span>
                        )}
                      </div>

                      {/* city on image */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-6">
                        <h3 className="text-2xl leading-tight font-bold text-white md:text-[28px]">{office.city}</h3>
                        <p className="text-sm font-medium text-white/75">{office.location}</p>
                      </div>
                    </div>

                    {/* accent bar */}
                    <span
                      className={cn(
                        'h-1 w-full bg-gradient-to-r',
                        cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                      )}
                      aria-hidden="true"
                    />

                    {/* ---------- details ---------- */}
                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <span
                        className={cn(
                          'mb-4 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold',
                          cta ? 'bg-brand-cta/10 text-brand-cta' : 'bg-brand-secondary-100 text-brand-secondary-dark',
                        )}>
                        <span
                          className={cn('size-1.5 rounded-full', cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark')}
                          aria-hidden="true"
                        />
                        {office.role}
                      </span>

                      <p className="dark:text-accent/70 text-neutral-dark/70 mb-6 leading-relaxed md:text-lg">
                        {office.copy}
                      </p>

                      {/* contact */}
                      <address className="border-brand-secondary-200 mt-auto space-y-3 border-t pt-5 not-italic dark:border-white/10">
                        <p className="dark:text-accent/80 text-neutral-dark/80 flex items-start gap-3 text-sm">
                          <span
                            className={cn(
                              'mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg',
                              cta
                                ? 'bg-brand-cta/10 text-brand-cta'
                                : 'bg-brand-secondary-100 text-brand-secondary-dark',
                            )}>
                            <PinIcon />
                          </span>
                          <span className="pt-1">{office.address}</span>
                        </p>
                        <p className="dark:text-accent/80 text-neutral-dark/80 flex items-center gap-3 text-sm">
                          <span
                            className={cn(
                              'flex size-7 shrink-0 items-center justify-center rounded-lg',
                              cta
                                ? 'bg-brand-cta/10 text-brand-cta'
                                : 'bg-brand-secondary-100 text-brand-secondary-dark',
                            )}>
                            <PhoneIcon />
                          </span>
                          <a
                            href={`tel:${office.phone.replace(/\s+/g, '')}`}
                            className={cn(
                              'font-semibold transition-colors duration-300',
                              cta ? 'hover:text-brand-cta' : 'hover:text-brand-secondary-dark',
                            )}>
                            {office.phone}
                          </a>
                        </p>
                      </address>
                    </div>
                  </article>
                </RevealAnimation>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

GlobalPresenceSection1.displayName = 'GlobalPresenceSection1';
export default GlobalPresenceSection1;
