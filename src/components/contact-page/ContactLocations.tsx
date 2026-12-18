'use client';

import { cn } from '@/utils/cn';
import { useRef, useState } from 'react';
import RevealAnimation from '@/components/animation/RevealAnimation';
import ContactMap from './ContactMap';
import { allOffices, contactLocations, toTel } from './contactData';

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const PinIcon = ({ className = 'size-6' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const ContactLocations = () => {
  // the map follows the selected OFFICE (Sri Lanka has two: Colombo and Kurunegala)
  const [activeId, setActiveId] = useState(allOffices[0].id);
  const mapRef = useRef<HTMLDivElement>(null);
  const active = allOffices.find((o) => o.id === activeId) ?? allOffices[0];

  const showOnMap = (id: string) => {
    setActiveId(id);
    mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="locations"
      className="dark:bg-background-6 relative scroll-mt-28 overflow-hidden bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="locations-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-20 -right-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto mb-12 max-w-[820px] text-center md:mb-14">
          <RevealAnimation delay={0.1}>
            <h2
              id="locations-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              Our{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Locations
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

        {/* location cards */}
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {contactLocations.map((loc, index) => {
            const cta = isCta(index);
            const isActive = loc.offices.some((o) => o.id === activeId);
            return (
              <li key={loc.id}>
                <RevealAnimation delay={0.2 + index * 0.08} className="h-full">
                  <article
                    className={cn(
                      'group dark:bg-background-5 relative flex h-full flex-col overflow-hidden rounded-[28px] border bg-white p-7 transition-all duration-300 hover:-translate-y-1 md:p-8 dark:border-white/10',
                      isActive
                        ? cta
                          ? 'border-brand-cta/40 shadow-[0_24px_50px_rgba(252,71,71,0.14)]'
                          : 'border-brand-secondary/50 shadow-[0_24px_50px_rgba(127,68,159,0.16)]'
                        : cta
                          ? 'border-brand-cta/15 hover:border-brand-cta/30'
                          : 'border-brand-secondary-200 hover:border-brand-secondary/40',
                    )}>
                    {/* top accent bar (always on for the active card) */}
                    <span
                      className={cn(
                        'absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r transition-transform duration-500',
                        cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                      aria-hidden="true"
                    />

                    <span
                      className={cn(
                        'mb-6 flex size-14 items-center justify-center rounded-2xl transition-colors duration-300',
                        isActive
                          ? cta
                            ? 'bg-brand-cta text-white'
                            : 'bg-brand-secondary-dark text-white'
                          : cta
                            ? 'bg-brand-cta/10 text-brand-cta'
                            : 'bg-brand-secondary-100 text-brand-secondary-dark',
                      )}>
                      <PinIcon />
                    </span>

                    <h3 className="dark:text-accent text-neutral-dark mb-5 text-2xl font-bold tracking-[-0.01em]">
                      {loc.country}
                    </h3>

                    <div className="space-y-6">
                      {loc.offices.map((office) => {
                        const officeActive = office.id === activeId;
                        return (
                          <div key={office.id}>
                            {loc.offices.length > 1 && (
                              <p
                                className={cn(
                                  'mb-1 text-xs font-bold tracking-[0.12em] uppercase',
                                  cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                                )}>
                                {office.city}
                              </p>
                            )}
                            <p className="dark:text-accent/80 text-neutral-dark/80 mb-2 leading-relaxed">
                              {office.address}
                            </p>
                            <p className="dark:text-accent/50 text-neutral-dark/50 text-xs font-semibold tracking-[0.12em] uppercase">
                              Phone number
                            </p>
                            <a
                              href={toTel(office.phone)}
                              className={cn(
                                'dark:text-accent text-neutral-dark text-lg font-semibold transition-colors duration-300',
                                cta ? 'hover:text-brand-cta' : 'hover:text-brand-secondary-dark',
                              )}>
                              {office.phone}
                            </a>

                            <button
                              type="button"
                              onClick={() => showOnMap(office.id)}
                              aria-pressed={officeActive}
                              aria-label={`View ${office.city} office on map`}
                              className={cn(
                                'mt-4 flex w-fit cursor-pointer items-center gap-2 text-sm font-bold tracking-[0.08em] uppercase transition-all duration-300 hover:gap-3',
                                cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                              )}>
                              View on map
                              <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
                                <path
                                  d="M3 8h10M9 4l4 4-4 4"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </article>
                </RevealAnimation>
              </li>
            );
          })}
        </ul>

        {/* map */}
        <RevealAnimation delay={0.3}>
          <div className="mt-12 md:mt-14">
            {/* scroll target (RevealAnimation owns the outer element's ref) */}
            <div ref={mapRef} className="scroll-mt-32" aria-hidden="true" />
            {/* tabs */}
            <div className="mb-5 flex justify-center">
              <div
                className="dark:bg-background-5 border-brand-secondary-200 inline-flex flex-wrap justify-center gap-1.5 rounded-full border bg-white p-1.5 dark:border-white/10"
                role="group"
                aria-label="Choose an office to show on the map">
                {allOffices.map((office) => {
                  const isActive = office.id === activeId;
                  return (
                    <button
                      key={office.id}
                      type="button"
                      onClick={() => setActiveId(office.id)}
                      aria-pressed={isActive}
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 md:px-5',
                        isActive
                          ? 'from-brand-primary-900 via-brand-primary-700 to-brand-primary bg-gradient-to-br text-white shadow-[0_8px_20px_rgba(57,24,74,0.25)]'
                          : 'dark:text-accent/70 text-neutral-dark/70 hover:text-brand-secondary-dark hover:bg-brand-secondary-50 dark:hover:bg-white/5',
                      )}>
                      <PinIcon className="size-4" />
                      {office.city}
                    </button>
                  );
                })}
              </div>
            </div>

            <ContactMap src={active.mapSrc} title={active.mapTitle} />
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default ContactLocations;
