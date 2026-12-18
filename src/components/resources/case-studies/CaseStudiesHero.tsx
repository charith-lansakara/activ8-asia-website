import RevealAnimation from '@/components/animation/RevealAnimation';
import { DotPattern, HeadingText, PillButton } from '@/components/industries/IndustryShared';
import { ICaseStudyCard } from '@/interface/caseStudies';
import { CASE_STUDY_CONTACT_HREF, caseStudyHref } from '@/utils/caseStudyConstants';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import CaseStudiesPlanForm from './CaseStudiesPlanForm';

/* Layer 1 hero: text + "free results plan" form, then the overlapping results strip */
const CaseStudiesHero = ({ studies, operations }: { studies: ICaseStudyCard[]; operations: number }) => {
  const toWord = (n: number) =>
    ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'][n] ?? String(n);

  return (
    <>
      <section className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden bg-gradient-to-br pt-[150px] xl:pt-[180px]" style={{ paddingBottom: '136px' }}>
        <DotPattern />
        <span className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-24 size-96 rounded-full blur-3xl" aria-hidden="true" />
        <span className="bg-brand-cta/20 pointer-events-none absolute top-1/3 -right-24 size-96 rounded-full blur-3xl" aria-hidden="true" />

        <div className="main-container relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* text */}
            <div className="max-lg:text-center lg:col-span-7">
              <RevealAnimation delay={0.1}>
                <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/60">
                  <Link href="/" className="underline underline-offset-2 transition-colors hover:text-white">
                    Home
                  </Link>
                  <span className="mx-2">/</span>
                  <span className="text-white/85">Case Studies</span>
                </nav>
              </RevealAnimation>
              <RevealAnimation delay={0.15}>
                <span className="bg-brand-cta mb-6 inline-flex rounded-full px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-white uppercase">
                  Case studies
                </span>
              </RevealAnimation>
              <RevealAnimation delay={0.2}>
                <h1 className="mb-6 text-[36px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white md:text-[44px] xl:text-[56px]">
                  <HeadingText text="Real results from our customer experience and BPO teams" highlight="customer experience" onDark />
                </h1>
              </RevealAnimation>
              <RevealAnimation delay={0.25}>
                <p className="mx-auto mb-8 max-w-[560px] text-base leading-relaxed text-white/75 md:text-lg lg:mx-0">
                  {toWord(studies.length)} businesses. {toWord(operations)} operations. See how our Sri Lanka-based teams took
                  over customer service, sales calls and back-office work, and what changed, in plain numbers.
                </p>
              </RevealAnimation>
              <RevealAnimation delay={0.3}>
                <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                  <PillButton cta={{ label: 'Book a Discovery Call', href: CASE_STUDY_CONTACT_HREF }} />
                  <PillButton cta={{ label: 'Browse case studies', href: '#case-studies' }} variant="secondary" onDark />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.35}>
                <p className="mt-6 inline-flex items-center gap-2 text-xs text-white/60">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-cta size-3.5" aria-hidden="true">
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                  Client names are kept private.
                </p>
              </RevealAnimation>
            </div>

            {/* free results plan */}
            <div id="results-plan" className="w-full scroll-mt-32 mx-auto max-w-[520px] lg:col-span-5">
              <RevealAnimation delay={0.3} direction="left">
                <div>
                  <CaseStudiesPlanForm />
                </div>
              </RevealAnimation>
            </div>
          </div>
        </div>
      </section>

      {/* results strip, overlapping the hero */}
      {studies.length > 0 && (
        <div className="dark:bg-background-6 relative bg-white">
          <div className="main-container relative z-10" style={{ marginTop: '-88px' }}>
            <RevealAnimation delay={0.2}>
              <ul
                className={cn(
                  'dark:bg-background-5 grid grid-cols-1 rounded-[28px] bg-white px-4 py-2 sm:grid-cols-2 md:px-6',
                  studies.length >= 5 ? 'lg:grid-cols-5' : studies.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
                )}
                style={{ boxShadow: '0 2px 6px rgba(57,24,74,0.06), 0 28px 50px -18px rgba(57,24,74,0.35)' }}>
                {studies.map((s, i) => (
                  <li
                    key={s.slug}
                    className={cn(
                      'relative',
                      // odd count on tablet: last item fills the row
                      studies.length % 2 === 1 && i === studies.length - 1 && 'sm:col-span-2 lg:col-span-1',
                    )}>
                    {i > 0 && (
                      <span
                        className={cn(
                          'bg-brand-secondary-200 absolute top-6 bottom-6 left-0 w-px dark:bg-white/10',
                          'hidden lg:block',
                        )}
                        aria-hidden="true"
                      />
                    )}
                    <Link href={caseStudyHref(s.slug)} className="group block px-4 py-6 md:px-5">
                      <p className="text-brand-secondary-dark mb-2 text-[11px] font-bold tracking-[0.14em] uppercase">
                        {s.card.short || s.category}
                      </p>
                      <p
                        className="dark:text-accent text-neutral-dark group-hover:text-brand-secondary-dark mb-2 font-extrabold whitespace-nowrap transition-colors duration-300"
                        style={{ fontSize: 'clamp(26px, 2.3vw, 32px)', lineHeight: 1, letterSpacing: '-0.03em' }}>
                        {s.card.stat.value}
                      </p>
                      <p className="dark:text-accent/60 text-neutral-dark/60 text-xs leading-relaxed">{s.card.bandLabel || s.card.stat.label}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </RevealAnimation>
          </div>
        </div>
      )}
    </>
  );
};

export default CaseStudiesHero;
