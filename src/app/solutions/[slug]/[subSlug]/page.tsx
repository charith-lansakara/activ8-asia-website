import SolutionL3Section1 from '@/components/solutions/solutions-l3/SolutionL3Section1';
import SolutionL3Section10 from '@/components/solutions/solutions-l3/SolutionL3Section10';
import SolutionL3Section11 from '@/components/solutions/solutions-l3/SolutionL3Section11';
import SolutionL3Section2 from '@/components/solutions/solutions-l3/SolutionL3Section2';
import SolutionL3Section3 from '@/components/solutions/solutions-l3/SolutionL3Section3';
import SolutionL3Section4 from '@/components/solutions/solutions-l3/SolutionL3Section4';
import SolutionL3Section5 from '@/components/solutions/solutions-l3/SolutionL3Section5';
import SolutionL3Section6 from '@/components/solutions/solutions-l3/SolutionL3Section6';
import SolutionL3Section7 from '@/components/solutions/solutions-l3/SolutionL3Section7';
import SolutionL3Section8 from '@/components/solutions/solutions-l3/SolutionL3Section8';
import SolutionL3Section9 from '@/components/solutions/solutions-l3/SolutionL3Section9';
import SolutionL3AiSection1 from '@/components/solutions/solutions-l3-ai/SolutionL3AiSection1';
import SolutionL3AiSection2 from '@/components/solutions/solutions-l3-ai/SolutionL3AiSection2';
import SolutionL3AiSection3 from '@/components/solutions/solutions-l3-ai/SolutionL3AiSection3';
import SolutionL3AiSection4 from '@/components/solutions/solutions-l3-ai/SolutionL3AiSection4';
import SolutionL3AiSection5 from '@/components/solutions/solutions-l3-ai/SolutionL3AiSection5';
import SolutionL3AiSection6 from '@/components/solutions/solutions-l3-ai/SolutionL3AiSection6';
import { IL3RelatedItem, IL3RelatedRef, ISolutionL3 } from '@/interface/solutions';
import { pickTestimonials, testimonials as allTestimonials, toQuote } from '@/data/testimonials';
import { getAllL3Params, getL2, getL3, getL3Cards } from '@/utils/solutions';
import { PageSchema } from '@/components/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string; subSlug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllL3Params();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, subSlug } = await params;
  const solution = getL3(slug, subSlug);
  if (!solution) return {};

  return pageMetadata(`/solutions/${slug}/${subSlug}/`, {
    title: solution.metaTitle,
    description: solution.metaDescription,
  });
}

/** Sibling L3 solutions for the "Related solutions" section. */
const getRelatedItems = (solution: ISolutionL3, parentSlug: string, currentSlug: string): IL3RelatedItem[] => {
  const siblings: IL3RelatedItem[] = getL3Cards(parentSlug)
    .filter((i) => i.slug !== currentSlug)
    .map(({ slug, title, description, icon }) => ({ slug, title, description, icon }));

  const picked = solution.related?.slugs;
  if (!picked?.length) return siblings.slice(0, 3);

  return picked.reduce<IL3RelatedItem[]>((acc, entry) => {
    const ref: IL3RelatedRef = typeof entry === 'string' ? { slug: entry } : entry;
    const base = siblings.find((i) => i.slug === ref.slug);

    // sibling page exists → use its card data, with any overrides from this page
    if (base) {
      acc.push({
        ...base,
        title: ref.title ?? base.title,
        description: ref.description ?? base.description,
        icon: ref.icon ?? base.icon,
        ctaLabel: ref.ctaLabel,
      });
      return acc;
    }

    // sibling page not created yet → render from this page's own data (needs a title)
    if (ref.title) {
      acc.push({
        slug: ref.slug,
        title: ref.title,
        description: ref.description ?? '',
        icon: ref.icon ?? 'briefcase',
        ctaLabel: ref.ctaLabel,
      });
    }
    return acc;
  }, []);
};

const SolutionL3Page = async ({ params }: Props) => {
  const { slug, subSlug } = await params;
  const solution = getL3(slug, subSlug);
  const parent = getL2(slug);
  if (!solution || !parent) notFound();

  // AI template (template: ai in the .md frontmatter)
  if (solution.template === 'ai') {
    return (
      <>
        <PageSchema route={`/solutions/${slug}/${subSlug}/`} />
        <SolutionL3AiSection1 hero={solution.hero} solutionName={solution.title} />
        <SolutionL3AiSection2 features={solution.features} />
        {solution.split && <SolutionL3AiSection3 split={solution.split} />}
        {solution.steps && <SolutionL3AiSection4 steps={solution.steps} />}
        {solution.faq && <SolutionL3AiSection5 faq={solution.faq} />}
        <SolutionL3AiSection6 assessment={solution.assessment} solutionName={solution.title} />
      </>
    );
  }

  const relatedItems = getRelatedItems(solution, slug, subSlug);

  // client quotes from src/data/testimonials.ts: best match for this solution, then its practice.
  // The featured (proof) quote is not repeated in the testimonials carousel.
  const [featured] = pickTestimonials([subSlug, slug], 1);
  const proof = solution.proof && { ...solution.proof, testimonial: toQuote(featured) };
  const testimonials = solution.testimonials && {
    ...solution.testimonials,
    items: pickTestimonials([subSlug, slug], allTestimonials.length, proof ? [featured.id] : []), // all, best match first
  };

  const midCta = solution.midCta ? <SolutionL3Section11 cta={solution.midCta} headingId="mid-cta-heading" /> : null;
  const midAfterWhatYouGet = solution.midCtaPosition === 'afterWhatYouGet';

  return (
    <>
      <PageSchema route={`/solutions/${slug}/${subSlug}/`} />
      <SolutionL3Section1 hero={solution.hero} />
      <SolutionL3Section2 stats={solution.stats} label={`${solution.title} in numbers`} />
      <SolutionL3Section3 why={solution.why} />
      {!midAfterWhatYouGet && midCta}
      <SolutionL3Section4 whatYouGet={solution.whatYouGet} />
      {midAfterWhatYouGet && midCta}
      <SolutionL3Section5 process={solution.process} />
      {proof && <SolutionL3Section6 proof={proof} />}
      {testimonials && <SolutionL3Section7 testimonials={testimonials} />}
      <SolutionL3Section8 faq={solution.faq} />
      <SolutionL3Section9
        heading={solution.related?.heading ?? 'Related Solutions in This Practice'}
        parentSlug={slug}
        items={relatedItems}
      />
      <SolutionL3Section10 quoteForm={solution.quoteForm} solutionName={solution.title} />
      <SolutionL3Section11 cta={solution.cta} />
    </>
  );
};

export default SolutionL3Page;
