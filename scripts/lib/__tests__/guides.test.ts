// Reader guides: every cited record exists, and no question stands without a source.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { guides } from '../../../src/data/guides';
import { questionRecords } from '../../../src/utils/guides';
import { recordEntries } from '../../../src/utils/record';

test('guides: every record key resolves to a record entry', () => {
  for (const g of guides) {
    for (const s of g.sections) {
      for (const q of s.questions) {
        assert.equal(questionRecords(q).length, q.records.length, `${g.id}/${q.id}`);
      }
    }
  }
});

test('guides: every question cites a record or an official page', () => {
  for (const g of guides) {
    for (const s of g.sections) {
      for (const q of s.questions) {
        assert.ok(q.records.length + (q.sources?.length ?? 0) > 0, `${g.id}/${q.id} has no source`);
      }
    }
  }
});

test('guides: question ids are unique in a guide, so each anchor is unique', () => {
  for (const g of guides) {
    const ids = g.sections.flatMap((s) => s.questions.map((q) => q.id));
    assert.equal(new Set(ids).size, ids.length, g.id);
  }
});

test('guides: official links use https', () => {
  for (const g of guides) {
    const urls = [
      ...g.official.map((o) => o.url),
      ...g.sections.flatMap((s) => s.questions.flatMap((q) => (q.sources ?? []).map((x) => x.url))),
    ];
    for (const url of urls) assert.match(url, /^https:\/\//, url);
  }
});

test('record: enacted statutes without a policy record are in the done layer', () => {
  const laws = recordEntries().filter((e) => e.kind === 'law');
  assert.ok(laws.length >= 5);
  for (const e of laws) {
    assert.equal(e.layer, 'done');
    assert.match(e.href, /^\/legal-ai\/[a-z0-9-]+\/$/);
  }
  assert.ok(laws.some((e) => e.key === 'law:digital-infrastructure-act-2026'));
});

test('gov-ai-uses: ids are unique and every record key resolves', async () => {
  const { govAiUses } = await import('../../../src/data/gov-ai-uses');
  const { resolveRecords } = await import('../../../src/utils/guides');
  assert.equal(new Set(govAiUses.map((u) => u.id)).size, govAiUses.length);
  for (const u of govAiUses) {
    assert.ok(u.records.length > 0, u.id);
    const entries = resolveRecords(u.records, u.id);
    // asOf is the date of the newest cited answer.
    assert.equal(u.asOf, entries[entries.length - 1].date, u.id);
  }
});

test('targets: ids are unique, record keys resolve, and dates are consistent', async () => {
  const { govTargets } = await import('../../../src/data/targets');
  const { resolveRecords } = await import('../../../src/utils/guides');
  assert.equal(new Set(govTargets.map((g) => g.id)).size, govTargets.length);
  for (const g of govTargets) {
    assert.ok(g.records.length + (g.sources?.length ?? 0) > 0, `${g.id} has no source`);
    resolveRecords(g.records, g.id);
    assert.match(g.statedAt, /^\d{4}-\d{2}(-\d{2})?$/, g.id);
    // A target with a deadline is open, met or missed. A target without one says so.
    assert.equal(g.status === 'no-deadline', g.dueBy === undefined, g.id);
    if (g.dueBy) assert.ok(g.dueBy >= g.statedAt.slice(0, g.dueBy.length), `${g.id}: deadline before statement`);
    if (g.progressAt) assert.ok(g.progressAt >= g.statedAt, `${g.id}: progress before statement`);
    for (const src of g.sources ?? []) assert.match(src.url, /^https:\/\//, src.url);
  }
});
