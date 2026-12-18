import BlogContent from '@/components/blog-details/BlogContent';
import CTA from '@/components/shared/cta/CTA';
import { JsonLd } from '@/components/shared/JsonLd';
import { SITE_NAME } from '@/utils/generateMetaData';
import getMarkDownContent from '@/utils/getMarkDownContent';
import getMarkDownData from '@/utils/getMarkDownData';
import { absoluteUrl, pageMetadata } from '@/utils/seo';
import { Metadata } from 'next';

export async function generateStaticParams() {
  const blogs = getMarkDownData('src/data/blogs');
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

type Props = { params: Promise<{ slug: string }> };

/* "November 5, 2026" -> ISO date for structured data */
const isoDate = (value: unknown) => {
  const d = new Date(String(value ?? ''));
  return Number.isNaN(d.getTime()) ? undefined : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; // local date parts, so it never shifts a day with the time zone
};

/* each post gets its own title, description and canonical (metaTitle / metaDescription in the .md) */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data } = getMarkDownContent('src/data/blogs/', slug);

  const title = String(data.metaTitle || `${data.title} | ${SITE_NAME}`);
  const description = String(data.metaDescription || data.description || '');
  const meta = pageMetadata(`/resources/blog/${slug}/`, { title, description });
  const image = typeof data.thumbnail === 'string' ? data.thumbnail : undefined;

  return {
    ...meta,
    authors: [{ name: String(data.author || SITE_NAME) }],
    openGraph: {
      ...meta.openGraph,
      type: 'article',
      publishedTime: isoDate(data.publishDate),
      authors: [String(data.author || SITE_NAME)],
      ...(image && { images: [{ url: image, alt: String(data.title) }] }),
    },
    twitter: { ...meta.twitter, ...(image && { images: [image] }) },
  };
}

const page = async ({ params }: Props) => {
  const slug = (await params).slug;
  const blogContent = getMarkDownContent('src/data/blogs/', slug);

  const safeBlog = {
    data: blogContent.data as {
      title: string;
      author: string;
      authorImage: string;
      publishDate: string;
      readTime: string;
      thumbnail: string;
      tag?: string;
      description?: string;
      faqs?: { question: string; answer: string }[];
      [key: string]: unknown;
    },
    content: blogContent.content,
  };

  const url = absoluteUrl(`/resources/blog/${slug}/`);
  const articleSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: safeBlog.data.title,
    description: safeBlog.data.metaDescription || safeBlog.data.description,
    image: safeBlog.data.thumbnail ? absoluteUrl('/').replace(/\/$/, '') + safeBlog.data.thumbnail : undefined,
    datePublished: isoDate(safeBlog.data.publishDate),
    author: /team/i.test(safeBlog.data.author)
      ? { '@type': 'Organization', name: safeBlog.data.author }
      : { '@type': 'Person', name: safeBlog.data.author, jobTitle: safeBlog.data.authorRole },
    publisher: { '@id': `${absoluteUrl('/')}#organization` },
    inLanguage: 'en',
  };
  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: absoluteUrl('/resources/blog/') },
      { '@type': 'ListItem', position: 3, name: safeBlog.data.title, item: url },
    ],
  };

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <JsonLd data={[articleSchema, breadcrumbSchema]} />
      <BlogContent blog={safeBlog} />
      {/* <CTA
        className="dark:bg-background-7 bg-white"
        badgeClass="!badge-yellow-v2"
        badgeText="Get started"
        ctaHeading="Build a complete website using the assistance"
        description="Start your free trial today and see your ideas come to life easily and creatively."
        ctaBtnText="Get started"
      /> */}
    </main>
  );
};

export default page;
