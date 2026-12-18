import RevealAnimation from '@/components/animation/RevealAnimation';
import { ArrowIcon } from '@/components/industries/IndustryShared';
import { ICaseStudyCard } from '@/interface/caseStudies';
import { CASE_STUDY_CONTACT_HREF, caseStudyHref } from '@/utils/caseStudyConstants';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { Eyebrow, sectionTitleClass } from './CaseStudyShared';

/* "Real results. Real targets." comparison table + dark CTA band */
const CaseStudiesResultsTable = ({ studies }: { studies: ICaseStudyCard[] }) => {
  if (!studies.length) return null;

  return (
    <section className="bg-neutral-light dark:bg-background-5 py-16 md:py-20 lg:py-24" aria-labelledby="cs-table-heading">
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="mx-auto mb-10 max-w-[760px] text-center lg:mx-0 lg:text-left">
            <Eyebrow>Proven outsourcing results</Eyebrow>
            <h2 id="cs-table-heading" className={`${sectionTitleClass} mb-4`}>
              Real results. Real targets.{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Your business could be next.
              </span>
            </h2>
            <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">
              Every number below was measured against the client&apos;s own target. Find the result you want for your business,
              then let&apos;s talk about how we&apos;d deliver it.
            </p>
          </div>
        </RevealAnimation>

        {/* table (desktop) */}
        <RevealAnimation delay={0.15}>
          <div className="dark:bg-background-6 hidden overflow-hidden rounded-3xl bg-white shadow-3 md:block">
            <table className="w-full text-left text-sm">
              <thead className="from-brand-primary-900 via-brand-primary-700 to-brand-primary bg-gradient-to-br text-white">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Industry</th>
                  <th scope="col" className="px-6 py-4 font-semibold">What we ran</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Top result</th>
                  <th scope="col" className="px-6 py-4 text-right font-semibold">Case study</th>
                </tr>
              </thead>
              <tbody>
                {studies.map((s, i) => (
                  <tr
                    key={s.slug}
                    className={cn(
                      'border-brand-secondary-200 hover:bg-brand-secondary-50 border-t transition-colors dark:border-white/10',
                      i % 2 === 1 && 'bg-neutral-light',
                    )}>
                    <th scope="row" className="dark:text-accent text-neutral-dark px-6 py-4 font-bold">{s.category}</th>
                    <td className="dark:text-accent/65 text-neutral-dark/65 px-6 py-4">{s.card.meta}</td>
                    <td className="dark:text-accent/80 text-neutral-dark/80 px-6 py-4">
                      <strong className="text-brand-cta font-extrabold">{s.card.stat.value}</strong> {s.card.stat.label}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={caseStudyHref(s.slug)}
                        className="text-brand-secondary-dark hover:text-brand-cta inline-flex items-center gap-1.5 font-semibold whitespace-nowrap underline underline-offset-4">
                        Read the story
                        <ArrowIcon className="size-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealAnimation>

        {/* stacked rows (mobile) */}
        <ul className="space-y-3 md:hidden">
          {studies.map((s) => (
            <li key={s.slug}>
              <Link
                href={caseStudyHref(s.slug)}
                className="dark:bg-background-6 block rounded-2xl bg-white p-5 shadow-3">
                <p className="dark:text-accent text-neutral-dark mb-1 flex items-center justify-between gap-3 font-bold">
                  {s.category}
                  <span className="dark:text-accent/55 text-neutral-dark/55 text-xs font-medium">{s.card.meta}</span>
                </p>
                <p className="dark:text-accent/80 text-neutral-dark/80 mb-3 text-sm">
                  <strong className="text-brand-cta font-extrabold">{s.card.stat.value}</strong> {s.card.stat.label}
                </p>
                <span className="text-brand-secondary-dark inline-flex items-center gap-1.5 text-sm font-semibold">
                  Read the story
                  <ArrowIcon className="size-3.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA band */}
        <RevealAnimation delay={0.2}>
          <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary mt-6 flex flex-col items-center gap-6 rounded-3xl bg-gradient-to-br px-6 text-center md:px-10 lg:flex-row lg:justify-between lg:text-left"
            style={{ paddingTop: '40px', paddingBottom: '40px' }}>
            <div>
              <p className="mb-1 text-xl font-extrabold text-white md:text-2xl">Want numbers like these in your business?</p>
              <p className="text-sm text-white/70">
                Book a free 30-minute call. We&apos;ll look at your targets and show you how our team would hit them.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-center gap-4 sm:flex-row">
              <Link
                href={CASE_STUDY_CONTACT_HREF}
                className="bg-brand-cta hover:bg-brand-cta-hover rounded-full px-6 py-3 text-sm font-semibold text-white transition-colors duration-300">
                Book a Discovery Call
              </Link>
              <a href="#results-plan" className="text-sm font-semibold text-white underline underline-offset-4 hover:text-white">
                Get a free results plan
              </a>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default CaseStudiesResultsTable;
