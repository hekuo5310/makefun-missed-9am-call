// Best one-line excuse for missing a 9 AM call (no alarm-clock or traffic line).
// Writes the single-line entry to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  "Sorry I missed the 9 a.m. call: my laptop knew, my",
  "calendar knew, but my phone still thinks we're on",
  "October holiday time.",
];
const entry = parts.join(' ').trim();

if ([...entry].length > 160) {
  throw new Error('entry exceeds the 160 character cap');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
