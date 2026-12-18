'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import { useMemo, useState } from 'react';
import { glossaryCategories, glossaryTerms, type GlossaryCategory } from '@/data/resources/glossary/glossaryData';


type CategoryFilter = 'All' | GlossaryCategory;

const NUMBER_KEY = '0-9';
const LETTERS = [NUMBER_KEY, ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

const letterOf = (term: string) => (/^[0-9]/.test(term) ? NUMBER_KEY : term[0].toUpperCase());
const anchorId = (letter: string) => `glossary-${letter === NUMBER_KEY ? '0-9' : letter}`;

/* category badge colours: purple / CTA / primary / neutral, in line with the other sections */
const badgeStyles: Record<GlossaryCategory, string> = {
  BPO: 'bg-brand-secondary-100 text-brand-secondary-dark dark:bg-white/10 dark:text-accent',
  'Customer Experience': 'bg-brand-cta/10 text-brand-cta',
  'Operational Enablement': 'bg-brand-secondary-100 text-brand-secondary-dark dark:bg-white/10 dark:text-accent',
  'Managed Operations': 'bg-brand-cta/10 text-brand-cta',
  Compliance: 'bg-brand-primary-900/10 text-brand-primary-700 dark:bg-white/10 dark:text-accent',
  General: 'bg-neutral-dark/10 text-neutral-dark/70 dark:bg-white/10 dark:text-accent/70',
};

const accentBar: Record<GlossaryCategory, string> = {
  BPO: 'bg-brand-secondary-dark',
  'Customer Experience': 'bg-brand-cta',
  'Operational Enablement': 'bg-brand-secondary-dark',
  'Managed Operations': 'bg-brand-cta',
  Compliance: 'bg-brand-primary-700',
  General: 'bg-neutral-dark/30',
};

const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-5"
    aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);

const GlossarySection1 = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: glossaryTerms.length };
    glossaryCategories.forEach((c) => {
      map[c] = glossaryTerms.filter((t) => t.category === c).length;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossaryTerms
      .filter((t) => category === 'All' || t.category === category)
      .filter((t) => !q || t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q))
      .sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base', numeric: true }));
  }, [query, category]);

  const groups = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    filtered.forEach((t) => {
      const key = letterOf(t.term);
      map.set(key, [...(map.get(key) ?? []), t]);
    });
    return LETTERS.filter((l) => map.has(l)).map((l) => ({ letter: l, terms: map.get(l)! }));
  }, [filtered]);

  const activeLetters = new Set(groups.map((g) => g.letter));
  const isFiltering = query.trim() !== '' || category !== 'All';

  const reset = () => {
    setQuery('');
    setCategory('All');
  };

  return (
    <section
      className="dark:bg-background-6 relative overflow-hidden bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="glossary-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/20 pointer-events-none absolute top-0 -left-24 size-80 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        {/* ---------- heading ---------- */}
        <div className="mx-auto max-w-[820px] text-center">
          <RevealAnimation delay={0.1}>
            <h2
              id="glossary-heading"
              className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
              Glossary{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                A–Z
              </span>
            </h2>
          </RevealAnimation>

          <RevealAnimation delay={0.15}>
            <span
              className="from-brand-secondary-dark to-brand-cta mx-auto mb-7 block h-1 w-16 rounded-full bg-gradient-to-r"
              aria-hidden="true"
            />
          </RevealAnimation>

          {/* ⚠ Intro copy is a placeholder. Client to confirm. */}
          <RevealAnimation delay={0.2}>
            <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
              Plain-English definitions of the BPO, customer experience and operations terms you will come across when
              working with Activ8 Asia.
            </p>
          </RevealAnimation>
        </div>

        {/* ---------- search + category filter ---------- */}
        <RevealAnimation delay={0.3}>
          <div className="mx-auto mt-10 max-w-[900px] md:mt-12">
            <label htmlFor="glossary-search" className="sr-only">
              Search the glossary
            </label>
            <div className="relative">
              <span
                className="dark:text-accent/50 text-neutral-dark/40 pointer-events-none absolute top-1/2 left-5 -translate-y-1/2"
                aria-hidden="true">
                <SearchIcon />
              </span>
              <input
                id="glossary-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a term, e.g. SLA, KYC or CRM"
                className="focus:border-brand-secondary focus:ring-brand-secondary/20 dark:bg-background-5 dark:text-accent text-neutral-dark placeholder:text-neutral-dark/40 border-brand-secondary-200 h-14 w-full rounded-2xl border bg-white pr-5 pl-13 text-base shadow-[0_10px_30px_rgba(51,51,51,0.05)] transition-all outline-none focus:ring-4 dark:border-white/10"
              />
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by category">
              {(['All', ...glossaryCategories] as CategoryFilter[]).map((c) => {
                const selected = category === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    aria-pressed={selected}
                    className={cn(
                      'focus-visible:ring-brand-secondary rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none',
                      selected
                        ? 'from-brand-secondary-dark to-brand-cta border-transparent bg-gradient-to-r text-white shadow-[0_8px_20px_rgba(127,68,159,0.25)]'
                        : 'border-brand-secondary-200 text-neutral-dark/70 hover:border-brand-cta/40 hover:text-brand-cta dark:text-accent/70 dark:bg-background-5 bg-white dark:border-white/10',
                    )}>
                    {c} <span className={cn('ml-1 font-normal', selected ? 'text-white/80' : 'opacity-60')}>{counts[c]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealAnimation>

        {/* ---------- A–Z jump bar ---------- */}
        <nav
          aria-label="Jump to letter"
          className="dark:bg-background-6/90 border-brand-secondary-200 sticky top-[72px] z-20 mt-10 -mx-4 border-y bg-white/90 px-4 py-3 backdrop-blur md:mt-12 lg:top-[88px] dark:border-white/10">
          <ul className="mx-auto flex max-w-[1000px] flex-wrap justify-center gap-1">
            {LETTERS.map((letter) => {
              const enabled = activeLetters.has(letter);
              return (
                <li key={letter}>
                  {enabled ? (
                    <a
                      href={`#${anchorId(letter)}`}
                      className="text-brand-secondary-dark hover:bg-brand-secondary-100 hover:text-brand-cta focus-visible:ring-brand-secondary flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-bold transition-colors focus-visible:ring-2 focus-visible:outline-none dark:text-accent dark:hover:bg-white/10">
                      {letter}
                    </a>
                  ) : (
                    <span
                      className="text-neutral-dark/25 dark:text-accent/25 flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-bold"
                      aria-disabled="true">
                      {letter}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* ---------- results ---------- */}
        <p className="dark:text-accent/60 text-neutral-dark/60 mt-6 text-center text-sm" role="status" aria-live="polite">
          {filtered.length === 0
            ? 'No terms found'
            : `Showing ${filtered.length} of ${glossaryTerms.length} terms`}
        </p>

        {filtered.length === 0 ? (
          <div className="dark:bg-background-5 border-brand-secondary-200 mx-auto mt-8 max-w-[560px] rounded-[24px] border bg-white p-8 text-center dark:border-white/10">
            <p className="dark:text-accent text-neutral-dark mb-2 text-lg font-bold">No terms match your search</p>
            <p className="dark:text-accent/70 text-neutral-dark/70 mb-6">
              Try a shorter word, check the spelling or clear the filters to see every term.
            </p>
            <button
              type="button"
              onClick={reset}
              className="from-brand-secondary-dark to-brand-cta focus-visible:ring-brand-secondary rounded-full bg-gradient-to-r px-6 py-3 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none">
              Clear search and filters
            </button>
          </div>
        ) : (
          <div className="mx-auto mt-8 max-w-[1000px] space-y-12">
            {groups.map(({ letter, terms }) => (
              <div key={letter} id={anchorId(letter)} className="scroll-mt-40 lg:scroll-mt-44">
                <div className="mb-5 flex items-center gap-4">
                  <h3 className="from-brand-secondary-dark to-brand-cta bg-gradient-to-br bg-clip-text text-4xl font-extrabold tracking-[-0.03em] text-transparent md:text-5xl">
                    {letter}
                  </h3>
                  <span className="from-brand-secondary/40 h-px flex-1 bg-gradient-to-r to-transparent" aria-hidden="true" />
                </div>

                <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {terms.map((t) => (
                    <li key={t.term}>
                      <article className="group dark:bg-background-5 border-brand-secondary-200 hover:border-brand-secondary/50 relative flex h-full flex-col overflow-hidden rounded-[22px] border bg-white p-6 pl-7 transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(127,68,159,0.12)] dark:border-white/10">
                        {/* category accent */}
                        <span
                          className={cn('absolute inset-y-0 left-0 w-1', accentBar[t.category])}
                          aria-hidden="true"
                        />

                        <div className="mb-3 flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                          <h4 className="dark:text-accent text-neutral-dark text-lg leading-snug font-bold tracking-[-0.01em]">
                            {t.term}
                          </h4>
                          <span
                            className={cn(
                              'shrink-0 rounded-full px-3 py-1 text-xs font-semibold',
                              badgeStyles[t.category],
                            )}>
                            {t.category}
                          </span>
                        </div>

                        <p className="dark:text-accent/70 text-neutral-dark/70 leading-relaxed">{t.definition}</p>

                        <p className="dark:text-accent/60 text-neutral-dark/60 border-brand-secondary-200 mt-auto border-t pt-4 text-sm dark:border-white/10 [&]:mt-5">
                          <span className="text-brand-secondary-dark dark:text-accent font-semibold">Related: </span>
                          {t.href ? (
                            <a href={t.href} className="text-brand-cta underline-offset-4 hover:underline">
                              {t.related}
                            </a>
                          ) : (
                            t.related
                          )}
                        </p>
                      </article>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {isFiltering && filtered.length > 0 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={reset}
              className="text-brand-secondary-dark focus-visible:ring-brand-secondary text-sm font-semibold underline underline-offset-4 hover:text-brand-cta focus-visible:ring-2 focus-visible:outline-none dark:text-accent">
              Clear search and filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default GlossarySection1;