// Missed the 9 AM call: a one-line excuse, no alarm-clock or traffic jokes.
// Emits entry.txt in the output directory; MAKEFUN_OUTPUT_DIR overrides
// the default /output for local runs.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const apology = 'Sorry I missed the 9 a.m. call:';
const witnesses = 'my laptop knew, my calendar knew,';
const culprit = "but my phone still thinks we're on October holiday time.";
const message = [apology, witnesses, culprit].join(' ');

const chars = [...message].length;
if (chars > 160) {
  throw new Error('message exceeds 160 characters');
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), message, 'utf8');
