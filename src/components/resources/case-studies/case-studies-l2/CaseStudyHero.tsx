import RevealAnimation from '@/components/animation/RevealAnimation';
import IndustryIcon from '@/components/industries/IndustryIcon';
import { DotPattern, HeadingText, PillButton } from '@/components/industries/IndustryShared';
import { ICaseStudy } from '@/interface/caseStudies';
import { CASE_STUDY_CONTACT_HREF, caseStudyHref } from '@/utils/caseStudyConstants';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { TrendIcon } from '../CaseStudyShared';
import CaseStudyShare from './CaseStudyShare';

interface Props {
  study: ICaseStudy;
  /** every case study, for the switcher pills */
  all: { slug: string; category: string }[];
}

/* Layer 2 hero: breadcrumb, case switcher, title, CTA, share, top result + stats card */
const CaseStudyHero = ({ study, all }: Props) => {
  const { hero } = study;

  return (
    <>
      <section className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden bg-gradient-to-br pt-[140px] xl:pt-[170px]" style={{ paddingBottom: '136px' }}>
        <DotPattern />
        <span className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-24 size-96 rounded-full blur-3xl" aria-hidden="true" />
        <span className="bg-brand-cta/20 pointer-events-none absolute top-1/3 -right-24 size-96 rounded-full blur-3xl" aria-hidden="true" />

        <div className="main-container relative z-10">
          {/* ---------- breadcrumb + case switcher ---------- */}
          <RevealAnimation delay={0.1}>
            <div className="mb-10 flex flex-col items-center gap-5 lg:flex-row lg:justify-between">
              <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                <Link href="/" className="underline underline-offset-2 transition-colors hover:text-white">
                  Home
                </Link>
                <span className="mx-2">/</span>
                <Link href="/resources/case-studies/" className="underline underline-offset-2 transition-colors hover:text-white">
                  Case Studies
                </Link>
                <span className="mx-2">/</span>
                <span className="text-white/85">{study.category}</span>
              </nav>
              {all.length > 1 && (
                <ul className="flex flex-wrap justify-center gap-2" aria-label="Other case studies">
                  {all.map((c) => {
                    const current = c.slug === study.slug;
                    return (
                      <li key={c.slug}>
                        <Link
                          href={caseStudyHref(c.slug)}
                          aria-current={current ? 'page' : undefined}
                          className={cn(
                            'inline-flex rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300',
                            current
                              ? 'bg-brand-cta border-brand-cta text-white'
                              : 'border-white/20 text-white/80 hover:text-white',
                          )}>
                          {c.category}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </RevealAnimation>

          {/* ---------- text (left) + top result (right) ---------- */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* text */}
            <div className="max-lg:text-center lg:col-span-7">
              <RevealAnimation delay={0.15}>
                <span className="bg-brand-cta mb-6 inline-flex rounded-full px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-white uppercase">
                  Case study · {study.category}
                </span>
              </RevealAnimation>
              <RevealAnimation delay={0.2}>
                <h1 className="mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white md:text-[44px] xl:text-[52px]">
                  <HeadingText text={hero.heading} highlight={hero.highlight} onDark />
                </h1>
              </RevealAnimation>
              <RevealAnimation delay={0.25}>
                <p className="mx-auto mb-8 max-w-[620px] text-base leading-relaxed text-white/75 md:text-lg lg:mx-0">{hero.intro}</p>
              </RevealAnimation>
              <RevealAnimation delay={0.3}>
                <div className="mb-7 flex justify-center lg:justify-start">
                  <PillButton cta={{ label: 'Get Results Like These', href: CASE_STUDY_CONTACT_HREF }} />
                </div>
              </RevealAnimation>
              <RevealAnimation delay={0.35}>
                <div>
                  <CaseStudyShare title={hero.heading} />
                </div>
              </RevealAnimation>
            </div>

            {/* top result card */}
            <div className="w-full mx-auto max-w-[520px] lg:col-span-5">
              <RevealAnimation delay={0.3} direction="left">
                <div className="dark:bg-background-5 relative overflow-hidden rounded-[28px] bg-white p-7 shadow-[0_30px_80px_rgba(0,0,0,0.25)] md:p-9">
                  <span className="from-brand-secondary-dark to-brand-cta absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r" aria-hidden="true" />

                  <div className="mb-4 flex items-center justify-between">
                    <p className="dark:text-accent/55 text-neutral-dark/55 text-xs font-bold tracking-[0.14em] uppercase">Top result</p>
                    <span className="bg-brand-cta-soft text-brand-cta flex size-10 items-center justify-center rounded-xl">
                      <TrendIcon />
                    </span>
                  </div>

                  {/* inline size so the big number never depends on a generated class */}
                  <p
                    className="from-brand-secondary-dark to-brand-cta mb-4 bg-gradient-to-r bg-clip-text font-extrabold text-transparent"
                    style={{ fontSize: 'clamp(56px, 6vw, 80px)', lineHeight: 1, letterSpacing: '-0.04em' }}>
                    {hero.topResult.value}
                  </p>

                  <p className="dark:text-accent text-neutral-dark mb-6 text-base leading-relaxed font-semibold md:text-lg">
                    {hero.topResult.label}
                  </p>

                  <div className="border-brand-secondary-200 flex items-center gap-3 border-t pt-5 text-left dark:border-white/10">
                    <span className="from-brand-primary-900 to-brand-primary text-brand-cta flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br">
                      <IndustryIcon name="briefcase" className="size-5" />
                    </span>
                    <span>
                      <span className="dark:text-accent text-neutral-dark block text-sm font-bold">{study.card.client}</span>
                      <span className="dark:text-accent/55 text-neutral-dark/55 block text-xs">
                        {hero.clientNote || 'Client name kept private'}
                      </span>
                    </span>
                  </div>
                </div>
              </RevealAnimation>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- facts + stats card, overlapping the hero ---------- */}
      <div className="dark:bg-background-6 relative bg-white">
        <div className="main-container relative z-10" style={{ marginTop: '-88px' }}>
          <RevealAnimation delay={0.2}>
            <div
              className="dark:bg-background-5 overflow-hidden rounded-[28px] bg-white"
              style={{
                // soft all-round glow + deeper shading under the card
                boxShadow: '0 2px 6px rgba(57,24,74,0.06), 0 28px 50px -18px rgba(57,24,74,0.35)',
              }}>
              {study.facts.length > 0 && (
                <dl className="bg-neutral-light dark:bg-background-6 flex flex-wrap justify-center gap-x-8 gap-y-2 px-6 py-4 text-sm md:justify-start md:px-10">
                  {study.facts.map((f) => (
                    <div key={f.label} className="flex gap-1.5">
                      <dt className="dark:text-accent/55 text-neutral-dark/55">{f.label}:</dt>
                      <dd className="dark:text-accent text-neutral-dark font-bold">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <ul
                className={cn(
                  'grid grid-cols-1 px-4 py-2 sm:grid-cols-2 md:px-6',
                  study.stats.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
                )}>
                {study.stats.map((stat, i) => (
                  <li
                    key={stat.label}
                    className={cn(
                      'relative px-4 py-8 md:px-6',
                      // odd count on tablet: last stat fills the row (no empty cell)
                      study.stats.length % 2 === 1 && i === study.stats.length - 1 && 'sm:col-span-2 lg:col-span-1',
                    )}>
                    {/* short inset divider before every stat except the first */}
                    {i > 0 && (
                      <span
                        className={cn(
                          'bg-brand-secondary-200 absolute top-6 bottom-6 left-0 w-px dark:bg-white/10',
                          'hidden lg:block',
                        )}
                        aria-hidden="true"
                      />
                    )}
                    <p
                      className="dark:text-accent text-neutral-dark mb-3 font-extrabold whitespace-nowrap"
                      style={{ fontSize: 'clamp(26px, 2.4vw, 36px)', lineHeight: 1, letterSpacing: '-0.03em' }}>
                      {stat.value}
                    </p>
                    <span
                      className={cn('mb-3 block h-1 w-8 rounded-full', i % 2 ? 'bg-brand-cta' : 'bg-brand-secondary-dark')}
                      aria-hidden="true"
                    />
                    <p className="dark:text-accent/65 text-neutral-dark/65 text-sm leading-relaxed">{stat.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </>
  );
};

export default CaseStudyHero;
