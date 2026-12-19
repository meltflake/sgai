// src/utils/guides.ts
// Resolves the record keys of a guide or of a government AI use into record entries. A key that does
// not resolve stops the build: a guide must never cite a record that the
// site does not hold.

import { guides, type Guide, type GuideQuestion } from '~/data/guides';
import { recordEntries, type RecordEntry } from '~/utils/record';

let _byKey: Map<string, RecordEntry> | null = null;

function byKey(): Map<string, RecordEntry> {
  return (_byKey ??= new Map(recordEntries().map((e) => [e.key, e])));
}

export function guideById(id: string): Guide | undefined {
  return guides.find((g) => g.id === id);
}

/** Record keys to record entries, oldest first, so the reader sees the sequence of events. */
export function resolveRecords(keys: string[], owner: string): RecordEntry[] {
  const entries = keys.map((key) => {
    const e = byKey().get(key);
    if (!e) throw new Error(`[records] "${owner}" cites an unknown record key: ${key}`);
    return e;
  });
  return entries.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}

export function questionRecords(q: GuideQuestion): RecordEntry[] {
  return resolveRecords(q.records, `guides/${q.id}`);
}

export function questionCount(g: Guide): number {
  return g.sections.reduce((n, s) => n + s.questions.length, 0);
}
