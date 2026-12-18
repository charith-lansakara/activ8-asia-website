import RevealAnimation from '@/components/animation/RevealAnimation';
import { HeadingText, isCta } from '@/components/industries/IndustryShared';
import { ICaseStudy } from '@/interface/caseStudies';
import { cn } from '@/utils/cn';
import { Eyebrow, sectionTitleClass } from '../CaseStudyShared';

/* "Jargon buster": plain-English terms used on the page */
const CaseStudyGlossary = ({ glossary }: { glossary: NonNullable<ICaseStudy['glossary']> }) => {
  if (!glossary.items.length) return null;

  // DefinedTermSet structured data (helps "what is..." searches)
  const termSchema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: glossary.heading || 'What these numbers mean',
    hasDefinedTerm: glossary.items.map((item) => ({ '@type': 'DefinedTerm', name: item.term, description: item.text })),
  };

  return (
    <section className="dark:bg-background-6 bg-white py-16 md:py-20 lg:py-24" aria-labelledby="case-glossary-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(termSchema) }} />
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="mx-auto mb-10 max-w-[820px] text-center md:mb-12 lg:mx-0 lg:text-left">
            <Eyebrow>Jargon buster</Eyebrow>
            <h2 id="case-glossary-heading" className={`${sectionTitleClass} mb-4`}>
              <HeadingText text={glossary.heading || 'What these numbers mean'} highlight={glossary.highlight} />
            </h2>
            {glossary.description && (
              <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-lg">{glossary.description}</p>
            )}
          </div>
        </RevealAnimation>

        <RevealAnimation delay={0.15}>
          <dl className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {glossary.items.map((item, i) => (
              <div
                key={item.term}
                className={cn(
                  'dark:bg-background-5 border-brand-secondary-200 relative overflow-hidden rounded-3xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 md:p-7 dark:border-white/10',
                  isCta(i) ? 'hover:border-brand-cta/30' : 'hover:border-brand-secondary/40',
                )}>
                <span
                  className={cn(
                    'absolute inset-y-0 left-0 w-1 bg-gradient-to-b',
                    isCta(i) ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                  )}
                  aria-hidden="true"
                />
                <dt className="dark:text-accent text-neutral-dark mb-2 text-base font-bold md:text-lg">{item.term}</dt>
                <dd className="dark:text-accent/70 text-neutral-dark/70 text-sm leading-relaxed md:text-[15px]">{item.text}</dd>
              </div>
            ))}
          </dl>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default CaseStudyGlossary;
