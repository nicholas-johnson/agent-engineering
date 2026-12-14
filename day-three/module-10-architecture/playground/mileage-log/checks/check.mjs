// From the learner's project: node <path-to-this-file> node audit.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const [command, ...args] = process.argv.slice(2);
if (!command) throw new Error('Supply the command to check, e.g. node audit.mjs');

for (const [file, findings] of [
  ['../trips.csv', ['T03,gap,5', 'T04,overlap,2']],
  ['clean.csv', []],
  ['another-van.csv', ['M10,gap,1', 'M2,overlap,2', 'M1,gap,4']],
]) {
  test(file, (t) => {
    const dir = mkdtempSync(join(tmpdir(), 'van audit '));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const input = join(dir, 'log.csv');
    const source = readFileSync(new URL(file, import.meta.url));
    writeFileSync(input, source);
    const run = spawnSync(command, [...args, input], {
      encoding: 'utf8',
      timeout: 15000,
    });
    if (run.error) throw run.error;
    assert.equal(run.status, findings.length ? 1 : 0, run.stderr);
    assert.deepEqual(run.stdout.replace(/\r?\n$/, '').split(/\r?\n/), [
      'trip,issue,miles',
      ...findings,
    ]);
    assert.deepEqual(readFileSync(input), source, 'The input file changed');
  });
}
