import CaseStudiesGrid from '@/components/resources/case-studies/CaseStudiesGrid';
import CaseStudiesHero from '@/components/resources/case-studies/CaseStudiesHero';
import CaseStudiesIndustries from '@/components/resources/case-studies/CaseStudiesIndustries';
import CaseStudiesOverview from '@/components/resources/case-studies/CaseStudiesOverview';
import CaseStudiesResultsTable from '@/components/resources/case-studies/CaseStudiesResultsTable';
import CaseStudiesStickyBar from '@/components/resources/case-studies/CaseStudiesStickyBar';
import IndustryL2Section5 from '@/components/industries/industries-l2/IndustryL2Section5';
import IndustryL2Section9 from '@/components/industries/industries-l2/IndustryL2Section9';
import { getCaseStudyCards } from '@/utils/caseStudies';
import { caseStudyContact, DEFAULT_APPROACH } from '@/utils/caseStudyConstants';
import { defaultMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

/* SEO: Activ8_Asia_Case_Studies_Main_Page_Content_and_UI.docx */
const title = 'BPO Case Studies: Real Results | Activ8 Asia';
const description =
  'Real results from Activ8 Asia: shorter calls, higher sales and more calls answered on time for ride-hailing, restaurant, payments and education clients.';

export const metadata: Metadata = {
  ...defaultMetadata,
  title,
  description,
  keywords: [
    'BPO case studies',
    'contact centre case studies',
    'call centre outsourcing results',
    'customer support outsourcing Sri Lanka',
  ],
  alternates: { canonical: '/resources/case-studies/' },
  openGraph: { ...defaultMetadata.openGraph, title, description, url: '/resources/case-studies/' },
};

const CaseStudiesPage = () => {
  const studies = getCaseStudyCards();
  const operations = studies.reduce((n, s) => n + s.operationsCount, 0);
  const industries = new Set(studies.map((s) => s.industry)).size;

  return (
    <main className="bg-white">
      <CaseStudiesHero studies={studies} operations={operations} />
      <CaseStudiesIndustries studies={studies} />
      <CaseStudiesOverview clients={studies.length} industries={industries} operations={operations} />
      <CaseStudiesGrid studies={studies} />
      <CaseStudiesResultsTable studies={studies} />
      <IndustryL2Section5 process={DEFAULT_APPROACH} />
      <IndustryL2Section9
        contact={caseStudyContact(
          'Want results like these for your business?',
          'results like these',
          "Tell us a little about your business. We'll come back with a simple plan built around your goals.",
        )}
        industryName="Case Studies"
        source="case-studies-hub"
      />
      <CaseStudiesStickyBar
        text={
          <>
            Real results for <strong className="dark:text-accent text-neutral-dark">{industries} industries</strong>. Want results
            like these?
          </>
        }
      />
    </main>
  );
};

export default CaseStudiesPage;
