import { ArrowIcon } from '@/components/industries/IndustryShared';
import { ICaseStudyCard } from '@/interface/caseStudies';
import { caseStudyHref } from '@/utils/caseStudyConstants';
import Link from 'next/link';
import CaseStudyIcon from './CaseStudyIcon';
import { Tick } from './CaseStudyShared';

const MAX_TAGS = 3;

/* Case study card: "full" on the Layer 1 grid, "compact" in "More success stories" (Layer 2) */
const CaseStudyCard = ({ study, compact = false }: { study: ICaseStudyCard; compact?: boolean }) => {
  const { card } = study;
  const stat = compact ? (card.moreStat ?? card.stat) : card.stat;
  const title = compact ? (card.moreTitle ?? card.title) : card.title;
  const allTags = card.tags?.length ? card.tags : study.filters;
  const tags = allTags.slice(0, MAX_TAGS);
  const moreTags = allTags.length - tags.length;

  return (
    <Link
      href={caseStudyHref(study.slug)}
      className="group dark:bg-background-5 border-brand-secondary-200 hover:border-brand-secondary/40 flex h-full flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)] dark:border-white/10">
      {/* dark header */}
      <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary flex items-center justify-between gap-3 bg-gradient-to-br px-6 py-4">
        <span className="flex items-center gap-2.5">
          {study.icon && (
            <span className="text-brand-cta flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
              <CaseStudyIcon name={study.icon} className="size-4" />
            </span>
          )}
          <span className="text-brand-cta text-xs font-bold tracking-[0.14em] uppercase">{study.category}</span>
        </span>
        {!compact && card.meta && <span className="text-right text-xs font-medium text-white/70">{card.meta}</span>}
      </div>

      <div className="flex flex-1 flex-col p-6">
        {!compact && <p className="dark:text-accent/55 text-neutral-dark/55 mb-2 text-xs font-medium">{card.client}</p>}
        <h3 className="dark:text-accent text-neutral-dark group-hover:text-brand-secondary-dark mb-5 text-lg leading-snug font-bold transition-colors duration-300">
          {title}
        </h3>

        {/* headline stat in a soft panel */}
        <div className={compact ? 'mt-auto mb-5' : 'mb-5'}>
          <div className="bg-brand-cta-soft dark:bg-background-6 flex items-center gap-3 rounded-2xl px-4 py-3.5">
            <span
              className="from-brand-secondary-dark to-brand-cta shrink-0 bg-gradient-to-r bg-clip-text font-extrabold text-transparent"
              style={{ fontSize: 'clamp(26px, 2.4vw, 32px)', lineHeight: 1, letterSpacing: '-0.03em' }}>
              {stat.value}
            </span>
            <span className="dark:text-accent/75 text-neutral-dark/75 text-xs leading-snug font-semibold">{stat.label}</span>
          </div>
        </div>

        {!compact && (
          <>
            <ul className="mb-5 space-y-2">
              {card.highlights.map((h) => (
                <li key={h} className="dark:text-accent/75 text-neutral-dark/75 flex items-start gap-2 text-sm leading-snug">
                  <Tick className="mt-0.5" />
                  {h}
                </li>
              ))}
            </ul>

            {tags.length > 0 && (
              <ul className="mt-auto mb-6 flex flex-wrap gap-1.5" aria-label="Services">
                {tags.map((t) => (
                  <li key={t} className="bg-brand-secondary-50 text-brand-secondary-dark rounded-full px-2.5 py-1 text-[11px] font-semibold">
                    {t}
                  </li>
                ))}
                {moreTags > 0 && (
                  <li className="bg-neutral-light text-neutral-dark/60 rounded-full px-2.5 py-1 text-[11px] font-semibold">
                    +{moreTags} more
                  </li>
                )}
              </ul>
            )}
          </>
        )}

        <span className="text-brand-secondary-dark inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3">
          Read the story
          <ArrowIcon />
        </span>
      </div>
    </Link>
  );
};

export default CaseStudyCard;
