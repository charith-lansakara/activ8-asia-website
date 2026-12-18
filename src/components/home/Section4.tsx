import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { ReactNode } from 'react';

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'size-6',
  'aria-hidden': true,
};

const pillars: {
  id: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  icon: ReactNode;
}[] = [
  {
    id: 'reliable',
    title: 'Reliable by Design',
    text: "You'll have a dedicated delivery lead, clear SLAs, and someone accountable from day one.",
    cta: 'See Our Delivery Process',
    href: '#how-we-deliver',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.5l2.5 2.5L16 9.5" />
      </svg>
    ),
  },
  {
    id: 'security',
    title: 'Security You Can Verify',
    text: 'We put the right protections in place before your data moves, with access limited to the people who need it.',
    cta: 'Talk to Us About Data Security',
    href: '#lead-form',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6L12 3z" />
        <rect x="9" y="10.5" width="6" height="5" rx="1" />
        <path d="M10.5 10.5V9a1.5 1.5 0 0 1 3 0v1.5" />
      </svg>
    ),
  },
  {
    id: 'compliance',
    title: 'Compliance, Not Guesswork',
    text: "Whether it's HIPAA in healthcare or GDPR in the UK and EU, compliance is considered from day one.",
    cta: 'Ask About Our Compliance Standards',
    href: '#lead-form',
    icon: (
      <svg {...iconProps}>
        <path d="M7 3h7l5 5v13H7z" />
        <path d="M14 3v5h5" />
        <path d="M10 14l2 2 3.5-3.5" />
      </svg>
    ),
  },
  {
    id: 'local-global',
    title: 'Local Insight, Global Delivery',
    text: 'Based in Sri Lanka, with the experience to work across markets and adapt to what each one needs.',
    cta: 'See Our Regional Footprint',
    href: '#regional-reach',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z" />
      </svg>
    ),
  },
  {
    id: 'proof',
    title: 'Proof Over Promises',
    text: "We've done the work, and we're happy to show you what it looks like.",
    cta: 'View Client Case Studies',
    href: '#client-stories',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="9" r="6" />
        <path d="M8.5 14 7 21l5-2.5 5 2.5-1.5-7" />
      </svg>
    ),
  },
];

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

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

const Section4 = () => {
  return (
    <section
      id="why-trust-activ8"
      className="bg-ns-ivory relative overflow-hidden py-[80px] md:py-[120px] lg:py-[156px]"
      aria-label="Why businesses trust Activ8 Asia for business process outsourcing">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute -top-32 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="space-y-12 md:space-y-16">
          {/* heading */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 text-center lg:col-span-7 lg:text-left">
              <RevealAnimation delay={0.1}>
                <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase">
                  <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                  Why Businesses Trust Activ8 Asia
                </span>
              </RevealAnimation>
              <RevealAnimation delay={0.15}>
                <h2 className="text-secondary dark:text-accent text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                  Outsourcing Is a Trust Decision.{' '}
                  <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                    Here&apos;s Ours.
                  </span>
                </h2>
              </RevealAnimation>
            </div>
            <RevealAnimation delay={0.2} className="lg:col-span-5">
              <p className="text-secondary/70 dark:text-accent/70 border-brand-cta mx-auto max-w-[520px] text-center lg:mx-0 lg:border-l-2 lg:pl-4 lg:text-left">
                Before you sign, you&apos;re really asking one thing: can we handle it? Here&apos;s the proof.
              </p>
            </RevealAnimation>
          </div>

          {/* pillars grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {pillars.map((pillar, index) => {
              const cta = isCta(index);
              return (
                <RevealAnimation key={pillar.id} delay={0.2 + index * 0.08} className="h-full">
                  <article
                    className={cn(
                      'group dark:bg-background-5 relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-4xl border bg-white p-7 transition-all duration-300 hover:-translate-y-1 lg:p-8 dark:border-white/10',
                      cta
                        ? 'hover:border-brand-cta/30 border-transparent hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
                        : 'hover:border-brand-secondary/40 border-transparent hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
                    )}>
                    {/* top accent bar */}
                    <span
                      className={cn(
                        'absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100',
                        cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                      )}
                      aria-hidden="true"
                    />

                    <div className="mb-8 flex items-start justify-between">
                      <span
                        className={cn(
                          'flex size-12 items-center justify-center rounded-full transition-colors duration-300 group-hover:text-white',
                          cta
                            ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
                            : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
                        )}>
                        {pillar.icon}
                      </span>
                      <span
                        className={cn(
                          'text-4xl leading-none font-bold transition-colors duration-300',
                          cta
                            ? 'text-secondary/15 group-hover:text-brand-cta/30'
                            : 'text-secondary/15 group-hover:text-brand-secondary/40',
                          'dark:text-accent/15',
                        )}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="text-secondary dark:text-accent mb-3 text-xl leading-[130%] font-semibold">
                      {pillar.title}
                    </h3>
                    <p className="text-secondary/70 dark:text-accent/70 mb-8">{pillar.text}</p>

                    <Link
                      href={pillar.href}
                      className={cn(
                        'text-tagline-2 mt-auto inline-flex w-fit items-center gap-2 font-semibold transition-all duration-300 hover:gap-3',
                        cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                      )}>
                      {pillar.cta}
                      <ArrowIcon />
                    </Link>
                  </article>
                </RevealAnimation>
              );
            })}

            {/* still deciding CTA card */}
            <RevealAnimation delay={0.2 + pillars.length * 0.08} className="h-full">
              <article className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-4xl bg-gradient-to-br p-7 lg:p-8">
                {/* dot pattern */}
                <span
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                    backgroundSize: '22px 22px',
                  }}
                  aria-hidden="true"
                />
                <span
                  className="bg-brand-secondary/30 pointer-events-none absolute -top-16 -right-16 size-48 rounded-full blur-3xl"
                  aria-hidden="true"
                />
                <span
                  className="bg-brand-cta/25 pointer-events-none absolute -bottom-20 -left-10 size-48 rounded-full blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex h-full flex-col">
                  <span className="text-tagline-3 bg-brand-cta/15 text-brand-cta mb-8 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 font-bold tracking-[0.12em] uppercase">
                    <span className="bg-brand-cta size-1.5 rounded-full" aria-hidden="true" />
                    Still deciding?
                  </span>
                  <h3 className="mb-3 text-2xl leading-[130%] font-semibold text-white">
                    Talk it through with a{' '}
                    <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                      BPO specialist.
                    </span>
                  </h3>
                  <p className="mb-8 text-white/70">
                    No commitment, just a straight conversation about your business support services and what
                    outsourcing could look like for you.
                  </p>
                  <div className="mt-auto flex justify-center md:justify-start">
                    <LinkButton
                      href="#lead-form"
                      btnClass="btn-md-v2 btn-v2-white !border-0 max-w-full !text-sm sm:!text-base hover:!bg-brand-cta-hover hover:!text-white">
                      Talk to a BPO Specialist
                    </LinkButton>
                  </div>
                </div>
              </article>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section4;
