import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';
import { cn } from '@/utils/cn';
import HeroLeadForm from './HeroLeadForm';
import ResponsiveHeroVideo from '@/components/shared/ResponsiveHeroVideo';
import Link from 'next/link';

const highlights = [
  'Enterprise-grade BPO delivery, built to scale',
  'Outcome-oriented, measurably better operations',
  'Structured onboarding, transparent reporting',
  'One partner, every back-office function covered',
];

const CheckIcon = ({ cta }: { cta?: boolean }) => (
  <span
    className={cn(
      'text-neutral-white flex size-5 shrink-0 items-center justify-center rounded-md',
      cta ? 'bg-brand-cta' : 'bg-brand-secondary',
    )}
    aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none" className="size-3">
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

const Hero = () => {
  return (
    <section
      className="lp:pt-[220px] bg-brand-primary-900 relative isolate overflow-hidden pt-[150px] pb-24 lg:pb-32"
      aria-label="Activ8 Asia Hero Section">
      {/* Video background, forced to cover the full hero height */}
      <div
        className="absolute inset-0 -z-10 [&_img]:!h-full [&_img]:!object-cover [&_video]:!h-full [&_video]:!w-full [&_video]:!object-cover [&>*]:!absolute [&>*]:!inset-0 [&>*]:!h-full [&>*]:!w-full"
        aria-hidden="true">
        <ResponsiveHeroVideo src="/video/home_hero.mp4" mobileSrc="/video/home_mobile_hero.mp4" />
      </div>

      {/* readability overlay: mostly neutral dark, light on purple */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/50 via-45% to-black/35 xl:via-black/40 xl:via-50% xl:to-transparent"
        aria-hidden="true"
      />
      {/* subtle brand tint */}
      <div
        className="from-brand-primary-900/30 pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r via-transparent to-transparent"
        aria-hidden="true"
      />
      {/* soft top shade for the navbar area */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-black/45 to-transparent"
        aria-hidden="true"
      />

      <div
        className="to-brand-primary-900 pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="flex flex-col gap-14 xl:flex-row xl:items-center xl:justify-between xl:gap-10">
          {/* ---------- LEFT ---------- */}
          <div className="mx-auto max-w-[640px] space-y-8 text-center lg:mx-0 lg:space-y-10 lg:text-left">
            <div className="space-y-5">
              {/* badge */}
              <RevealAnimation instant delay={0.1}>
                <span className="border-brand-cta text-brand-cta inline-block border-l-2 pl-3 text-left text-[13px] leading-snug font-semibold tracking-wide md:text-[15px]">
                  We Focus On How Your Business Works, So You Can Focus On Where It&apos;s Going. That&apos;s{' '}
                  <Link
                    href="/"
                    className="decoration-brand-cta hover:text-brand-secondary-light font-bold text-white underline-offset-4 transition-colors duration-300 hover:underline">
                    ACTIV8.ASIA
                  </Link>
                </span>
              </RevealAnimation>

              {/* heading */}
              <RevealAnimation instant delay={0.2}>
                <h1 className="text-neutral-white lg:text-heading-1 text-heading-3 leading-[105%] font-bold">
                  Business Process Outsourcing
                  <br />
                  Built Around
                  <br />
                  {/* <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                    Your Growth.
                  </span> */}
                  <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                    Your Growth.
                  </span>
                </h1>
              </RevealAnimation>

              {/* description */}
              <RevealAnimation instant delay={0.3}>
                <p className="text-neutral-white/80 mx-auto max-w-[560px] lg:mx-0">
                  Activ8 Asia helps SMEs and enterprise teams outsource back-office, finance, verification and business
                  support operations to a trusted BPO partner, so you can scale with confidence, not complexity.
                </p>
              </RevealAnimation>
            </div>

            {/* highlights */}
            <RevealAnimation instant delay={0.4}>
              <ul
                className="mx-auto grid w-fit grid-cols-1 gap-x-8 gap-y-3 text-left sm:grid-cols-2 lg:mx-0"
                aria-label="Key highlights">
                {highlights.map((item, i) => (
                  <li key={item} className="text-neutral-white/90 text-tagline-2 flex items-center gap-3">
                    <CheckIcon cta={i % 2 === 1} />
                    {item}
                  </li>
                ))}
              </ul>
            </RevealAnimation>

            {/* buttons */}
            <div
              className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
              aria-label="Call to action buttons">
              <RevealAnimation instant delay={0.5} direction="left" offset={50}>
                <div className="flex w-full max-w-full justify-center sm:w-auto">
                  <LinkButton
                    href="#lead-form"
                    btnClass="btn-lg-v2 lg:btn-xl-v2 max-w-full border-0 !normal-case !text-sm sm:!text-base !bg-brand-cta !text-white hover:!bg-brand-cta-hover shadow-[0_14px_35px_rgba(252,71,71,0.35)]">
                    Get My Free BPO Consultation
                  </LinkButton>
                </div>
              </RevealAnimation>
              <RevealAnimation instant delay={0.6} direction="left" offset={50}>
                <div className="flex w-full max-w-full justify-center sm:w-auto">
                  <LinkButton
                    href="/solutions"
                    btnClass="btn-lg-v2 lg:btn-xl-v2 max-w-full !normal-case !text-sm sm:!text-base !bg-white/10 !text-neutral-white border border-white/40 backdrop-blur hover:!bg-white/20">
                    Explore BPO Solutions
                  </LinkButton>
                </div>
              </RevealAnimation>
            </div>

            {/* trust line. ⚠ Placeholder figures, confirm before launch */}
            <RevealAnimation instant delay={0.65}>
              <div className="relative flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-6 lg:justify-start">
                <span
                  className="from-brand-secondary-light/50 via-brand-cta/40 absolute inset-x-0 top-0 h-px bg-gradient-to-r to-transparent"
                  aria-hidden="true"
                />
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <svg key={i} viewBox="0 0 20 20" className="fill-brand-cta size-4">
                      <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                    </svg>
                  ))}
                </div>
                <p className="text-neutral-white/85 text-tagline-2">
                  Trusted by <strong className="text-neutral-white">30+ Brands</strong>
                  <span className="text-neutral-white/40 mx-2">·</span>
                  <strong className="text-neutral-white">Serving 7+ Industries</strong>
                </p>
              </div>
            </RevealAnimation>
          </div>

          {/* ---------- RIGHT: lead form + microcopy cards ---------- */}
          <div className="relative w-full xl:mt-10 xl:w-[440px] xl:shrink-0">
            {/* Card 1, top right */}
            <RevealAnimation instant delay={0.9}>
              <div className="bg-brand-primary-900/80 absolute -top-16 -right-4 z-20 hidden rotate-3 overflow-hidden rounded-2xl border border-white/15 px-5 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-md xl:block">
                {/* top accent bar */}
                <span
                  className="from-brand-secondary-light to-brand-cta absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r"
                  aria-hidden="true"
                />
                <p className="text-right font-serif text-lg leading-snug text-white italic">
                  A{' '}
                  <span className="from-brand-secondary-light to-brand-cta bg-gradient-to-r bg-clip-text font-semibold text-transparent">
                    Stronger
                  </span>{' '}
                  Tomorrow
                  <br />
                  Together.
                </p>
              </div>
            </RevealAnimation>

            <RevealAnimation instant delay={0.5} direction="right" offset={60}>
              <div>
                <HeroLeadForm />
              </div>
            </RevealAnimation>

            {/* Card 2, bottom left */}
            <RevealAnimation instant delay={1}>
              <div className="bg-neutral-white/95 absolute -bottom-10 -left-12 z-20 hidden w-[190px] -rotate-2 overflow-hidden rounded-xl p-5 shadow-xl xl:block">
                <span
                  className="from-brand-secondary-dark to-brand-cta absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
                  aria-hidden="true"
                />
                <p className="text-brand-primary-900 text-lg leading-snug font-medium">
                  People-Powered
                  <br />
                  Outsourcing.
                </p>
                <span className="from-brand-secondary to-brand-cta mt-3 block h-1 w-12 rounded-full bg-gradient-to-r" />
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
