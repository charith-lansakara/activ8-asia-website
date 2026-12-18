import { ICsrCard, ICsrStory } from '@/interface/csr';
import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

const CSR_DIR = path.join(process.cwd(), 'src', 'data', 'csr');
const REQUIRED_KEYS = ['title', 'tag', 'excerpt', 'description', 'image'] as const;

export const CSR_BASE_PATH = '/company/csr-community';
export const csrStoryHref = (slug: string) => `${CSR_BASE_PATH}/${slug}/`;

/** Reads frontmatter only and returns a plain, serialisable object. */
const readFrontmatter = (filePath: string): Record<string, unknown> => {
  const raw = fs.readFileSync(filePath, 'utf8').replace(/^﻿/, '').trimStart(); // strip BOM + leading blank lines
  const { data } = matter(raw);
  return JSON.parse(JSON.stringify(data));
};

export const getAllCsrSlugs = (): string[] =>
  fs.existsSync(CSR_DIR)
    ? fs
        .readdirSync(CSR_DIR)
        .filter((f) => f.endsWith('.md'))
        .map((f) => f.replace(/\.md$/, ''))
    : [];

export const getCsrStory = (slug: string): ICsrStory | null => {
  const file = path.join(CSR_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const data = readFrontmatter(file);
  const missing = REQUIRED_KEYS.filter((k) => data[k] === undefined);
  if (missing.length) {
    throw new Error(
      `[csr] ${path.relative(process.cwd(), file)} is missing frontmatter: ${missing.join(', ')}. ` +
        `Check the file starts with "---" and the YAML indentation is correct.`,
    );
  }

  return { ...data, slug } as unknown as ICsrStory;
};

/** All stories sorted by `order`, then title. */
export const getAllCsrStories = (): ICsrStory[] =>
  getAllCsrSlugs()
    .flatMap((slug) => {
      try {
        const story = getCsrStory(slug);
        return story ? [story] : [];
      } catch (err) {
        console.warn((err as Error).message);
        return [];
      }
    })
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title));

/** Cards for the CSR page, in `order`. */
export const getCsrCards = (): ICsrCard[] =>
  getAllCsrStories().map((s) => ({
    slug: s.slug,
    title: s.title,
    tag: s.tag,
    excerpt: s.excerpt,
    image: s.cardImage || s.image,
  }));

/** "Para one\n\nPara two" -> ["Para one", "Para two"] */
export const toParagraphs = (text: string): string[] =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean);

