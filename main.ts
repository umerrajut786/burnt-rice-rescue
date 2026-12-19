// Design notes for this entry:
// - Step one forbids stirring first, because one scrape mixes charred
//   bits and burnt flavour through rice that was still clean.
// - White bread under a cover is the classic home trick for absorbing
//   scorched smell, and it needs nothing a kitchen does not already have.
// - A fork, not a spoon, separates the grains without crushing them.
// Save the Burnt Rice: exactly three short steps, at most 280
// characters, written to /output/entry.txt. The rescue never stirs the
// scorched layer up, uses white bread under a cover to absorb the burnt
// smell, and fluffs with a fork so the saved rice stays separate.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  "1. Don't stir or scrape: spoon only the pale top rice into a clean bowl, leaving the scorched crust behind. 2. Lay white bread on the hot rice, cover 5 minutes to absorb the burnt smell, then discard it. 3. Fluff gently with a fork and serve.";
const cap = 280;
const steps = entry.match(/(?:^|\s)[123]\.\s/g) ?? [];
if (steps.length !== 3) {
  throw new Error(`Entry has ${steps.length} numbered steps, not exactly three.`);
}
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
