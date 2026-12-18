import CSRStoryGallery from '@/components/company/csr-community/csr-l2/CSRStoryGallery';
import CSRStoryHero from '@/components/company/csr-community/csr-l2/CSRStoryHero';
import { getAllCsrSlugs, getCsrStory } from '@/utils/csr';
import { JsonLd } from '@/components/shared/JsonLd';
import { ICsrStory } from '@/interface/csr';
import { absoluteUrl, pageMetadata } from '@/utils/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCsrSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = getCsrStory(slug);
  if (!story) return {};

  const title = story.metaTitle || `${story.title} | CSR & Community | Activ8 Asia`;
  const description = story.metaDescription || story.excerpt;

  const meta = pageMetadata(`/company/csr-community/${slug}/`, { title, description });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: 'article', images: [{ url: story.image, alt: story.title }] },
    twitter: { ...meta.twitter, images: [story.image] },
  };
}

/* Article schema (from the SEO spreadsheet template, one per CSR story) */
const articleSchema = (story: ICsrStory) => {
  const home = absoluteUrl('/'); // https://activ8.asia/
  const url = absoluteUrl(`/company/csr-community/${story.slug}/`);
  const date = story.date ? String(story.date).slice(0, 10) : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: (story.heading || story.title).slice(0, 110),
    description: story.metaDescription || story.excerpt,
    image: `${home.replace(/\/$/, '')}${story.image}`,
    ...(date && { datePublished: date, dateModified: date }),
    author: { '@id': `${home}#organization` },
    publisher: { '@id': `${home}#organization` },
    mainEntityOfPage: url,
  };
};

const CSRStoryPage = async ({ params }: Props) => {
  const { slug } = await params;
  const story = getCsrStory(slug);
  if (!story) notFound();

  return (
    <main className="bg-white">
      <JsonLd data={[articleSchema(story)]} />
      <CSRStoryHero story={story} />
      {story.gallery && story.gallery.length > 0 && <CSRStoryGallery images={story.gallery} title={story.title} />}
    </main>
  );
};

export default CSRStoryPage;
