import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import Image from 'next/image';

interface Leader {
  name: string;
  role: string;
  quote: string;
  photo?: string; // e.g. '/images/team/leader-name.jpg'
  linkedin?: string;
}

// Native photo size: render at (or below) this so images are never upscaled
const PHOTO_WIDTH = 345;
const PHOTO_HEIGHT = 432;

// ⚠ DUMMY DATA for layout only. CLIENT TO CONFIRM real names, roles, quotes, photos and LinkedIn URLs before launch.
const leaders: Leader[] = [
  {
    name: 'Wazeel Nisar',
    role: 'Managing Director & CEO',
    quote: 'We grow when our people and our clients grow together.',
    photo: '/images/about-us/leadership/1.jpg',
    linkedin: 'https://www.linkedin.com/in/wazeelnizar/',
  },
  {
    name: 'Thushanth Rajendran',
    role: 'Director, Finance & Corporate Affairs',
    quote: 'Great teams turn everyday work into outstanding results for clients.',
    photo: '/images/about-us/leadership/2.jpg',
    linkedin: 'https://www.linkedin.com/in/thushanth-rajendran-819192153/',
  },
  {
    name: 'Javagar Krishnashamy',
    role: 'Manager - Operations',
    quote: 'Well-run operations and clear processes help us keep every promise.',
    photo: '/images/about-us/leadership/3.jpg',
    linkedin: 'https://www.linkedin.com/in/javagar-krishnashamy-9713ab1bb/',
  },
  {
    name: 'Raheed Nafeer',
    role: 'Manager - Client Growth & Success',
    quote: 'Understanding our clients deeply is how we help them grow.',
    photo: '/images/about-us/leadership/4.jpg',
    linkedin: 'https://www.linkedin.com/in/raheed-nafeer-77373a361/',
  },
  {
    name: 'Fazan Faiz',
    role: 'Manager - Information Technology',
    quote: 'Smart technology helps our teams work faster and serve better.',
    photo: '/images/about-us/leadership/5.jpg',
    linkedin: 'https://www.linkedin.com/in/fazan-faiz/',
  },
  {
    name: 'Haritha Perera',
    role: 'Trainer',
    quote: 'Continuous learning and development are key to our team’s success.',
    photo: '/images/about-us/leadership/6.jpg',
    linkedin: 'https://www.linkedin.com/in/haritha-perera-67b7991bb/',
  },
];

/* alternate purple / CTA accents, matching the other About sections */
const isCta = (index: number) => index % 2 === 1;

const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.03-3-1.83-3-1.83 0-2.12 1.43-2.12 2.9V21H9z" />
  </svg>
);

const AboutUsSection6 = () => {
  return (
    <section
      className="dark:bg-background-6 bg-ns-ivory relative overflow-hidden py-16 md:py-20 lg:py-24"
      aria-labelledby="leadership-heading">
      {/* soft decorative glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute -top-32 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative">
        {/* heading */}
        <div className="mx-auto mb-10 max-w-[820px] text-center md:mb-14">
          <RevealAnimation delay={0.1}>
            <h3
              id="leadership-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Leadership
              </span>{' '}
              at Activ8 Asia
            </h3>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
              Our leaders believe the best ideas come from the people closest to the work. They coach, listen and stay
              hands-on, so every client gets strategic thinking and practical delivery.
            </p>
          </RevealAnimation>
        </div>

        {/* leader cards: 3 columns x 2 rows on desktop, each card capped at the photo's native width */}
        <ul className="mx-auto grid w-fit grid-cols-1 justify-items-center gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
          {leaders.map((leader, index) => (
            <li key={leader.name} className="w-full" style={{ maxWidth: PHOTO_WIDTH }}>
              <RevealAnimation delay={0.25 + index * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col">
                  {/* ---------- photo ---------- */}
                  <div
                    className={cn(
                      'relative w-full overflow-hidden rounded-[24px] bg-gradient-to-br',
                      isCta(index)
                        ? 'from-brand-cta via-brand-cta-dark to-brand-primary'
                        : 'from-brand-secondary via-brand-secondary-dark to-brand-primary',
                    )}
                    style={{ aspectRatio: `${PHOTO_WIDTH} / ${PHOTO_HEIGHT}` }}>
                    {leader.photo ? (
                      <Image
                        src={leader.photo}
                        alt={`${leader.name}, ${leader.role} at Activ8 Asia`}
                        width={PHOTO_WIDTH}
                        height={PHOTO_HEIGHT}
                        sizes={`${PHOTO_WIDTH}px`}
                        quality={100}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <>
                        {/* dot pattern */}
                        <span
                          className="pointer-events-none absolute inset-0 opacity-[0.12]"
                          style={{
                            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                            backgroundSize: '18px 18px',
                          }}
                          aria-hidden="true"
                        />
                        {/* rings */}
                        <span
                          className="absolute top-1/2 left-1/2 size-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 transition-transform duration-700 group-hover:scale-110"
                          aria-hidden="true"
                        />
                        <span
                          className="absolute top-1/2 left-1/2 size-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 transition-transform duration-700 group-hover:scale-125"
                          aria-hidden="true"
                        />
                        <span
                          className="absolute inset-0 flex items-center justify-center pb-10 text-6xl font-extrabold tracking-tight text-white"
                          aria-hidden="true">
                          {initials(leader.name)}
                        </span>
                      </>
                    )}

                    {/* bottom fade for overlap card */}
                    <span
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent"
                      aria-hidden="true"
                    />

                    {/* LinkedIn: shows on hover (always visible on touch screens) */}
                    {leader.linkedin && (
                      <a
                        href={leader.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${leader.name} on LinkedIn`}
                        className={cn(
                          'absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-white shadow-lg transition-all duration-300 hover:text-white focus-visible:opacity-100 lg:-translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100',
                          isCta(index)
                            ? 'text-brand-cta hover:bg-brand-cta'
                            : 'text-brand-secondary-dark hover:bg-brand-secondary-dark',
                        )}>
                        <LinkedInIcon />
                      </a>
                    )}
                  </div>

                  {/* ---------- details card (overlaps photo) ---------- */}
                  <div
                    className={cn(
                      'dark:bg-background-5 relative z-10 mx-4 -mt-16 flex flex-1 flex-col overflow-hidden rounded-[20px] border bg-white p-5 shadow-[0_14px_40px_rgba(51,51,51,0.10)] transition-all duration-500 group-hover:-translate-y-2 dark:border-white/10',
                      isCta(index)
                        ? 'border-brand-cta/15 group-hover:shadow-[0_24px_50px_rgba(252,71,71,0.18)]'
                        : 'border-brand-secondary-200 group-hover:shadow-[0_24px_50px_rgba(127,68,159,0.20)]',
                    )}>
                    {/* top accent bar */}
                    <span
                      className={cn(
                        'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
                        isCta(index) ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                      )}
                      aria-hidden="true"
                    />

                    <p className="dark:text-accent text-neutral-dark text-lg font-bold">{leader.name}</p>
                    <p
                      className={cn(
                        'mb-3 text-sm font-semibold',
                        isCta(index) ? 'text-brand-cta' : 'text-brand-secondary-dark',
                      )}>
                      {leader.role}
                    </p>
                    <blockquote className="dark:text-accent/70 text-neutral-dark/70 relative text-sm leading-relaxed italic">
                      &ldquo;{leader.quote}&rdquo;
                    </blockquote>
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

export default AboutUsSection6;
