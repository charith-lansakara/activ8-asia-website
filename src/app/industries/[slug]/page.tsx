import IndustryL2Section1 from '@/components/industries/industries-l2/IndustryL2Section1';
import IndustryL2Section2 from '@/components/industries/industries-l2/IndustryL2Section2';
import IndustryL2Section3 from '@/components/industries/industries-l2/IndustryL2Section3';
import IndustryL2Section4 from '@/components/industries/industries-l2/IndustryL2Section4';
import IndustryL2Section5 from '@/components/industries/industries-l2/IndustryL2Section5';
import IndustryL2Section6 from '@/components/industries/industries-l2/IndustryL2Section6';
import IndustryL2Section7 from '@/components/industries/industries-l2/IndustryL2Section7';
import IndustryL2Section8 from '@/components/industries/industries-l2/IndustryL2Section8';
import IndustryL2Section9 from '@/components/industries/industries-l2/IndustryL2Section9';
import { getTestimonial } from '@/data/testimonials';
import { IIndustryStories } from '@/interface/industries';
import { getAllIndustryL2Slugs, getIndustryL2, getIndustrySectorCards } from '@/utils/industries';
import { PageSchema } from '@/components/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllIndustryL2Slugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryL2(slug);
  if (!industry) return {};

  return pageMetadata(`/industries/${slug}/`, {
    title: industry.metaTitle,
    description: industry.metaDescription,
  });
}

/** caseStudy.testimonial (id) → quote, name, role and company from src/data/testimonials.ts */
const withTestimonial = (stories?: IIndustryStories): IIndustryStories | undefined => {
  const id = stories?.caseStudy?.testimonial;
  if (!stories?.caseStudy || !id) return stories;
  const t = getTestimonial(id);
  return {
    ...stories,
    caseStudy: { ...stories.caseStudy, quote: t.quote, name: t.name, role: t.title, company: t.company },
  };
};

const IndustryL2Page = async ({ params }: Props) => {
  const { slug } = await params;
  const industry = getIndustryL2(slug);
  if (!industry) notFound();

  const sectorCards = getIndustrySectorCards(industry);
  const stories = withTestimonial(industry.stories);

  return (
    <main className="bg-background-1">
      <PageSchema route={`/industries/${slug}/`} />
      <IndustryL2Section1 hero={industry.hero} />
      <IndustryL2Section2 sectors={industry.sectors} items={sectorCards} />
      <IndustryL2Section3 proof={industry.proof} />
      {stories && <IndustryL2Section4 stories={stories} />}
      <IndustryL2Section5 process={industry.process} />
      <IndustryL2Section6 why={industry.why} />
      <IndustryL2Section7 security={industry.security} />
      {industry.faq && <IndustryL2Section8 faq={industry.faq} />}
      <IndustryL2Section9 contact={industry.contact} industryName={industry.title} />
    </main>
  );
};

export default IndustryL2Page;
