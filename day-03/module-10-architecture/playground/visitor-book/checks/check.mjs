// Keep this in the course folder. Run it against the learner's running server.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const original = JSON.parse(
  readFileSync(new URL('../visits.json', import.meta.url), 'utf8'),
);

async function get(path, status) {
  const response = await fetch(`http://127.0.0.1:5081${path}`);
  assert.equal(
    response.status,
    status,
    `${path}: expected ${status}, got ${response.status}`,
  );
  assert.match(response.headers.get('content-type') ?? '', /^application\/json\b/i);
  return response.json();
}

test('the original visit history is unchanged', async () => {
  assert.deepEqual(await get('/visits', 200), original);
});

for (const [at, ids] of [
  ['2026-12-06T23:39:59Z', []],
  ['2026-12-07T00:00:00Z', ['V11']],
  ['2026-12-07T00:10:00Z', []],
  ['2026-12-07T09:00:00Z', ['V12', 'V13']],
  ['2026-12-07T09:30:00Z', ['V13', 'V14']],
  ['2026-12-07T10:15:00Z', ['V13']],
]) {
  test(`present at ${at}`, async () => {
    const rows = await get(`/present?at=${at}`, 200);
    assert.deepEqual(
      rows,
      ids.map((id) => original.find((visit) => visit.id === id)),
    );
  });
}

for (const path of [
  '/present',
  '/present?at=tomorrow',
  '/present?at=2026-02-30T09:00:00Z',
]) {
  test(`bad request: ${path}`, async () => {
    const body = await get(path, 400);
    assert.equal(typeof body.error, 'string');
    assert.ok(body.error.trim());
  });
}
