import CaseStudyCtaBand from '@/components/resources/case-studies/case-studies-l2/CaseStudyCtaBand';
import CaseStudyGlossary from '@/components/resources/case-studies/case-studies-l2/CaseStudyGlossary';
import CaseStudyHero from '@/components/resources/case-studies/case-studies-l2/CaseStudyHero';
import CaseStudyMore from '@/components/resources/case-studies/case-studies-l2/CaseStudyMore';
import CaseStudyNumbers from '@/components/resources/case-studies/case-studies-l2/CaseStudyNumbers';
import CaseStudyOperations from '@/components/resources/case-studies/case-studies-l2/CaseStudyOperations';
import CaseStudyOverview from '@/components/resources/case-studies/case-studies-l2/CaseStudyOverview';
import IndustryL2Section5 from '@/components/industries/industries-l2/IndustryL2Section5';
import IndustryL2Section8 from '@/components/industries/industries-l2/IndustryL2Section8';
import CaseStudiesStickyBar from '@/components/resources/case-studies/CaseStudiesStickyBar';
import IndustryL2Section9 from '@/components/industries/industries-l2/IndustryL2Section9';
import { getAllCaseStudies, getAllCaseStudySlugs, getCaseStudy, toCaseStudyCard } from '@/utils/caseStudies';
import { caseStudyContact, DEFAULT_APPROACH } from '@/utils/caseStudyConstants';
import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const url = `/resources/case-studies/${slug}/`;
  return {
    ...defaultMetadata,
    title: study.metaTitle,
    description: study.metaDescription,
    keywords: study.metaKeywords,
    alternates: { canonical: url },
    openGraph: { ...defaultMetadata.openGraph, title: study.metaTitle, description: study.metaDescription, url, type: 'article' },
  };
}

const CaseStudyPage = async ({ params }: Props) => {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const all = getAllCaseStudies();
  const others = all.filter((s) => s.slug !== slug).slice(0, 3).map(toCaseStudyCard);

  return (
    <main className="bg-white">
      <CaseStudyHero study={study} all={all.map((s) => ({ slug: s.slug, category: s.category }))} />
      <CaseStudyOverview study={study} />
      {study.numbers && <CaseStudyNumbers numbers={study.numbers} />}
      <CaseStudyOperations operations={study.operations} />
      <IndustryL2Section5 process={study.approach ?? DEFAULT_APPROACH} />
      {study.glossary && <CaseStudyGlossary glossary={study.glossary} />}
      {study.faq && <IndustryL2Section8 faq={study.faq} />}
      <CaseStudyCtaBand cta={study.cta} />
      <CaseStudyMore studies={others} />
      <IndustryL2Section9
        contact={caseStudyContact(study.contact.heading, study.contact.highlight, study.contact.description)}
        industryName={`Case study: ${study.category}`}
        source={`case-study: ${study.slug}`}
      />
      {study.sticky && <CaseStudiesStickyBar text={study.sticky} />}
    </main>
  );
};

export default CaseStudyPage;
