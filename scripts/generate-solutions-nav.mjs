// Builds the Solutions mega-menu data from data/solutions/*.md
// Output: src/components/shared/navbar/solutions-nav.json
// Usage:  node scripts/generate-solutions-nav.mjs          (one-off, runs automatically via predev/prebuild)
//         node scripts/generate-solutions-nav.mjs --watch  (regenerate whenever a solutions .md changes)
import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

const ROOT = process.cwd();

// First folder that contains level-2/ wins. Add your path here if it lives elsewhere.
const CANDIDATE_DIRS = [
  path.join(ROOT, 'data', 'solutions'),
  path.join(ROOT, 'src', 'data', 'solutions'),
  path.join(ROOT, 'public', 'data', 'solutions'),
  path.join(ROOT, 'content', 'solutions'),
];
const SOLUTIONS_DIR = CANDIDATE_DIRS.find((d) => fs.existsSync(path.join(d, 'level-2')));
if (!SOLUTIONS_DIR) {
  console.error('[solutions-nav] Could not find a solutions folder with level-2/. Looked in:');
  CANDIDATE_DIRS.forEach((d) => console.error(`  - ${path.relative(ROOT, d)}`));
  console.error('Add the correct path to CANDIDATE_DIRS in scripts/generate-solutions-nav.mjs');
  process.exit(1);
}
const LEVEL_2_DIR = path.join(SOLUTIONS_DIR, 'level-2');
const LEVEL_3_DIR = path.join(SOLUTIONS_DIR, 'level-3');
const OUTPUT_FILE = path.join(ROOT, 'src', 'components', 'shared', 'navbar', 'solutions-nav.json');

// Must match NAV_ICON_KEYS in src/components/shared/navbar/data.ts
const NAV_ICON_KEYS = [
  'headset',
  'layers',
  'bolt',
  'users',
  'shield',
  'bag',
  'chip',
  'truck',
  'building',
  'info',
  'team',
  'star',
  'briefcase',
  'heart',
  'globe',
  'book',
  'document',
  'chart',
  'glossary',
  'question',
  'scale',
  'compass',
];

// Fallbacks, used only when frontmatter has no `order` / `navIcon`
const FALLBACK_ORDER = ['customer-experience', 'business-process', 'operational-enablement', 'managed-operational'];
const FALLBACK_ICONS = [
  ['customer-experience', 'headset'],
  ['business-process', 'layers'],
  ['operational-enablement', 'bolt'],
  ['managed-operational', 'users'],
];

const str = (v) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);

const num = (v) => {
  if (typeof v === 'number') return v;
  if (typeof v === 'string' && v.trim() !== '' && !Number.isNaN(Number(v))) return Number(v);
  return undefined;
};

const humanize = (slug) =>
  slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

const clip = (text, max = 90) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]$/, '')}…`;
};

const isHidden = (fm) => fm.draft === true || fm.published === false || fm.hideInNav === true;

const readDir = (dir) =>
  fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter((f) => f.endsWith('.md'))
        .map((f) => ({
          slug: f.replace(/\.md$/, ''),
          fm: matter(fs.readFileSync(path.join(dir, f), 'utf8')).data,
        }))
        .filter((e) => !isHidden(e.fm))
    : [];

const sortEntries = (entries, fallbackRank) =>
  [...entries].sort(
    (a, b) =>
      (num(a.fm.order) ?? fallbackRank(a.slug)) - (num(b.fm.order) ?? fallbackRank(b.slug)) ||
      a.slug.localeCompare(b.slug),
  );

const pillarRank = (slug) => {
  const i = FALLBACK_ORDER.findIndex((key) => slug.startsWith(key));
  return i === -1 ? 99 : i;
};

const resolveIcon = (slug, fm) => {
  const fromFm = str(fm.navIcon);
  if (fromFm && NAV_ICON_KEYS.includes(fromFm)) return fromFm;
  return FALLBACK_ICONS.find(([key]) => slug.startsWith(key))?.[1] ?? 'layers';
};

const label = (slug, fm) => str(fm.navTitle) ?? str(fm.title) ?? humanize(slug);

const getLevel3 = (pillarSlug) =>
  sortEntries(readDir(path.join(LEVEL_3_DIR, pillarSlug)), () => 99).map(({ slug, fm }) => ({
    id: `${pillarSlug}-${slug}`,
    label: label(slug, fm),
    href: `/solutions/${pillarSlug}/${slug}/`,
  }));

const build = () =>
  sortEntries(readDir(LEVEL_2_DIR), pillarRank).map(({ slug, fm }) => {
    const title = label(slug, fm);
    return {
      id: slug,
      title,
      shortTitle: str(fm.navShortTitle) ?? title,
      description: clip(
        str(fm.navDescription) ?? str(fm.excerpt) ?? str(fm.description) ?? str(fm.metaDescription) ?? '',
      ),
      href: `/solutions/${slug}/`,
      icon: resolveIcon(slug, fm),
      solutions: getLevel3(slug),
    };
  });

const write = () => {
  try {
    const pillars = build();
    const json = `${JSON.stringify(pillars, null, 2)}\n`;
    const current = fs.existsSync(OUTPUT_FILE) ? fs.readFileSync(OUTPUT_FILE, 'utf8') : '';
    if (json !== current) {
      fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
      fs.writeFileSync(OUTPUT_FILE, json);
    }
    const count = pillars.reduce((n, p) => n + p.solutions.length, 0);
    console.log(`[solutions-nav] read ${path.relative(ROOT, SOLUTIONS_DIR)}`);
    console.log(`[solutions-nav] ${pillars.length} pillars, ${count} solutions → ${path.relative(ROOT, OUTPUT_FILE)}`);
    if (!pillars.length)
      console.warn('[solutions-nav] level-2 has no visible .md files (check draft / hideInNav flags).');
  } catch (err) {
    console.error('[solutions-nav] failed:', err.message);
    if (!process.argv.includes('--watch')) process.exit(1);
  }
};

write();

if (process.argv.includes('--watch')) {
  let timer;
  fs.watch(SOLUTIONS_DIR, { recursive: true }, (_event, file) => {
    if (file && !file.endsWith('.md')) return;
    clearTimeout(timer);
    timer = setTimeout(write, 150);
  });
  console.log('[solutions-nav] watching data/solutions for changes…');
}
