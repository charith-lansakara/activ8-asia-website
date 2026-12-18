import RevealAnimation from '@/components/animation/RevealAnimation';
import { DotPattern, HeadingText } from '@/components/industries/IndustryShared';
import { ICaseStudy, ICaseStudyOperation } from '@/interface/caseStudies';
import { CheckDot, Eyebrow, sectionTitleClass, TrendIcon } from '../CaseStudyShared';

const pad = (n: number) => String(n).padStart(2, '0');

const ListCard = ({ title, items, tone }: { title: string; items: string[]; tone: 'challenge' | 'action' }) => (
  <div
    className={
      tone === 'challenge'
        ? 'dark:bg-background-5 border-brand-secondary-200 h-full rounded-3xl border bg-white p-6 md:p-7 dark:border-white/10'
        : 'bg-brand-secondary-50 dark:bg-background-5 h-full rounded-3xl p-6 md:p-7'
    }>
    <p className="dark:text-accent/60 text-neutral-dark/60 mb-4 flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase">
      <span
        className={
          tone === 'challenge'
            ? 'bg-brand-cta-soft text-brand-cta flex size-8 items-center justify-center rounded-lg'
            : 'text-brand-secondary-dark flex size-8 items-center justify-center rounded-lg bg-white'
        }
        aria-hidden="true">
        {tone === 'challenge' ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 8v4.5M12 15.5h.01" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
            <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" strokeLinecap="round" />
          </svg>
        )}
      </span>
      {title}
    </p>
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="dark:text-accent/75 text-neutral-dark/75 flex items-start gap-3 leading-relaxed">
          <span
            className={tone === 'challenge' ? 'bg-brand-cta mt-2.5 size-1.5 shrink-0 rounded-full' : 'bg-brand-secondary-dark mt-2.5 size-1.5 shrink-0 rounded-full'}
            aria-hidden="true"
          />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const Operation = ({ op, index, total }: { op: ICaseStudyOperation; index: number; total: number }) => (
  <article className={index > 0 ? 'border-brand-secondary-200 border-t pt-10 md:pt-12 dark:border-white/10' : ''}>
    {/* header */}
    <RevealAnimation delay={0.1}>
      <div className="mb-6 flex items-start gap-4">
        <span className="from-brand-primary-900 to-brand-primary text-brand-cta flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-lg font-extrabold">
          {pad(index + 1)}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="dark:text-accent text-neutral-dark text-xl leading-tight font-extrabold md:text-2xl">{op.title}</h3>
          {op.summary && <p className="dark:text-accent/65 text-neutral-dark/65 mt-1 leading-relaxed">{op.summary}</p>}
        </div>
        {total > 1 && (
          <span className="dark:text-accent/50 text-neutral-dark/50 hidden shrink-0 pt-2 text-sm font-semibold md:block">
            Operation {index + 1} of {total}
          </span>
        )}
      </div>
    </RevealAnimation>

    {/* challenge + what we did */}
    <RevealAnimation delay={0.15}>
      <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <ListCard title="The challenge" items={op.challenge} tone="challenge" />
        <ListCard title="What we did" items={op.actions} tone="action" />
      </div>
    </RevealAnimation>

    {/* results */}
    <RevealAnimation delay={0.2}>
      <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-3xl bg-gradient-to-br p-6 shadow-[0_30px_80px_rgba(0,0,0,0.25)] md:p-8">
        <DotPattern />
        <span className="bg-brand-cta/20 pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full blur-3xl" aria-hidden="true" />
        <div className="relative mb-6 flex items-center justify-between gap-4">
          <h4 className="flex items-center gap-3 text-xl font-extrabold text-white md:text-2xl">
            <span className="bg-brand-cta flex size-11 items-center justify-center rounded-xl text-white">
              <TrendIcon />
            </span>
            The results
          </h4>
          <span className="text-brand-cta hidden text-xs font-bold tracking-[0.14em] uppercase md:block">What changed</span>
        </div>
        <ul className="relative grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {op.results.map((r) => (
            <li key={r} className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 md:p-5">
              <CheckDot />
              <span className="text-sm leading-relaxed font-semibold text-white md:text-[15px]">{r}</span>
            </li>
          ))}
        </ul>
      </div>
    </RevealAnimation>

    {/* why it matters */}
    {op.whyItMatters && (
      <RevealAnimation delay={0.25}>
        <div className="bg-brand-cta mt-4 flex flex-col gap-2 rounded-2xl px-6 py-5 sm:flex-row sm:items-center sm:gap-6 md:px-8">
          <span className="shrink-0 text-xs font-bold tracking-[0.14em] text-white/80 uppercase">Why it matters</span>
          <p className="text-base font-semibold text-white md:text-lg">{op.whyItMatters}</p>
        </div>
      </RevealAnimation>
    )}
  </article>
);

/* "The problem, what we did, and what happened" */
const CaseStudyOperations = ({ operations }: { operations: ICaseStudy['operations'] }) => {
  const total = operations.items.length;
  if (!total) return null;

  return (
    <section className="dark:bg-background-6 bg-white pb-16 md:pb-20 lg:pb-24" aria-labelledby="case-operations-heading">
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="mx-auto mb-10 max-w-[820px] text-center md:mb-12 lg:mx-0 lg:text-left">
            {operations.badge && <Eyebrow>{operations.badge}</Eyebrow>}
            <h2 id="case-operations-heading" className={`${sectionTitleClass} mb-4`}>
              <HeadingText text={operations.heading} highlight={operations.highlight} />
            </h2>
            {operations.intro && (
              <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">{operations.intro}</p>
            )}
          </div>
        </RevealAnimation>

        <div className="space-y-12 md:space-y-14">
          {operations.items.map((op, i) => (
            <Operation key={op.title} op={op} index={i} total={total} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudyOperations;
