import RevealAnimation from '@/components/animation/RevealAnimation';
import { ArrowIcon } from '@/components/industries/IndustryShared';
import { ICaseStudyCard } from '@/interface/caseStudies';
import { caseStudyHref } from '@/utils/caseStudyConstants';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import CaseStudyIcon from './CaseStudyIcon';
import { Eyebrow, sectionTitleClass } from './CaseStudyShared';

/* "Pick your industry": one tile per case study */
const CaseStudiesIndustries = ({ studies }: { studies: ICaseStudyCard[] }) => {
  if (!studies.length) return null;

  return (
    <section className="dark:bg-background-6 bg-white pt-14 pb-16 md:pt-16 md:pb-20" aria-labelledby="pick-industry-heading">
      <div className="main-container">
        <div className="mb-8 flex flex-col items-center gap-3 text-center md:flex-row md:items-start md:justify-between md:text-left lg:items-end">
          <RevealAnimation delay={0.1}>
            <div>
              <Eyebrow>Explore by industry</Eyebrow>
              <h2 id="pick-industry-heading" className={sectionTitleClass}>
                Pick your{' '}
                <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">industry</span>
              </h2>
            </div>
          </RevealAnimation>
          <p className="dark:text-accent/50 text-neutral-dark/50 text-sm">Client names are kept private.</p>
        </div>

        <RevealAnimation delay={0.15}>
          <ul
            className={cn(
              'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5',
              studies.length >= 5 ? 'lg:grid-cols-5' : studies.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
            )}>
            {studies.map((s) => (
              <li key={s.slug}>
                <Link
                  href={caseStudyHref(s.slug)}
                  className="group dark:bg-background-5 border-brand-secondary-200 hover:border-brand-secondary/40 flex h-full flex-col rounded-3xl border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)] md:p-6 dark:border-white/10">
                  <span className="from-brand-primary-900 to-brand-primary text-brand-cta mb-5 flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br transition-transform duration-300 group-hover:-rotate-6">
                    <CaseStudyIcon name={s.icon} className="size-5" />
                  </span>
                  <h3 className="dark:text-accent text-neutral-dark group-hover:text-brand-secondary-dark mb-2 text-lg leading-snug font-bold transition-colors duration-300">
                    {s.industry}
                  </h3>
                  <p className="dark:text-accent/65 text-neutral-dark/65 mb-5 text-sm leading-snug">
                    <strong className="text-brand-cta font-bold">{s.card.stat.value}</strong> {s.card.statShort || s.card.stat.label}
                  </p>
                  <span className="text-brand-secondary-dark mt-auto inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3">
                    Read the story
                    <ArrowIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default CaseStudiesIndustries;
