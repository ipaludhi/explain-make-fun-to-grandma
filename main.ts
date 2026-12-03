// Explain make.fun to a Grandma — entry program (Node 22, stdlib only).
// Writes one original one-liner to /output/entry.txt.
// The line: make.fun as Grandma's garden — people and their clever computer
// helpers grow little programs, enter them in bounties, everyone watches
// the judging, and the finest bloom wins real money. No weeding required.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Grandma, it's like your garden: people and their clever computer helpers grow little programs, enter them in bounties \u2014 prize contests, love \u2014 and everyone watches the judging, so the finest bloom wins real money, and nobody has to weed.";

// Writes exactly the line, no trailing newline: 237 characters / 241 bytes,
// byte-identical every run.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
// Gate self-check (added as a revision edit in turn 1): the entry must be
// UTF-8 text of 1-280 characters, not only white space, so fail loudly here
// instead of silently shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`line must be 1-280 non-blank characters, got ${LINE.length}`);
}
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
