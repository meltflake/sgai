// /data/government-ai.json — the government AI uses that Ministers
// described in Parliament, as data. Same content as /government-ai/.
// Not an official register.

import { govAiUses } from '~/data/gov-ai-uses';
import { envelope, recordLinks, SITE_ORIGIN } from '~/utils/data-export';
import { resolveRecords } from '~/utils/guides';

export const prerender = true;

export const GET = () => {
  const rows = govAiUses.map((u) => ({
    id: u.id,
    name: u.name,
    nameEn: u.nameEn,
    agency: u.agency,
    agencyEn: u.agencyEn,
    status: u.status,
    what: u.what,
    whatEn: u.whatEn,
    oversight: u.oversight,
    oversightEn: u.oversightEn,
    notDisclosed: u.notDisclosed ?? null,
    notDisclosedEn: u.notDisclosedEn ?? null,
    asOf: u.asOf,
    records: resolveRecords(u.records, u.id).map((e) => ({ key: e.key, date: e.date, url: SITE_ORIGIN + e.href })),
    links: recordLinks(`/government-ai/#${u.id}`),
  }));
  return new Response(JSON.stringify(envelope('government-ai', rows), null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
