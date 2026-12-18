import { ICareer, ICareerCard, ICareerOption } from '@/interface/careers';
import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

const CAREERS_DIR = path.join(process.cwd(), 'src', 'data', 'careers');
const REQUIRED_KEYS = ['title', 'department', 'location', 'employmentType', 'datePosted', 'shortDescription'] as const;

export const careerHref = (slug: string) => `/company/careers/${slug}/`;

/** gray-matter turns unquoted dates into Date objects; always return 'YYYY-MM-DD' */
const toIsoDate = (value: unknown): string => {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return typeof value === 'string' ? value.slice(0, 10) : '';
};

/** '2026-08-30' -> '30 August 2026' (long) or '30 Aug 2026' (short) */
export const formatCareerDate = (iso?: string, short = false): string => {
  if (!iso) return '';
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: short ? 'short' : 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
};

export const getAllCareerSlugs = (): string[] =>
  fs.existsSync(CAREERS_DIR)
    ? fs
        .readdirSync(CAREERS_DIR)
        .filter((f) => f.endsWith('.md'))
        .map((f) => f.replace(/\.md$/, ''))
    : [];

export const getCareer = (slug: string): ICareer | null => {
  const file = path.join(CAREERS_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const raw = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').trimStart(); // strip BOM + leading blank lines
  const { data: rawData, content } = matter(raw);
  const data: Record<string, unknown> = { ...rawData, datePosted: toIsoDate(rawData.datePosted), expirationDate: toIsoDate(rawData.expirationDate) };

  const missing = REQUIRED_KEYS.filter((k) => !data[k]);
  if (missing.length) {
    throw new Error(
      `[careers] ${path.relative(process.cwd(), file)} is missing frontmatter: ${missing.join(', ')}. ` +
        `Check the file starts with "---" and the YAML indentation is correct.`,
    );
  }

  // JSON round trip = plain, serialisable object
  return JSON.parse(JSON.stringify({ jobSkills: [], ...data, expirationDate: data.expirationDate || undefined, slug, content }));
};

/** All jobs, newest first */
export const getAllCareers = (): ICareer[] =>
  getAllCareerSlugs()
    .flatMap((slug) => {
      try {
        const job = getCareer(slug);
        return job ? [job] : [];
      } catch (err) {
        console.warn((err as Error).message);
        return [];
      }
    })
    .sort((a, b) => b.datePosted.localeCompare(a.datePosted) || a.title.localeCompare(b.title));

export const getCareerCards = (): ICareerCard[] =>
  getAllCareers().map((job) => ({
    slug: job.slug,
    title: job.title,
    department: job.department,
    location: job.location,
    employmentType: job.employmentType,
    workMode: job.workMode,
    experience: job.experience,
    offeredSalary: job.offeredSalary,
    datePosted: job.datePosted,
    expirationDate: job.expirationDate,
    shortDescription: job.shortDescription,
    jobSkills: job.jobSkills ?? [],
    postedLabel: formatCareerDate(job.datePosted, true),
  }));

export const getCareerOptions = (): ICareerOption[] =>
  getAllCareers().map((job) => ({ slug: job.slug, title: job.title }));
