import fallbackFeaturedImage from '@public/images/home/what_to_look.jpg';
import { cn } from '@/utils/cn';
import getMarkDownData from '@/utils/getMarkDownData';
import Image from 'next/image';
import Link from 'next/link';
import { ReactNode } from 'react';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/Button';

/* ---------- config ---------- */
const BLOG_DIR = 'src/data/blogs';
const BLOG_BASE = '/resources/blog';
const LIMIT = 4;

/* ---------- types ---------- */
interface BlogPost {
  slug: string;
  title: string;
  description: string;
  tag: string;
  publishDate: string | Date;
  readTime?: string;
  thumbnail?: string;
  alt?: string;
  keyPoints?: string[];
}

interface Article {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  points?: string[];
  date: string;
  readTime?: string;
  href: string;
  thumbnail?: string;
  alt?: string;
  cover: string;
  icon: ReactNode;
}

/* ---------- decoration pool (cycled per card) ---------- */
const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const decorations: { cover: string; icon: ReactNode }[] = [
  {
    cover: 'from-brand-primary-900 via-brand-primary-700 to-brand-primary',
    icon: (
      <svg {...iconProps}>
        <path d="M3 12h4l2-5 4 10 2-5h6" />
      </svg>
    ),
  },
  {
    cover: 'from-brand-cta via-brand-secondary-dark to-brand-primary',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6L12 3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    cover: 'from-brand-secondary-dark via-brand-secondary to-brand-secondary-light',
    icon: (
      <svg {...iconProps}>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1M16 11l2 2 4-4" />
      </svg>
    ),
  },
  {
    cover: 'from-brand-secondary-dark via-brand-primary to-brand-primary',
    icon: (
      <svg {...iconProps}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="M20 20l-4.2-4.2M8.5 11l1.8 1.8 3.2-3.3" />
      </svg>
    ),
  },
];

/* ---------- data ---------- */
const toTime = (d: string | Date) => new Date(d).getTime() || 0;

const formatDate = (d: string | Date) =>
  new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

const getLatestArticles = (): Article[] => {
  const blogs = getMarkDownData(BLOG_DIR) as unknown as BlogPost[];

  return [...blogs]
    .sort((a, b) => toTime(b.publishDate) - toTime(a.publishDate))
    .slice(0, LIMIT)
    .map((blog, i) => {
      const deco = decorations[i % decorations.length];
      return {
        id: blog.slug,
        category: blog.tag,
        title: blog.title,
        excerpt: blog.description,
        points: Array.isArray(blog.keyPoints) ? blog.keyPoints.slice(0, 3) : undefined,
        date: formatDate(blog.publishDate),
        readTime: blog.readTime,
        href: `${BLOG_BASE}/${blog.slug}`,
        thumbnail: blog.thumbnail,
        alt: blog.alt,
        cover: deco.cover,
        icon: deco.icon,
      };
    });
};

/* ---------- ui helpers ---------- */
const isCta = (index: number) => index % 2 === 1;

const Meta = ({ date }: { date: string }) => (
  <div className="text-secondary/50 dark:text-accent/50 flex items-center gap-2 text-xs font-medium">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
    <span>{date}</span>
  </div>
);

const Cover = ({ article }: { article: Article }) => (
  <div className={`relative h-full overflow-hidden bg-gradient-to-br ${article.cover}`} aria-hidden="true">
    <span
      className="absolute inset-0 opacity-[0.12]"
      style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
        backgroundSize: '18px 18px',
      }}
    />
    <span className="absolute -top-10 -right-10 size-40 rounded-full bg-white/15 blur-2xl" />
    <span className="absolute -bottom-12 -left-8 size-32 rounded-full border border-white/20" />
    <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-3">
      <span className="flex size-14 items-center justify-center rounded-3xl border border-white/25 bg-white/15 text-white shadow-[0_20px_40px_rgba(0,0,0,0.15)] backdrop-blur [&_svg]:size-7">
        {article.icon}
      </span>
    </div>
  </div>
);

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" className="size-2.5" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- section ---------- */
const Section11 = () => {
  const articles = getLatestArticles();
  if (!articles.length) return null;

  const [featured, ...rest] = articles;

  return (
    <section
      id="insights"
      className="relative overflow-hidden py-[50px] lg:py-[100px]"
      aria-labelledby="insights-heading">
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-10 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-10 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="space-y-12 lg:space-y-[70px]">
          {/* heading */}
          <div className="grid grid-cols-1 items-start gap-6 text-center lg:grid-cols-12 lg:gap-12 lg:text-left">
            <div className="space-y-4 lg:col-span-7">
              <RevealAnimation delay={0.1}>
                <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase">
                  <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                  News &amp; Insights
                </span>
              </RevealAnimation>
              <RevealAnimation delay={0.15}>
                <h2
                  id="insights-heading"
                  className="text-secondary dark:text-accent text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                  Insights From Our{' '}
                  <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                    BPO Team
                  </span>
                </h2>
              </RevealAnimation>
            </div>

            {/* right: description + button, so the header fills the row */}
            <div className="flex flex-col items-center gap-6 lg:col-span-5 lg:items-start">
              <RevealAnimation delay={0.2}>
                <p className="text-secondary/70 dark:text-accent/70 border-brand-cta mx-auto max-w-[520px] lg:mx-0 lg:border-l-2 lg:pl-4">
                  Practical guidance on outsourcing, operations and compliance, from the people who deliver it every
                  day.
                </p>
              </RevealAnimation>
              <RevealAnimation delay={0.25}>
                <div className="shrink-0 lg:pl-[18px]">
                  <LinkButton
                    href={BLOG_BASE}
                    btnClass="btn-lg-v2 border-0 !bg-brand-secondary-dark !text-white hover:!bg-brand-primary">
                    View All Insights
                  </LinkButton>
                </div>
              </RevealAnimation>
            </div>
          </div>

          {/* cards */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            {/* featured */}
            <RevealAnimation delay={0.2} className={cn('h-full', rest.length ? 'lg:col-span-7' : 'lg:col-span-12')}>
              <article className="group dark:bg-background-5 border-brand-secondary-200 hover:border-brand-secondary/40 relative flex h-full flex-col overflow-hidden rounded-4xl border bg-white transition-all duration-500 hover:shadow-[0_30px_70px_rgba(127,68,159,0.15)] dark:border-white/10">
                <div className="relative min-h-[240px] flex-1 overflow-hidden md:min-h-[300px]">
                  <Image
                    src={featured.thumbnail || fallbackFeaturedImage}
                    alt={featured.alt || 'Activ8 Asia insights'}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="from-brand-primary-900/70 via-brand-primary-900/10 absolute inset-0 bg-gradient-to-t to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute top-5 left-5 flex items-center gap-2">
                    <span className="text-brand-secondary-dark rounded-full bg-white px-3 py-1 text-xs font-semibold">
                      {featured.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      <span className="bg-brand-cta size-1.5 rounded-full" aria-hidden="true" />
                      Latest
                    </span>
                  </div>
                </div>

                <span
                  className="from-brand-secondary-dark to-brand-cta h-1 w-full bg-gradient-to-r"
                  aria-hidden="true"
                />

                <div className="p-7 lg:p-8">
                  <Meta date={featured.date} />
                  <h3 className="text-secondary dark:text-accent group-hover:text-brand-secondary-dark mt-3 mb-3 text-2xl leading-[125%] font-semibold transition-colors duration-300 lg:text-[28px]">
                    <Link href={featured.href} className="after:absolute after:inset-0">
                      {featured.title}
                    </Link>
                  </h3>
                  <p className="text-secondary/70 dark:text-accent/70 mb-5">{featured.excerpt}</p>

                  {featured.points && featured.points.length > 0 && (
                    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-3" aria-label="Key takeaways">
                      {featured.points.map((point, i) => {
                        const cta = isCta(i);
                        return (
                          <li
                            key={point}
                            className={cn(
                              'text-secondary/80 dark:text-accent/80 flex items-start gap-2 rounded-2xl p-3 text-sm dark:bg-white/5',
                              cta ? 'bg-brand-cta/5' : 'bg-brand-secondary-50',
                            )}>
                            <span
                              className={cn(
                                'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full text-white',
                                cta ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                              )}>
                              <CheckIcon />
                            </span>
                            {point}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </article>
            </RevealAnimation>

            {/* compact list */}
            {rest.length > 0 && (
              <div className="flex flex-col gap-5 lg:col-span-5 lg:gap-6">
                {rest.map((article, i) => {
                  const cta = isCta(i);
                  return (
                    <RevealAnimation key={article.id} delay={0.3 + i * 0.1} className="flex flex-1">
                      <article
                        className={cn(
                          'group dark:bg-background-5 border-brand-secondary-200 relative flex flex-1 overflow-hidden rounded-3xl border bg-white transition-all duration-500 hover:-translate-y-0.5 dark:border-white/10',
                          cta
                            ? 'hover:border-brand-cta/30 hover:shadow-[0_20px_50px_rgba(252,71,71,0.12)]'
                            : 'hover:border-brand-secondary/40 hover:shadow-[0_20px_50px_rgba(127,68,159,0.15)]',
                        )}>
                        <div className="relative w-[96px] shrink-0 sm:w-[130px]">
                          <Cover article={article} />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col p-5">
                          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={cn(
                                'rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-[0.12em] uppercase',
                                cta
                                  ? 'bg-brand-cta/10 text-brand-cta'
                                  : 'bg-brand-secondary-100 text-brand-secondary-dark',
                              )}>
                              {article.category}
                            </span>
                            <Meta date={article.date} />
                          </div>
                          <h3
                            className={cn(
                              'text-secondary dark:text-accent mb-2 text-base leading-snug font-semibold transition-colors duration-300 sm:text-lg',
                              cta ? 'group-hover:text-brand-cta' : 'group-hover:text-brand-secondary-dark',
                            )}>
                            <Link href={article.href} className="after:absolute after:inset-0">
                              {article.title}
                            </Link>
                          </h3>
                          <p className="text-secondary/65 dark:text-accent/65 line-clamp-2 text-sm leading-relaxed">
                            {article.excerpt}
                          </p>
                        </div>
                      </article>
                    </RevealAnimation>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section11;
