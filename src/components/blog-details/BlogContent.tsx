import Image, { StaticImageData } from 'next/image';
import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import RevealAnimation from '../animation/RevealAnimation';
import BlogFaqs, { BlogFaqItem } from './BlogFaqs';

interface BlogFrontmatter {
  title: string;
  author: string;
  authorRole?: string; // e.g. 'Head of Operations, Activ8 Asia'
  authorBio?: string; // 1 to 2 sentences shown under the article
  authorImage: string;
  publishDate: string;
  readTime: string;
  thumbnail: string;
  tag?: string;
  description?: string;
  faqs?: BlogFaqItem[];
  [key: string]: unknown;
}

// Explicit spacing for every block-level markdown element. This guarantees
// consistent gaps between paragraphs, lists, and headings regardless of what
// the underlying `.details-body` / prose CSS does, since list items sitting
// directly against the next paragraph (no margin) was the root cause of the
// cramped spacing seen between checklist items and following text.
/* "November 5, 2026" -> "2026-11-05" for <time dateTime> */
const isoDate = (value: string) => {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; // local date parts, so it never shifts a day with the time zone
};

const markdownComponents = {
  // the post title is the page's only H1, so any '# heading' in the markdown becomes an H2
  h1: ({ ...props }) => <h2 className="mt-12 mb-5 first:mt-0" {...props} />,
  p: ({ ...props }) => <p className="mb-6 last:mb-0" {...props} />,
  ul: ({ ...props }) => <ul className="mb-6 list-none space-y-2 last:mb-0" {...props} />,
  ol: ({ ...props }) => <ol className="mb-6 list-outside list-decimal space-y-2 pl-5 last:mb-0" {...props} />,
  li: ({ ...props }) => <li className="leading-relaxed" {...props} />,
  h2: ({ ...props }) => <h2 className="mt-12 mb-5 first:mt-0" {...props} />,
  h3: ({ ...props }) => <h3 className="mt-12 mb-5 first:mt-0" {...props} />,
  h4: ({ ...props }) => <h4 className="mt-10 mb-4 first:mt-0" {...props} />,
  blockquote: ({ ...props }) => <blockquote className="my-6" {...props} />,
  img: ({ ...props }) => <img className="my-8 rounded-2xl" {...props} />,
};

const BlogContent = ({ blog }: { blog: { data: BlogFrontmatter; content: string } }) => {
  return (
    <section className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-[88px] xl:pt-[180px] xl:pb-[200px]">
      <div className="main-container">
        <div className="mx-auto max-w-[1209px] space-y-3">
          <RevealAnimation delay={0.1}>
            <h1 className="text-heading-5 sm:text-heading-4 md:text-heading-3 xl:text-heading-2 max-w-[884px]">
              {blog.data.title}
            </h1>
          </RevealAnimation>
          <div className="flex items-center gap-3">
            <RevealAnimation delay={0.2}>
              <figure className="size-12 overflow-hidden rounded-full bg-(image:--color-gradient-13)">
                <Image
                  src={blog.data.authorImage as string | StaticImageData}
                  className="object-cover object-center"
                  alt={blog.data.author}
                  width={48}
                  height={48}
                  loading="lazy"
                />
              </figure>
            </RevealAnimation>
            <div>
              <RevealAnimation delay={0.3}>
                <p className="text-tagline-1 text-secondary dark:text-accent font-medium">
                  {blog.data.author}
                  {blog.data.authorRole && (
                    <span className="text-secondary/60 dark:text-accent/60 font-normal"> · {blog.data.authorRole}</span>
                  )}
                </p>
              </RevealAnimation>
              <RevealAnimation delay={0.4}>
                <time
                  dateTime={isoDate(blog.data.publishDate)}
                  className="text-tagline-2 text-secondary/60 dark:text-accent/60 flex items-center gap-2 font-normal">
                  {blog.data.publishDate} <span>•</span> {blog.data.readTime}
                </time>
              </RevealAnimation>
            </div>
          </div>
        </div>
        <RevealAnimation delay={0.4}>
          <figure className="my-10 max-w-full overflow-hidden rounded-lg md:my-[70px] md:rounded-4xl">
            <Image
              src={blog.data.thumbnail as string | StaticImageData}
              className="h-full w-full object-cover object-center"
              alt={blog.data.title}
              width={1200}
              height={700}
            />
          </figure>
        </RevealAnimation>
        {/* Blog details-body */}

        <RevealAnimation delay={0.5}>
          <article className="details-body">
            <ReactMarkdown rehypePlugins={[[rehypeSlug]]} components={markdownComponents}>
              {blog.content}
            </ReactMarkdown>
          </article>
        </RevealAnimation>

        {/* about the author (authorBio in the frontmatter) */}
        {blog.data.authorBio && (
          <aside
            className="border-brand-secondary-200 mx-auto mt-14 flex max-w-[1209px] items-start gap-4 rounded-3xl border bg-white p-6 md:p-8 dark:border-white/10 dark:bg-white/5"
            aria-label="About the author">
            <figure className="size-14 shrink-0 overflow-hidden rounded-full">
              <Image
                src={blog.data.authorImage as string | StaticImageData}
                className="h-full w-full object-cover object-center"
                alt={blog.data.author}
                width={56}
                height={56}
                loading="lazy"
              />
            </figure>
            <div>
              <p className="text-secondary dark:text-accent font-semibold">About {blog.data.author}</p>
              {blog.data.authorRole && <p className="text-tagline-2 mb-2">{blog.data.authorRole}</p>}
              <p className="text-tagline-2">{blog.data.authorBio}</p>
            </div>
          </aside>
        )}

        {/* FAQ block - only renders when this post's frontmatter has faqs */}
        <BlogFaqs faqs={blog.data.faqs} />
      </div>
    </section>
  );
};

export default BlogContent;
