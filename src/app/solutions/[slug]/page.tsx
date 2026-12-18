import SolutionL2Section1 from '@/components/solutions/solutions-l2/SolutionL2Section1';
import SolutionL2Section2 from '@/components/solutions/solutions-l2/SolutionL2Section2';
import SolutionL2Section3 from '@/components/solutions/solutions-l2/SolutionL2Section3';
import SolutionL2Section4 from '@/components/solutions/solutions-l2/SolutionL2Section4';
import SolutionL2Section5 from '@/components/solutions/solutions-l2/SolutionL2Section5';
import SolutionL2Section6 from '@/components/solutions/solutions-l2/SolutionL2Section6';
import SolutionL2Section7 from '@/components/solutions/solutions-l2/SolutionL2Section7';
import SolutionL2Section8 from '@/components/solutions/solutions-l2/SolutionL2Section8';
import SolutionL2SectionFAQ from '@/components/solutions/solutions-l2/SolutionL2SectionFAQ';
import { pickTestimonials, testimonials as allTestimonials } from '@/data/testimonials';
import { getAllL2Slugs, getL2, getL3Cards } from '@/utils/solutions';
import { PageSchema } from '@/components/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllL2Slugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getL2(slug);
  if (!solution) return {};

  return pageMetadata(`/solutions/${slug}/`, {
    title: solution.metaTitle,
    description: solution.metaDescription,
  });
}

const SolutionL2Page = async ({ params }: Props) => {
  const { slug } = await params;
  const solution = getL2(slug);
  if (!solution) notFound();

  const capabilityItems = getL3Cards(slug);

  // client quotes from src/data/testimonials.ts, best match for this practice first
  const testimonials = solution.testimonials && {
    ...solution.testimonials,
    items: pickTestimonials([slug], allTestimonials.length), // all quotes, best match first (carousel)
  };

  return (
    <>
      <PageSchema route={`/solutions/${slug}/`} />
      <SolutionL2Section1 hero={solution.hero} overview={solution.overview} />
      <SolutionL2Section2 capabilities={solution.capabilities} items={capabilityItems} parentSlug={solution.slug} />
      {solution.midCta && <SolutionL2Section6 cta={solution.midCta} headingId="mid-cta-heading" />}
      <SolutionL2Section3 process={solution.process} />
      {solution.agenticAi && <SolutionL2Section7 agenticAi={solution.agenticAi} />}
      {solution.outcomes && <SolutionL2Section4 outcomes={solution.outcomes} />}
      {solution.smarterOps && <SolutionL2Section8 smarterOps={solution.smarterOps} />}
      {testimonials && <SolutionL2Section5 testimonials={testimonials} />}
      {solution.faq && <SolutionL2SectionFAQ faq={solution.faq} />}
      <SolutionL2Section6 cta={solution.cta} />
    </>
  );
};

export default SolutionL2Page;
