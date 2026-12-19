import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const expected = '1. Don\'t stir or scrape: spoon only the pale top rice into a clean bowl, leaving the scorched crust behind. 2. Lay white bread on the hot rice, cover 5 minutes to absorb the burnt smell, then discard it. 3. Fluff gently with a fork and serve.';
test('writes the exact entry within 280 characters', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir }, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), expected + '\n');
  assert.ok(expected.length <= 280, `${expected.length} chars`);
  assert.equal((expected.match(/(?:^|\s)[123]\.\s/g) ?? []).length, 3, 'exactly three steps');
  for (const cue of ["Don't stir", 'white bread', 'burnt smell', 'fork']) assert.ok(expected.includes(cue), cue);
});
