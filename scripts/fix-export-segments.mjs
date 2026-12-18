/**
 * Fix for a Next.js 16 static-export bug on Windows.
 *
 * Next writes the page "segment" prefetch files (e.g. __next.contact-us.__PAGE__.txt)
 * using Windows back-slash paths, so on Windows they end up as FOLDERS:
 *   out/contact-us/__next.contact-us/__PAGE__.txt      (wrong, the browser gets a 404)
 * instead of the flat file the browser requests:
 *   out/contact-us/__next.contact-us.__PAGE__.txt      (correct)
 *
 * This script runs after `next build` and flattens those folders back into files.
 * It is safe to run on Linux/macOS builds too (it finds nothing to change).
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(process.cwd(), 'out');

let moved = 0;

/** every file inside a folder, as paths relative to that folder */
const listFiles = (dir, base = dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(full, base) : [path.relative(base, full)];
  });

/** out/x/__next.contact-us/__PAGE__.txt  ->  out/x/__next.contact-us.__PAGE__.txt */
const flatten = (segmentDir) => {
  const parent = path.dirname(segmentDir);
  const prefix = path.basename(segmentDir);

  for (const rel of listFiles(segmentDir)) {
    const flatName = `${prefix}.${rel.split(path.sep).join('.')}`;
    fs.renameSync(path.join(segmentDir, rel), path.join(parent, flatName));
    moved += 1;
  }
  fs.rmSync(segmentDir, { recursive: true, force: true });
};

const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name === '_next') continue; // build assets, never segment files
    if (entry.name.startsWith('__next.')) flatten(full);
    else walk(full);
  }
};

if (!fs.existsSync(OUT_DIR)) {
  console.error(`[fix-export-segments] ${OUT_DIR} not found. Run "next build" first.`);
  process.exit(1);
}

walk(OUT_DIR);
console.log(`[fix-export-segments] ${moved ? `flattened ${moved} segment files` : 'nothing to fix'}`);
