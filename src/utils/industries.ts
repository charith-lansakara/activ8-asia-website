import {
  IIndustryHubCard,
  IIndustryHubStoryCard,
  IIndustryL1,
  IIndustryL2,
  IIndustrySectorCard,
} from '@/interface/industries';
import { getAllCaseStudySlugs } from './caseStudies';
import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';
import { INDUSTRY_CONTACT_ID } from './industryConstants';

const INDUSTRIES_DIR = path.join(process.cwd(), 'src', 'data', 'industries');
const L2_DIR = path.join(INDUSTRIES_DIR, 'level-2');
const L3_DIR = path.join(INDUSTRIES_DIR, 'level-3');
const L1_FILE = path.join(INDUSTRIES_DIR, 'level-1', 'industries.md');

const L1_REQUIRED_KEYS = ['hero', 'groups', 'proof', 'adapt', 'results', 'contact'] as const;
const L2_REQUIRED_KEYS = ['hero', 'sectors', 'proof', 'process', 'why', 'security', 'contact'] as const;

const listMarkdown = (dir: string): string[] =>
  fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')) : [];

const stripExt = (file: string) => file.replace(/\.md$/, '');

/** Reads frontmatter only and returns a plain, serialisable object. */
const readFrontmatter = (filePath: string): Record<string, unknown> => {
  const raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '').trimStart(); // strip BOM + leading blank lines
  const { data } = matter(raw);
  return JSON.parse(JSON.stringify(data));
};

const assertKeys = (data: Record<string, unknown>, keys: readonly string[], filePath: string) => {
  const missing = keys.filter((k) => data[k] === undefined);
  if (missing.length) {
    throw new Error(
      `[industries] ${path.relative(process.cwd(), filePath)} is missing frontmatter: ${missing.join(', ')}. ` +
        `Check the file starts with "---" and the YAML indentation is correct.`,
    );
  }
};

/* ================= Level 3 (sub-industry pages, coming later) ================= */

/** L3 slugs inside one L2 folder: level-3/<parentSlug>/*.md */
export const getIndustryL3Slugs = (parentSlug: string): string[] =>
  listMarkdown(path.join(L3_DIR, parentSlug)).map(stripExt);

/* ================= Level 2 ================= */

export const getAllIndustryL2Slugs = (): string[] => listMarkdown(L2_DIR).map(stripExt);

export const getIndustryL2 = (slug: string): IIndustryL2 | null => {
  const file = path.join(L2_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const data = readFrontmatter(file);
  assertKeys(data, L2_REQUIRED_KEYS, file);

  return { ...data, slug } as unknown as IIndustryL2;
};

/** All L2 industry hubs sorted by `order`. */
export const getAllIndustryL2 = (): IIndustryL2[] =>
  getAllIndustryL2Slugs()
    .flatMap((slug) => {
      try {
        const industry = getIndustryL2(slug);
        return industry ? [industry] : [];
      } catch (err) {
        console.warn((err as Error).message);
        return [];
      }
    })
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

/**
 * Sector cards for the "Industries we support" grid.
 * If the L3 file doesn't exist yet, the card points to the closing form instead of a 404.
 */
export const getIndustrySectorCards = (industry: IIndustryL2): IIndustrySectorCard[] => {
  const built = new Set(getIndustryL3Slugs(industry.slug));

  return industry.sectors.items.map((item) => {
    const hasPage = built.has(item.slug);
    return {
      ...item,
      hasPage,
      href: hasPage ? `/industries/${industry.slug}/${item.slug}/` : `#${INDUSTRY_CONTACT_ID}`,
    };
  });
};

/* ================= Level 1 (/industries/ main page) ================= */

export const getIndustryL1 = (): IIndustryL1 => {
  const data = readFrontmatter(L1_FILE);
  assertKeys(data, L1_REQUIRED_KEYS, L1_FILE);
  return data as unknown as IIndustryL1;
};

/** L3 page if built, otherwise the sub-industry card on the L2 hub (same rule as the navbar) */
const subIndustryHref = (parentSlug: string, slug: string, built: Set<string>) =>
  built.has(slug) ? `/industries/${parentSlug}/${slug}/` : `/industries/${parentSlug}/#industry-${slug}`;

/**
 * Hub cards for the main page, built from each L2 .md:
 * card copy from `hub`, sub-industry links from `sectors.items`.
 * Add a new L2 file (with a `hub` block) and it appears here automatically.
 */
export const getIndustryHubCards = (industries: IIndustryL2[] = getAllIndustryL2()): IIndustryHubCard[] =>
  industries.map((industry) => {
    const built = new Set(getIndustryL3Slugs(industry.slug));
    const hub = industry.hub;
    return {
      slug: industry.slug,
      href: `/industries/${industry.slug}/`,
      tag: hub?.tag ?? industry.title,
      title: hub?.title ?? industry.title,
      descriptor: hub?.descriptor ?? '',
      description: hub?.description ?? industry.hero.description,
      icon: hub?.icon ?? 'briefcase',
      ctaLabel: hub?.ctaLabel ?? `Explore ${industry.title}`,
      links: industry.sectors.items.map((item) => ({
        title: item.title,
        href: subIndustryHref(industry.slug, item.slug, built),
      })),
    };
  });

/** One result story per hub (from `hub.story`); links only when the case study page exists */
export const getIndustryHubStories = (industries: IIndustryL2[] = getAllIndustryL2()): IIndustryHubStoryCard[] => {
  const caseStudies = new Set(getAllCaseStudySlugs());

  return industries.flatMap((industry) => {
    const story = industry.hub?.story;
    if (!story) return [];
    const { caseStudy, ...rest } = story;
    return [
      {
        ...rest,
        slug: industry.slug,
        tag: industry.hub?.title ?? industry.title,
        icon: industry.hub?.icon ?? 'briefcase',
        href: caseStudy && caseStudies.has(caseStudy) ? `/resources/case-studies/${caseStudy}/` : undefined,
      },
    ];
  });
};
