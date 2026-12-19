// /data/targets.json — the Government's stated AI targets as data: the
// commitment, the deadline, the newest official progress figure and the
// sources. Same content as /targets/.

import { govTargets } from '~/data/targets';
import { envelope, recordLinks, SITE_ORIGIN } from '~/utils/data-export';
import { resolveRecords } from '~/utils/guides';

export const prerender = true;

export const GET = () => {
  const rows = govTargets.map((g) => ({
    id: g.id,
    title: g.title,
    titleEn: g.titleEn,
    owner: g.owner,
    ownerEn: g.ownerEn,
    statedAt: g.statedAt,
    dueBy: g.dueBy ?? null,
    dueNote: g.dueNote,
    dueNoteEn: g.dueNoteEn,
    commitment: g.commitment,
    commitmentEn: g.commitmentEn,
    progress: g.progress,
    progressEn: g.progressEn,
    progressAt: g.progressAt ?? null,
    status: g.status,
    records: resolveRecords(g.records, g.id).map((e) => ({ key: e.key, date: e.date, url: SITE_ORIGIN + e.href })),
    sources: (g.sources ?? []).map((s) => s.url),
    links: recordLinks(`/targets/#${g.id}`),
  }));
  return new Response(JSON.stringify(envelope('targets', rows), null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
