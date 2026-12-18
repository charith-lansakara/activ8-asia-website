/**
 * Generates src/styles/dark-theme.css
 *
 * Most sections were designed for light mode only. Instead of adding `dark:` classes
 * to hundreds of elements, this script finds every light colour class used in
 * src/ (bg-white, text-neutral-dark/70, border-brand-secondary-200, from-white, ...)
 * and writes a matching dark-mode rule for it.
 *
 * Rules only apply when the page is in dark mode (<html class="dark">) AND the element
 * has no dark: class of its own for that property, so hand-written dark: styles always win.
 *
 * Run after adding new colour classes:   npm run theme:dark
 * (it also runs automatically before every build)
 */
import fs from 'node:fs';
import path from 'node:path';

const SRC = path.resolve('src');
const OUT = path.join(SRC, 'styles', 'dark-theme.css');

/* ------------------------------------------------------------------ */
/* Dark palette (Activ8 brand purples)                                 */
/* ------------------------------------------------------------------ */
const C = {
  page: '#120c18', // page background
  section: '#160f1d', // light grey / ivory sections
  card: '#1c1424', // white cards
  tint: '#21172b', // brand-secondary-50 fills
  tint2: '#2a1d36', // brand-secondary-100 fills
  tint3: '#35254a', // brand-secondary-200 fills
  ctaSoft: '#3a1a22', // soft red fills
  text: '#ece6f1', // body / heading text
  purpleText: '#d9bdea', // brand-primary used as text
  accentText: '#c99de1', // brand-secondary-dark used as text (= brand-secondary-light)
  line: 'rgb(255 255 255 / 0.12)', // borders
  lineSoft: 'rgb(255 255 255 / 0.08)',
};

/* light colour -> dark colour, per property group */
const MAP = {
  bg: {
    white: C.card,
    'neutral-white': C.card,
    'neutral-light': C.section,
    'background-1': C.page,
    'background-2': C.section,
    'background-3': C.section,
    'background-4': C.tint,
    'ns-ivory': C.section,
    'brand-secondary-50': C.tint,
    'brand-secondary-100': C.tint2,
    'brand-secondary-200': C.tint3,
    'brand-cta-soft': C.ctaSoft,
    'stroke-2': C.tint2,
  },
  text: {
    'neutral-dark': C.text,
    secondary: C.text,
    'brand-primary': C.purpleText,
    'brand-primary-900': C.text,
    'brand-secondary-dark': C.accentText,
  },
  placeholder: { 'neutral-dark': C.text, secondary: C.text },
  border: {
    white: C.tint2,
    'neutral-white': C.tint2,
    'brand-secondary-50': C.lineSoft,
    'brand-secondary-100': C.lineSoft,
    'brand-secondary-200': C.line,
    'neutral-dark': C.text,
    'brand-secondary-dark': C.accentText,
    'stroke-1': C.line,
    'stroke-2': C.line,
    'stroke-3': C.line,
  },
  ring: {
    'brand-secondary-50': C.tint,
    'brand-secondary-100': C.tint2,
    'brand-secondary-200': C.line,
  },
  'ring-offset': { white: C.page },
  from: {
    white: C.card,
    'neutral-light': C.section,
    'background-2': C.section,
    'brand-secondary-50': C.tint,
    'brand-secondary-100': C.tint2,
    'brand-cta-soft': C.ctaSoft,
  },
  via: { white: C.card, 'brand-secondary-50': C.tint, 'brand-secondary-100': C.tint2 },
  to: { white: C.card, 'background-2': C.section, 'brand-secondary-50': C.tint, 'brand-secondary-100': C.tint2, 'brand-cta-soft': C.ctaSoft },
  fill: { secondary: C.text },
  stroke: { secondary: C.text },
};

/* white overlays below this opacity are meant for dark panels, so leave them alone */
const MIN_WHITE_ALPHA = 50;

/* ------------------------------------------------------------------ */

const files = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full);
    else if (/\.(tsx|ts|jsx|js|md)$/.test(e.name)) files.push(full);
  }
};
walk(SRC);

const prefixes = Object.keys(MAP).sort((a, b) => b.length - a.length).join('|');
const colours = [...new Set(Object.values(MAP).flatMap((m) => Object.keys(m)))]
  .sort((a, b) => b.length - a.length)
  .map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  .join('|');

/* state variants that also need a dark colour (hover:bg-white, group-hover/item:text-brand-primary, ...) */
const VARIANTS =
  'group-focus-within(?:/[\\w-]+)?|group-hover(?:/[\\w-]+)?|peer-checked(?:/[\\w-]+)?|focus-visible|focus-within|hover|focus|active';

const TOKEN = new RegExp(
  `(?<![\\w:!-])(!)?(?:(${VARIANTS}):)?(!)?(placeholder:text|${prefixes})-(${colours})(?:/(\\d+(?:\\.\\d+)?|\\[[0-9.]+\\]))?(?![\\w-])`,
  'g',
);

const found = new Map();
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(TOKEN)) found.set(m[0], m);
}

const esc = (cls) => cls.replace(/([:/.[\]%!])/g, '\\$1');
const withAlpha = (colour, alpha) =>
  alpha == null ? colour : `color-mix(in srgb, ${colour} ${alpha}%, transparent)`;

/* css property + the dark: class that opts an element out, per group */
const PROPS = {
  bg: ['background-color', 'bg'],
  text: ['color', 'text'],
  border: ['border-color', 'border'],
  ring: ['--tw-ring-color', 'ring'],
  'ring-offset': ['--tw-ring-offset-color', null],
  from: ['--tw-gradient-from', 'from'],
  via: ['--tw-gradient-via', 'via'],
  to: ['--tw-gradient-to', 'to'],
  fill: ['fill', 'fill'],
  stroke: ['stroke', 'stroke'],
};

const STATE = {
  hover: ':hover',
  focus: ':focus',
  'focus-visible': ':focus-visible',
  'focus-within': ':focus-within',
  active: ':active',
};

/* selector for the element, including its state variant */
const selectorFor = (cls, variant) => {
  const el = `.${esc(cls)}`;
  if (!variant) return `:where(.dark) ${el}`;
  if (STATE[variant]) return `:where(.dark) ${el}${STATE[variant]}`;
  const [kind, name] = variant.split('/');
  const parent = kind.startsWith('peer') ? 'peer' : 'group';
  const parentCls = name ? `.${parent}\\/${name}` : `.${parent}`;
  const pseudo = { 'group-hover': ':hover', 'group-focus-within': ':focus-within', 'peer-checked': ':checked' }[kind];
  return parent === 'peer'
    ? `:where(.dark) :where(${parentCls})${pseudo} ~ ${el}`
    : `:where(.dark) :where(${parentCls})${pseudo} ${el}`;
};

const normal = [];
const important = [];
for (const [cls, m] of [...found.entries()].sort()) {
  const [, bang1, variant, bang2, prefix, colour, rawAlpha] = m;
  const group = prefix === 'placeholder:text' ? 'placeholder' : prefix;
  const target = MAP[group]?.[colour];
  if (!target) continue;

  let alpha = null;
  if (rawAlpha) alpha = Number(rawAlpha.replace(/[[\]]/g, '')) * (rawAlpha.startsWith('[') ? 100 : 1);
  if (colour.includes('white') && group === 'bg' && alpha != null && alpha < MIN_WHITE_ALPHA) continue;
  if (colour.includes('white') && group === 'border' && alpha != null) continue; // white/10 lines on dark panels
  const value = withAlpha(target, alpha);
  const isImportant = Boolean(bang1 || bang2);
  const imp = isImportant ? ' !important' : '';
  const sel = selectorFor(cls, variant);

  if (group === 'placeholder') {
    normal.push(`${sel}::placeholder { color: ${withAlpha(C.text, alpha ?? 45)}; }`);
    continue;
  }

  const [prop, optOut] = PROPS[group];
  const v = variant ? `${variant}:` : '';
  const not = optOut ? `:not([class*='dark:${v}${optOut}-']):not([class*='dark:${v}!${optOut}-'])` : '';
  (isImportant ? important : normal).push(`${sel}${not} { ${prop}: ${value}${imp}; }`);
}
const rules = [...normal, ...important];

const css = `/* =====================================================================
   DARK THEME (generated by scripts/generate-dark-theme.mjs, do not edit)
   Maps light colour classes to dark colours when <html class="dark">.
   Elements with their own dark: class for a property are left untouched.
   ===================================================================== */

:root.dark {
  color-scheme: dark;
}

:where(.dark) body {
  background-color: ${C.page};
  color: ${C.text};
}

${normal.join('\n')}

/* !important classes (e.g. !bg-neutral-white/70): an important rule in an earlier layer
   beats Tailwind's important utilities, so these live in the base layer */
@layer base {
${important.map((r) => `  ${r}`).join('\n')}
}
`;

fs.writeFileSync(OUT, css);
console.log(`[dark-theme] ${rules.length} rules written to ${path.relative(process.cwd(), OUT)}`);
