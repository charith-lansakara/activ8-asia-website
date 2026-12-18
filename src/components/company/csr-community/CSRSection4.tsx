import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

// ⚠ DUMMY DATA for layout only. CLIENT TO CONFIRM: replace with real, approved quotes from community partners
// (e.g. a school principal or orphanage partner) before launch.
const testimonials: Testimonial[] = [
  {
    quote:
      'The Activ8 team gave our students more than supplies. They gave their time and encouragement, and the children still talk about their visit.',
    name: 'Partner Name',
    role: 'Principal, partner school',
  },
  {
    quote:
      'Their visits bring warmth and joy to our children. It is clear the team truly cares, and that care stays with us long after they leave.',
    name: 'Partner Name',
    role: "Caretaker, partner children's home",
  },
  {
    quote:
      'When our community needed help most, Activ8 Asia responded quickly and with real kindness. Their support made a meaningful difference.',
    name: 'Partner Name',
    role: 'Coordinator, community relief partner',
  },
];

const avatarStyles = [
  'from-brand-secondary to-brand-secondary-dark',
  'from-brand-cta to-brand-cta-dark',
  'from-brand-primary-700 to-brand-primary-900',
];

const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

const QuoteMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20 10C11.2 13 6 19.6 6 28v10h14V24h-7c.4-5 3.5-8.8 9-10.8L20 10zm22 0c-8.8 3-14 9.6-14 18v10h14V24h-7c.4-5 3.5-8.8 9-10.8L42 10z" />
  </svg>
);

const CSRSection4 = () => {
  return (
    <section
      className="dark:bg-background-6 relative overflow-hidden bg-[#F4F4F4] py-16 md:py-20 lg:py-24"
      aria-labelledby="community-testimonials-heading">
      {/* soft decorative glows */}
      <span
        className="bg-brand-secondary/10 pointer-events-none absolute -top-32 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        {/* heading */}
        <div className="mx-auto mb-12 max-w-[760px] text-center md:mb-16">
          <RevealAnimation delay={0.1}>
            <h2
              id="community-testimonials-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              What Our{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Community Partners
              </span>{' '}
              Say
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.15}>
            <span
              className="from-brand-secondary-dark to-brand-cta mx-auto block h-1 w-16 rounded-full bg-gradient-to-r"
              aria-hidden="true"
            />
          </RevealAnimation>
        </div>

        {/* testimonials */}
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, index) => {
            const featured = index === 1;
            return (
              <li key={`${t.role}-${index}`} className={cn(index === 2 && 'md:col-span-2 lg:col-span-1')}>
                <RevealAnimation delay={0.2 + index * 0.1} className="h-full">
                  <figure
                    className={cn(
                      'group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] p-8 transition-all duration-500 hover:-translate-y-2 md:p-9',
                      featured
                        ? 'from-brand-primary-900 via-brand-primary-700 to-brand-primary bg-gradient-to-br shadow-[0_24px_60px_rgba(57,24,74,0.30)]'
                        : 'dark:bg-background-5 bg-white shadow-[0_10px_30px_rgba(51,51,51,0.05)] hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
                    )}>
                    {/* watermark quote mark */}
                    <QuoteMark
                      className={cn(
                        'pointer-events-none absolute -top-2 right-6 size-24 transition-transform duration-500 group-hover:-rotate-6',
                        featured ? 'text-white/10' : 'text-brand-secondary/10',
                      )}
                    />
                    {featured && (
                      <span
                        className="bg-brand-cta/25 pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full blur-3xl"
                        aria-hidden="true"
                      />
                    )}

                    <div className="relative z-10">
                      <QuoteMark
                        className={cn('mb-6 size-8', featured ? 'text-brand-cta' : 'text-brand-secondary-dark')}
                      />
                      <blockquote
                        className={cn(
                          'text-[17px] leading-relaxed font-medium md:text-lg',
                          featured ? 'text-white' : 'dark:text-accent text-neutral-dark',
                        )}>
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                    </div>

                    <figcaption className="relative z-10 mt-8 flex items-center gap-3">
                      <span
                        className={cn(
                          'flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white ring-4',
                          avatarStyles[index % avatarStyles.length],
                          featured ? 'ring-white/15' : 'ring-brand-secondary-50 dark:ring-white/10',
                        )}>
                        {initials(t.name)}
                      </span>
                      <div>
                        <p
                          className={cn(
                            'text-base font-bold',
                            featured ? 'text-white' : 'dark:text-accent text-neutral-dark',
                          )}>
                          {t.name}
                        </p>
                        <p
                          className={cn(
                            'text-sm',
                            featured ? 'text-white/65' : 'dark:text-accent/55 text-neutral-dark/55',
                          )}>
                          {t.role}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                </RevealAnimation>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

CSRSection4.displayName = 'CSRSection4';
export default CSRSection4;
