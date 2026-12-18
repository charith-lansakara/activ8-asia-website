import LifeStoryGallery from '@/components/company/life-at-activ8-asia/life-l2/LifeStoryGallery';
import LifeStoryHero from '@/components/company/life-at-activ8-asia/life-l2/LifeStoryHero';
import { getAllLifeSlugs, getLifeStory } from '@/utils/life';
import { pageMetadata } from '@/utils/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLifeSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = getLifeStory(slug);
  if (!story) return {};

  const title = story.metaTitle || `${story.title} | Life at Activ8 Asia`;
  const description = story.metaDescription || story.excerpt;

  const meta = pageMetadata(`/company/life-at-activ8-asia/${slug}/`, { title, description });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: 'article', images: [{ url: story.image, alt: story.title }] },
    twitter: { ...meta.twitter, images: [story.image] },
  };
}

const LifeStoryPage = async ({ params }: Props) => {
  const { slug } = await params;
  const story = getLifeStory(slug);
  if (!story) notFound();

  return (
    <main className="bg-white">
      <LifeStoryHero story={story} />
      {story.gallery && story.gallery.length > 0 && <LifeStoryGallery images={story.gallery} title={story.title} />}
    </main>
  );
};

export default LifeStoryPage;
