import { getAllCareerSlugs } from '@/utils/careers';
import { getAllCaseStudySlugs } from '@/utils/caseStudies';
import { getAllCsrSlugs } from '@/utils/csr';
import { DEFAULT_URL } from '@/utils/generateMetaData';
import getMarkDownData from '@/utils/getMarkDownData';
import { getAllIndustryL2Slugs } from '@/utils/industries';
import { getAllLifeSlugs } from '@/utils/life';
import { getAllL2Slugs, getAllL3Params } from '@/utils/solutions';
import type { MetadataRoute } from 'next';

/* ---------------------------------------------------------------------------
 * /sitemap.xml, generated at build time (static export).
 * Built from the same data as the pages, so every new .md page (solution,
 * industry, blog post, job, CSR or Life story, case study) is added automatically.
 * Do NOT also put a sitemap.xml in /public (it would clash with this file).
 * ------------------------------------------------------------------------- */

export const dynamic = 'force-static';

const ORIGIN = DEFAULT_URL.replace(/\/$/, '');
const BUILD_DATE = new Date();

const toDate = (value: unknown): Date => {
  const d = new Date(String(value ?? ''));
  return Number.isNaN(d.getTime()) ? BUILD_DATE : new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
};

const entry = (
  route: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'monthly',
  lastModified: Date = BUILD_DATE,
): MetadataRoute.Sitemap[number] => ({
  url: `${ORIGIN}${route}`,
  lastModified,
  changeFrequency,
  priority,
});

export default function sitemap(): MetadataRoute.Sitemap {
  const blogs = getMarkDownData('src/data/blogs');

  return [
    // core pages
    entry('/', 1.0, 'weekly'),
    entry('/solutions/', 0.9, 'monthly'),
    entry('/industries/', 0.9, 'monthly'),
    entry('/contact-us/', 0.8, 'yearly'),

    // solutions
    ...getAllL2Slugs().map((slug) => entry(`/solutions/${slug}/`, 0.8)),
    ...getAllL3Params().map(({ slug, subSlug }) => entry(`/solutions/${slug}/${subSlug}/`, 0.7)),

    // industries
    ...getAllIndustryL2Slugs().map((slug) => entry(`/industries/${slug}/`, 0.8)),

    // company
    entry('/company/about-us/', 0.9),
    entry('/company/global-presence/', 0.7),
    entry('/company/careers/', 0.7, 'weekly'),
    ...getAllCareerSlugs().map((slug) => entry(`/company/careers/${slug}/`, 0.6, 'weekly')),
    entry('/company/csr-community/', 0.6),
    ...getAllCsrSlugs().map((slug) => entry(`/company/csr-community/${slug}/`, 0.5, 'yearly')),
    entry('/company/life-at-activ8-asia/', 0.8),
    ...getAllLifeSlugs().map((slug) => entry(`/company/life-at-activ8-asia/${slug}/`, 0.5, 'yearly')),

    // resources
    entry('/resources/blog/', 0.8, 'weekly'),
    ...blogs.map((post) => entry(`/resources/blog/${post.slug}/`, 0.6, 'yearly', toDate(post.publishDate))),
    entry('/resources/case-studies/', 0.7),
    ...getAllCaseStudySlugs().map((slug) => entry(`/resources/case-studies/${slug}/`, 0.6)),
    entry('/resources/faqs/', 0.6),
    entry('/resources/glossary/', 0.6),

    // legal
    entry('/privacy-policy/', 0.3, 'yearly'),
    entry('/terms-conditions/', 0.3, 'yearly'),
  ];
}
