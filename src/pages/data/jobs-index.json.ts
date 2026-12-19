// /data/jobs-index.json — the AI Jobs Index as data. One row per monthly
// snapshot, newest first. A month that the sweep missed has no row: the
// series cannot be collected later.

import { jobsIndexSnapshots } from '~/data/ai-jobs-index';
import { envelope, recordLinks } from '~/utils/data-export';

export const prerender = true;

export const GET = () => {
  const rows = [...jobsIndexSnapshots]
    .sort((a, b) => (a.month < b.month ? 1 : -1))
    .map((s) => ({
      month: s.month,
      capturedAt: s.capturedAt,
      totalOpenings: s.totalOpenings,
      queryTotals: s.queryTotals,
      salaryDisclosureRate: s.salaryDisclosureRate,
      disclosedCount: s.disclosedCount,
      salaryMidpointP25: s.salaryMidpointP25,
      salaryMidpointMedian: s.salaryMidpointMedian,
      salaryMidpointP75: s.salaryMidpointP75,
      topEmployers: s.topEmployers,
      roleTypes: s.roleTypes,
      sectors: s.sectors ?? null,
      // Set when only part of the sweep survived. Empty arrays and null
      // percentiles then mean "not recorded", not "zero".
      partial: s.partial ?? null,
      links: recordLinks('/data/#jobs', s.sourceUrl),
    }));
  return new Response(JSON.stringify(envelope('jobs-index', rows), null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
