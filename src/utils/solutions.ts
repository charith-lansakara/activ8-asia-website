import { IL2CapabilityItem, ISolutionL2, ISolutionL2Card, ISolutionL3Page } from '@/interface/solutions';
import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

const SERVICES_DIR = path.join(process.cwd(), 'src', 'data', 'solutions');
const L2_DIR = path.join(SERVICES_DIR, 'level-2');
const L3_DIR = path.join(SERVICES_DIR, 'level-3');

const L2_REQUIRED_KEYS = ['hero', 'overview', 'capabilities', 'process', 'cta'] as const;
const L3_REQUIRED_KEYS = ['hero', 'stats', 'why', 'whatYouGet', 'process', 'faq', 'quoteForm', 'cta'] as const;
const L3_AI_REQUIRED_KEYS = ['hero', 'features', 'assessment'] as const; // template: ai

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
      `[solutions] ${path.relative(process.cwd(), filePath)} is missing frontmatter: ${missing.join(', ')}. ` +
        `Check the file starts with "---" and the YAML indentation is correct.`,
    );
  }
};

/* ================= Level 3 ================= */

/** L3 slugs inside one L2 practice folder: level-3/<parentSlug>/*.md */
export const getL3Slugs = (parentSlug: string): string[] =>
  listMarkdown(path.join(L3_DIR, parentSlug)).map(stripExt);

export const getL3 = (parentSlug: string, slug: string): ISolutionL3Page | null => {
  const file = path.join(L3_DIR, parentSlug, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const data = readFrontmatter(file);
  assertKeys(data, data.template === 'ai' ? L3_AI_REQUIRED_KEYS : L3_REQUIRED_KEYS, file);

  return { ...data, slug, parentSlug } as unknown as ISolutionL3Page;
};

/** All L3 solutions in a practice, sorted by `order`. */
export const getAllL3 = (parentSlug: string): ISolutionL3Page[] =>
  getL3Slugs(parentSlug)
    .flatMap((slug) => {
      try {
        const solution = getL3(parentSlug, slug);
        return solution ? [solution] : [];
      } catch (err) {
        console.warn((err as Error).message);
        return [];
      }
    })
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

/** Card data for the L2 capabilities grid and L3 "Related solutions", built from the L3 files. */
export const getL3Cards = (parentSlug: string): IL2CapabilityItem[] =>
  getAllL3(parentSlug).map((s) => {
    const title = s.card?.title ?? s.title;
    const { before, highlight, after } = s.hero.heading;

    return {
      slug: s.slug,
      title,
      heading: s.card?.heading ?? `${before}${highlight ? ` ${highlight}` : ''}${after ?? ''}`,
      description: s.card?.description ?? s.metaDescription,
      ctaLabel: s.card?.ctaLabel ?? `Explore ${title}`,
      icon: s.card?.icon ?? 'briefcase',
    };
  });

/* ================= Level 2 ================= */

export const getAllL2Slugs = (): string[] => listMarkdown(L2_DIR).map(stripExt);

export const getL2 = (slug: string): ISolutionL2 | null => {
  const file = path.join(L2_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const data = readFrontmatter(file);
  assertKeys(data, L2_REQUIRED_KEYS, file);

  return { ...data, slug } as unknown as ISolutionL2;
};

/** All L2 solutions sorted by `order`. */
export const getAllL2 = (): ISolutionL2[] =>
  getAllL2Slugs()
    .map((slug) => getL2(slug))
    .filter((s): s is ISolutionL2 => s !== null)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

/** Card data for the L1 /solutions practices grid. */
export const getL2Cards = (): ISolutionL2Card[] =>
  getAllL2().map((s) => ({
    slug: s.slug,
    title: s.card?.title ?? s.title,
    description: s.card?.description ?? s.hero.description,
    icon: s.card?.icon ?? 'briefcase',
    linkLabel: s.card?.linkLabel,
    // fallback: first 4 L3 solution titles if no tags are set
    tags: s.card?.tags ?? getL3Cards(s.slug).slice(0, 4).map((i) => i.title),
  }));

/** Every { slug, subSlug } pair for generateStaticParams. */
export const getAllL3Params = (): { slug: string; subSlug: string }[] =>
  getAllL2Slugs().flatMap((slug) => getL3Slugs(slug).map((subSlug) => ({ slug, subSlug })));