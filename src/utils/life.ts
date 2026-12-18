import { ILifeCard, ILifeStory } from '@/interface/life';
import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

const LIFE_DIR = path.join(process.cwd(), 'src', 'data', 'life-at-activ8-asia');
const REQUIRED_KEYS = ['title', 'tag', 'excerpt', 'description', 'image'] as const;

export const LIFE_BASE_PATH = '/company/life-at-activ8-asia';
export const lifeStoryHref = (slug: string) => `${LIFE_BASE_PATH}/${slug}/`;

/** Reads frontmatter only and returns a plain, serialisable object. */
const readFrontmatter = (filePath: string): Record<string, unknown> => {
  const raw = fs.readFileSync(filePath, 'utf8').replace(/^﻿/, '').trimStart(); // strip BOM + leading blank lines
  const { data } = matter(raw);
  return JSON.parse(JSON.stringify(data));
};

export const getAllLifeSlugs = (): string[] =>
  fs.existsSync(LIFE_DIR)
    ? fs
        .readdirSync(LIFE_DIR)
        .filter((f) => f.endsWith('.md'))
        .map((f) => f.replace(/\.md$/, ''))
    : [];

export const getLifeStory = (slug: string): ILifeStory | null => {
  const file = path.join(LIFE_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const data = readFrontmatter(file);
  const missing = REQUIRED_KEYS.filter((k) => data[k] === undefined);
  if (missing.length) {
    throw new Error(
      `[life] ${path.relative(process.cwd(), file)} is missing frontmatter: ${missing.join(', ')}. ` +
        `Check the file starts with "---" and the YAML indentation is correct.`,
    );
  }

  return { ...data, slug } as unknown as ILifeStory;
};

/** All stories sorted by `order`, highest first, then title. */
export const getAllLifeStories = (): ILifeStory[] =>
  getAllLifeSlugs()
    .flatMap((slug) => {
      try {
        const story = getLifeStory(slug);
        return story ? [story] : [];
      } catch (err) {
        console.warn((err as Error).message);
        return [];
      }
    })
    .sort((a, b) => (b.order ?? -1) - (a.order ?? -1) || a.title.localeCompare(b.title));

/** Cards for the Life at Activ8 Asia page, in `order`. */
export const getLifeCards = (): ILifeCard[] =>
  getAllLifeStories().map((s) => ({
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

