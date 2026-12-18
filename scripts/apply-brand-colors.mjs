// Usage:
//   node scripts/apply-brand-colors.mjs --dry   (preview only)
//   node scripts/apply-brand-colors.mjs         (write changes)
// Commit your work first so you can review the diff.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = 'src';
const DRY = process.argv.includes('--dry');
const SKIP = ['variables.css'];

const TOKENS = {
  'brand-primary': '#39184a',
  'brand-primary-700': '#2b1238',
  'brand-primary-900': '#1c0b25',
  'brand-secondary': '#a55ccd',
  'brand-secondary-dark': '#7f449f',
  'brand-secondary-light': '#c99de1',
  'brand-secondary-200': '#e6d2f1',
  'brand-secondary-100': '#f2e7f8',
  'brand-secondary-50': '#f8f2fb',
  'brand-accent': '#fc4747',
  'brand-cta': '#fc4747',
  'brand-cta-hover': '#fd6a6a',
  'brand-cta-soft': '#ffe3e3',
  'brand-cta-dark': '#c62f2f',
  'neutral-dark': '#333333',
  'neutral-light': '#f5f5f5',
};

// off-palette hex used in the rebuilt sections -> brand token
const MAP = {
  // purples
  '7C3AED': 'brand-secondary-dark', '6D28D9': 'brand-primary', 'A855F7': 'brand-secondary',
  'C084FC': 'brand-secondary-light', 'C026D3': 'brand-secondary', 'E9D5FF': 'brand-secondary-200',
  'DCC8FA': 'brand-secondary-200', '4C1D95': 'brand-primary', '3B0F85': 'brand-primary',
  '5B21B6': 'brand-primary', '1F0B45': 'brand-primary', '2E1065': 'brand-primary-700',
  '2A0E5C': 'brand-primary-700', '150A2E': 'brand-primary-700', '24103F': 'brand-primary-700',
  '1A0B2E': 'brand-primary-900', '0E0818': 'brand-primary-900', '0E0B14': 'brand-primary-900',
  // lavender tints
  'EBDDFB': 'brand-secondary-100', 'EDE4FB': 'brand-secondary-100', 'F1EAFB': 'brand-secondary-100',
  'EFE7FB': 'brand-secondary-200', 'E6DDF5': 'brand-secondary-200',
  'F6ECFF': 'brand-secondary-50', 'F6F0FE': 'brand-secondary-50', 'FBF8FF': 'brand-secondary-50',
  'FBF7FF': 'brand-secondary-50', 'F1EAFD': 'brand-secondary-50', 'F8F7FA': 'brand-secondary-50',
  // oranges -> CTA red (incl. values written by an earlier run of this script)
  'F5A300': 'brand-cta', 'F5B82E': 'brand-cta', 'F59E0B': 'brand-cta', 'F6A000': 'brand-cta',
  'FFC94D': 'brand-cta-hover', 'FFB833': 'brand-cta-hover',
  'FDEFC8': 'brand-cta-soft', 'FFF4DA': 'brand-cta-soft', 'FEF1D6': 'brand-cta-soft',
  'FDE8C4': 'brand-cta-soft', 'FFF6E0': 'brand-cta-soft', 'FFF4E0': 'brand-cta-soft',
  'B7791F': 'brand-cta-dark', '8A5A00': 'brand-cta-dark', 'A36A00': 'brand-cta-dark',
  // neutrals
  '141218': 'neutral-dark', '1A1A1A': 'neutral-dark', '9A8FB0': 'neutral-dark',
  'FAF8F5': 'neutral-light', 'F1EFEA': 'neutral-light', 'E9E4DC': 'neutral-light', 'DDE3E3': 'neutral-light',
};

const RGBA = [
  [/124,\s*58,\s*237/g, '127,68,159'],
  [/168,\s*85,\s*247/g, '165,92,205'],
  [/76,\s*29,\s*149/g, '57,24,74'],
  [/26,\s*11,\s*46/g, '57,24,74'],
  [/20,\s*18,\s*24/g, '51,51,51'],
  [/245,\s*163,\s*0/g, '252,71,71'],
  [/245,\s*184,\s*46/g, '252,71,71'],
  [/246,\s*160,\s*0/g, '252,71,71'],
];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(tsx|ts|jsx|js|css)$/.test(entry.name) && !SKIP.includes(entry.name)) yield full;
  }
}

let filesChanged = 0;
let totalHits = 0;

for await (const file of walk(ROOT)) {
  const original = await readFile(file, 'utf8');
  let hits = 0;

  // 1) Tailwind arbitrary values: bg-[#7C3AED]/20 -> bg-brand-secondary-dark/20
  let next = original.replace(/\[#([0-9a-fA-F]{6})\]/g, (m, hex) => {
    const token = MAP[hex.toUpperCase()];
    if (!token) return m;
    hits++;
    return token;
  });

  // 2) Bare hex in SVG attrs / inline styles: "#7C3AED" -> "#7f449f"
  next = next.replace(/#([0-9a-fA-F]{6})\b/g, (m, hex) => {
    const token = MAP[hex.toUpperCase()];
    if (!token) return m;
    const value = TOKENS[token];
    if (value.toUpperCase() === m.toUpperCase()) return m; // already correct
    hits++;
    return value;
  });

  // 3) rgba() values inside shadows / gradients
  for (const [re, rep] of RGBA) {
    next = next.replace(re, () => {
      hits++;
      return rep;
    });
  }

  if (next !== original) {
    filesChanged++;
    totalHits += hits;
    console.log(`${DRY ? '[dry] ' : ''}${file}  (${hits} replacements)`);
    if (!DRY) await writeFile(file, next, 'utf8');
  }
}

console.log(`\n${DRY ? 'Would update' : 'Updated'} ${filesChanged} files, ${totalHits} replacements.`);