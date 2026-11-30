// Entry for make.fun's "Defend Your Weirdest Food Combo in One Line".
//
// The whole entry is one sentence, kept below as a constant: a defense of
// soy sauce over vanilla ice cream, argued on flavour logic -- the salt
// bullies the sugar toward caramel, and the umami moves in like it pays
// rent. This program's only job is to write those exact bytes to
// /output/entry.txt, so every run -- the grader's included -- produces the
// identical file. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Soy sauce over vanilla ice cream sounds like a hostage situation until the salt bullies the sugar into tasting like caramel and the umami moves in like it pays rent.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 199 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line beside main.ts is already past it.
if (LINE.length < 1 || LINE.length > 199) {
  console.error(`entry line is ${LINE.length} characters, outside 1..199`);
}
