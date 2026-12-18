import { ICaseStudy, ICaseStudyCard } from '@/interface/caseStudies';
import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

const CASE_STUDIES_DIR = path.join(process.cwd(), 'src', 'data', 'case-studies');
const REQUIRED_KEYS = ['category', 'industry', 'card', 'hero', 'overview', 'operations', 'contact'] as const;

/** Reads frontmatter only and returns a plain, serialisable object. */
const readFrontmatter = (filePath: string): Record<string, unknown> => {
  const raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '').trimStart(); // strip BOM + leading blank lines
  const { data } = matter(raw);
  return JSON.parse(JSON.stringify(data));
};

export const getAllCaseStudySlugs = (): string[] =>
  fs.existsSync(CASE_STUDIES_DIR)
    ? fs
        .readdirSync(CASE_STUDIES_DIR)
        .filter((f) => f.endsWith('.md'))
        .map((f) => f.replace(/\.md$/, ''))
    : [];

export const getCaseStudy = (slug: string): ICaseStudy | null => {
  const file = path.join(CASE_STUDIES_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const data = readFrontmatter(file);
  const missing = REQUIRED_KEYS.filter((k) => data[k] === undefined);
  if (missing.length) {
    throw new Error(
      `[case-studies] ${path.relative(process.cwd(), file)} is missing frontmatter: ${missing.join(', ')}. ` +
        `Check the file starts with "---" and the YAML indentation is correct.`,
    );
  }

  return { filters: [], facts: [], stats: [], ...data, slug } as unknown as ICaseStudy;
};

/** All case studies sorted by `order` */
export const getAllCaseStudies = (): ICaseStudy[] =>
  getAllCaseStudySlugs()
    .flatMap((slug) => {
      try {
        const study = getCaseStudy(slug);
        return study ? [study] : [];
      } catch (err) {
        console.warn((err as Error).message);
        return [];
      }
    })
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const toCaseStudyCard = (s: ICaseStudy): ICaseStudyCard => ({
  slug: s.slug,
  category: s.category,
  icon: s.icon,
  industry: s.industry,
  operationsCount: s.operations?.items?.length ?? 0,
  filters: s.filters ?? [],
  card: s.card,
});

export const getCaseStudyCards = (): ICaseStudyCard[] => getAllCaseStudies().map(toCaseStudyCard);
