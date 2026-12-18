import RevealAnimation from '@/components/animation/RevealAnimation';
import { HeadingText } from '@/components/industries/IndustryShared';
import { ICaseStudy, ICaseStudyMetric } from '@/interface/caseStudies';
import { Eyebrow, sectionTitleClass } from '../CaseStudyShared';

/* ---------- bar widths from the real values ---------- */

/** "20%" -> 20, "90%+" -> 90, "98–99%" -> 99, "<1%" -> 1, "85.21%" -> 85.21 */
const toPercent = (value: string): number | null => {
  const m = value.match(/(\d+(?:\.\d+)?)\s*%/);
  return m ? Number(m[1]) : null;
};

/** "6:37" -> 397 (s), "5–10 min" -> 600 (s, upper end), "2 min 53 s" -> 173 (s) */
const toSeconds = (value: string): number | null => {
  const clock = value.match(/(\d+):(\d{2})/);
  if (clock) return Number(clock[1]) * 60 + Number(clock[2]);
  const mins = value.match(/(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+(?:\.\d+)?))?\s*min/);
  if (mins) {
    const secs = value.match(/(\d+)\s*s\b/);
    return Number(mins[2] ?? mins[1]) * 60 + (secs ? Number(secs[1]) : 0);
  }
  return null;
};

const clamp = (n: number) => Math.max(2, Math.min(100, n));

/** Returns [beforeWidth, afterWidth] in % */
const barWidths = (m: ICaseStudyMetric): [number, number] => {
  // percentages: the bar shows the value itself (capped at 100%)
  const pb = toPercent(m.before.value);
  const pa = toPercent(m.after.value);
  if (pb !== null && pa !== null) return [clamp(pb), clamp(pa)];

  // times: scaled against the longer of the two
  const sb = toSeconds(m.before.value);
  const sa = toSeconds(m.after.value);
  if (sb !== null && sa !== null) {
    const max = Math.max(sb, sa) || 1;
    return [clamp((sb / max) * 100), clamp((sa / max) * 100)];
  }

  // anything else: use the widths set in the .md file
  return [clamp(m.before.bar), clamp(m.after.bar)];
};

/* "What changed, in numbers": before / after bars */
const CaseStudyNumbers = ({ numbers }: { numbers: NonNullable<ICaseStudy['numbers']> }) => {
  if (!numbers.metrics.length) return null;

  return (
    <section className="dark:bg-background-6 bg-white pb-16 md:pb-20 lg:pb-24" aria-labelledby="case-numbers-heading">
      <div className="main-container">
        <div className="mb-8 flex flex-col items-center gap-4 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <RevealAnimation delay={0.1}>
            <div>
              <Eyebrow>Before and after</Eyebrow>
              <h2 id="case-numbers-heading" className={sectionTitleClass}>
                <HeadingText text={numbers.heading || 'What changed, in numbers'} highlight={numbers.highlight} />
              </h2>
            </div>
          </RevealAnimation>
          <div className="dark:text-accent/60 text-neutral-dark/60 flex flex-wrap gap-5 text-sm">
            <span className="inline-flex items-center gap-2">
              <span className="bg-brand-secondary-200 size-3 rounded" aria-hidden="true" />
              Before, or the target
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="bg-brand-cta size-3 rounded" aria-hidden="true" />
              With Activ8 Asia
            </span>
          </div>
        </div>

        <RevealAnimation delay={0.15}>
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {numbers.metrics.map((m) => {
              const [beforeW, afterW] = barWidths(m);
              const rows = [
                { row: m.before, width: beforeW, after: false },
                { row: m.after, width: afterW, after: true },
              ];
              return (
                <li
                  key={m.label}
                  className="dark:bg-background-5 border-brand-secondary-200 rounded-3xl border bg-white p-6 md:p-7 dark:border-white/10">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <h3 className="dark:text-accent text-neutral-dark text-base leading-snug font-bold">{m.label}</h3>
                    {m.note && <span className="dark:text-accent/50 text-neutral-dark/50 shrink-0 pt-1 text-xs">{m.note}</span>}
                  </div>
                  <dl className="space-y-4">
                    {rows.map(({ row, width, after }) => (
                      <div
                        key={row.label}
                        className="items-center"
                        style={{ display: 'grid', gridTemplateColumns: '84px minmax(0, 1fr) auto', columnGap: '12px' }}>
                        <dt
                          className={
                            after ? 'dark:text-accent text-neutral-dark text-sm font-bold' : 'dark:text-accent/60 text-neutral-dark/60 text-sm'
                          }>
                          {row.label}
                        </dt>
                        <dd className={after ? 'bg-brand-cta-soft overflow-hidden rounded-full' : 'bg-neutral-light dark:bg-background-6 overflow-hidden rounded-full'} style={{ height: '10px' }}>
                          <span
                            className={after ? 'bg-brand-cta block h-full rounded-full' : 'bg-brand-secondary-200 block h-full rounded-full'}
                            style={{ width: `${width}%` }}
                            aria-hidden="true"
                          />
                        </dd>
                        <dd
                          className={after ? 'text-brand-cta text-right text-base font-extrabold' : 'dark:text-accent/80 text-neutral-dark/80 text-right text-sm font-semibold'}
                          style={{ minWidth: '56px', whiteSpace: 'nowrap' }}>
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </li>
              );
            })}
          </ul>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default CaseStudyNumbers;
