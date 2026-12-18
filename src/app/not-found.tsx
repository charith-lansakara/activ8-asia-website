import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Page Not Found | Activ8 Asia',
  description: "The page you're looking for has moved or no longer exists. Find your way back to Activ8 Asia.",
  robots: { index: false, follow: true },
};

/* helpful places to go next */
const quickLinks = [
  { title: 'Solutions', text: 'CX, BPO and managed operations', href: '/solutions/', icon: 'M4 6h16M4 12h16M4 18h10' },
  {
    title: 'Industries',
    text: 'Support built around your sector',
    href: '/industries/',
    icon: 'M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6',
  },
  {
    title: 'Case Studies',
    text: 'Real results from real teams',
    href: '/resources/case-studies/',
    icon: 'M4 19V5M4 19h16M8 15l3-4 3 2 5-6',
  },
  { title: 'Contact Us', text: 'Talk to our team today', href: '/contact-us/', icon: 'M4 6h16v12H4zM4 7l8 6 8-6' },
];

const ArrowIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path
      d="M3 8h10M9 4l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const NotFound = () => {
  return (
    <main className="bg-background-1">
      <section
        className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative isolate overflow-hidden bg-gradient-to-br pt-[150px] pb-20 md:pb-28 xl:pt-[180px]"
        aria-labelledby="not-found-heading">
        {/* pattern + glows */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <span
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '22px 22px',
            }}
          />
          <span className="bg-brand-secondary/30 absolute -top-24 -left-24 size-96 rounded-full blur-3xl" />
          <span className="bg-brand-cta/25 absolute -right-24 -bottom-24 size-96 rounded-full blur-3xl" />
          <span className="bg-brand-secondary/20 absolute top-1/3 left-1/2 size-80 -translate-x-1/2 rounded-full blur-3xl" />
        </div>

        <div className="main-container">
          <div className="mx-auto max-w-[820px] text-center">
            {/* badge */}
            <RevealAnimation instant delay={0.05}>
              <span className="text-brand-cta mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-[0.14em] uppercase backdrop-blur">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="bg-brand-cta/50 absolute inset-0 animate-ping rounded-full" />
                  <span className="bg-brand-cta relative size-2 rounded-full" />
                </span>
                Error 404
              </span>
            </RevealAnimation>

            {/* big 404 */}
            <RevealAnimation instant delay={0.1}>
              <p
                className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text font-extrabold tracking-[-0.03em] text-transparent select-none"
                style={{ fontSize: 'clamp(120px, 26vw, 260px)', lineHeight: 0.9 }}
                aria-hidden="true">
                404
              </p>
            </RevealAnimation>

            {/* heading */}
            <RevealAnimation instant delay={0.2}>
              <h1
                id="not-found-heading"
                className="mt-6 mb-5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.03em] text-white md:text-[42px] xl:text-[48px]">
                This page has{' '}
                <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                  moved on
                </span>
              </h1>
            </RevealAnimation>

            <RevealAnimation instant delay={0.25}>
              <p className="mx-auto mb-10 max-w-[560px] text-base leading-relaxed text-white/70 md:text-lg">
                The link may be old or the page may have changed. Don&apos;t worry, our team is still here. Head back
                home or pick one of the pages below.
              </p>
            </RevealAnimation>

            {/* buttons */}
            <RevealAnimation instant delay={0.3}>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <LinkButton
                  href="/"
                  btnClass="btn-md-v2 lg:btn-lg-v2 border-0 !bg-brand-cta !text-white hover:!bg-brand-cta-hover shadow-[0_14px_35px_rgba(252,71,71,0.35)]">
                  Back to Home
                </LinkButton>
                <LinkButton
                  href="/contact-us/"
                  btnClass="btn-md-v2 lg:btn-lg-v2 !bg-white/10 !text-white border border-white/40 backdrop-blur hover:!bg-white/20">
                  Talk to Our Team
                </LinkButton>
              </div>
            </RevealAnimation>
          </div>

          {/* quick links */}
          <RevealAnimation instant delay={0.4}>
            <div className="mx-auto mt-16 max-w-[1100px] md:mt-20">
              <p className="mb-5 text-center text-xs font-bold tracking-[0.14em] text-white/60 uppercase">
                Popular pages
              </p>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {quickLinks.map((item, index) => {
                  const cta = index % 2 === 1;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">
                        <span
                          className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                            cta
                              ? 'bg-brand-cta/15 text-brand-cta group-hover:bg-brand-cta group-hover:text-white'
                              : 'text-brand-secondary-light group-hover:bg-brand-secondary-dark bg-white/10 group-hover:text-white'
                          }`}>
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="size-5"
                            aria-hidden="true">
                            <path d={item.icon} />
                          </svg>
                        </span>
                        <span className="min-w-0 flex-1 text-left">
                          <span className="block text-[15px] font-bold text-white">{item.title}</span>
                          <span className="block text-sm text-white/60">{item.text}</span>
                        </span>
                        <span className="text-white/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">
                          <ArrowIcon />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </RevealAnimation>
        </div>
      </section>
    </main>
  );
};

export default NotFound;
