import RevealAnimation from '@/components/animation/RevealAnimation';
import { ArrowIcon } from '@/components/industries/IndustryShared';
import { ICaseStudyCard } from '@/interface/caseStudies';
import Link from 'next/link';
import CaseStudyCard from '../CaseStudyCard';
import { Eyebrow, sectionTitleClass } from '../CaseStudyShared';

/* "More success stories": up to 3 other case studies */
const CaseStudyMore = ({ studies }: { studies: ICaseStudyCard[] }) => {
  if (!studies.length) return null;

  return (
    <section className="bg-neutral-light dark:bg-background-5 py-16 md:py-20 lg:py-24" aria-labelledby="case-more-heading">
      <div className="main-container">
        <div className="mb-10 flex flex-col items-center gap-4 text-center md:flex-row md:items-start md:justify-between md:text-left lg:items-end">
          <RevealAnimation delay={0.1}>
            <div>
              <Eyebrow>Keep reading</Eyebrow>
              <h2 id="case-more-heading" className={sectionTitleClass}>
                More{' '}
                <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                  success stories
                </span>
              </h2>
            </div>
          </RevealAnimation>
          <Link
            href="/resources/case-studies/"
            className="text-brand-secondary-dark hover:text-brand-cta inline-flex items-center gap-2 font-semibold transition-all duration-300 hover:gap-3">
            See all case studies
            <ArrowIcon />
          </Link>
        </div>

        <RevealAnimation delay={0.15}>
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {studies.map((s) => (
              <li key={s.slug}>
                <CaseStudyCard study={s} compact />
              </li>
            ))}
          </ul>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default CaseStudyMore;
