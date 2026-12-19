// src/utils/record.ts
// ────────────────────────────────────────────────────────────────────────
// The record: every dated item on the site, sorted into four layers.
//
//   said      what the government says   Parliament records, ministerial speeches
//   done      what the government does   policies, laws, bills, consultations
//   result    what changes               indicator snapshots
//   judgment  what the site concludes    essays
//
// The year pages, the homepage and the topic pages all read from here, so
// one item has the same layer and the same label everywhere.

import { debates } from '~/data/debates';
import { mddiSpeeches } from '~/data/voices';
import { speechId } from '~/data/speech-transcripts';
import { categories as policyCategories } from '~/data/policies';
import { bills, consultations } from '~/data/reg-lookahead';
import { legalItemPages } from '~/utils/entity-pages';
import { jobsIndexSnapshots } from '~/data/ai-jobs-index';
import { timelineEvents, type TimelineEvent } from '~/data/timeline';
import { harvestPosts } from '~/utils/derived-updates';
import { t, pickLocalized, localizedHref, type Lang } from '~/i18n';

export type RecordLayer = 'said' | 'done' | 'result' | 'judgment';
export type RecordKind = 'debate' | 'speech' | 'policy' | 'law' | 'bill' | 'consultation' | 'data' | 'essay';

type DictKey = Parameters<typeof t>[1];

export const LAYERS: RecordLayer[] = ['said', 'done', 'result', 'judgment'];

export const LAYER_LABEL_KEY: Record<RecordLayer, DictKey> = {
  said: 'layerSaid',
  done: 'layerDone',
  result: 'layerResult',
  judgment: 'layerJudgment',
};

export const LAYER_DESC_KEY: Record<RecordLayer, DictKey> = {
  said: 'layerSaidDesc',
  done: 'layerDoneDesc',
  result: 'layerResultDesc',
  judgment: 'layerJudgmentDesc',
};

export const KIND_LABEL_KEY: Record<RecordKind, DictKey> = {
  debate: 'kindDebate',
  speech: 'kindSpeech',
  policy: 'kindPolicy',
  law: 'kindLaw',
  bill: 'kindBill',
  consultation: 'kindConsultation',
  data: 'kindData',
  essay: 'kindEssay',
};

export interface RecordEntry {
  layer: RecordLayer;
  kind: RecordKind;
  /** Unique across the record: `${kind}:${id}`. */
  key: string;
  /** The item's own date: YYYY-MM-DD, YYYY-MM or YYYY. */
  date: string;
  year: number;
  /** zh base title plus the English sibling; read with pickLocalized(e, 'title', lang). */
  title: string;
  titleEn?: string;
  /** Locale-unprefixed path. */
  href: string;
}

function entry(
  layer: RecordLayer,
  kind: RecordKind,
  id: string,
  date: string,
  title: string,
  titleEn: string | undefined,
  href: string
): RecordEntry | undefined {
  const year = Number(date.slice(0, 4));
  if (!Number.isInteger(year) || year < 1990) return undefined;
  return { layer, kind, key: `${kind}:${id}`, date, year, title, titleEn, href };
}

function build(): RecordEntry[] {
  const out: Array<RecordEntry | undefined> = [];

  for (const d of debates) {
    out.push(entry('said', 'debate', d.id, d.date, d.title, d.titleEn, `/debates/${d.id}/`));
  }

  for (const s of mddiSpeeches) {
    const id = speechId(s);
    out.push(entry('said', 'speech', id, s.date, s.title, s.titleEn, `/speeches/${id}/`));
  }

  for (const c of policyCategories) {
    for (const p of c.policies) {
      if (!p.id) continue;
      out.push(entry('done', 'policy', p.id, p.date, p.title, p.titleEn, `/policies/${p.id}/`));
    }
  }

  // Statutes that have no policy record. The legal page holds the text.
  for (const l of legalItemPages) {
    const { item } = l;
    if (!item.recordDate) continue;
    out.push(entry('done', 'law', l.slug, item.recordDate, item.title, item.titleEn, `/legal-ai/${l.slug}/`));
  }

  for (const b of bills) {
    const date = b.introducedAt ?? b.addedAt;
    out.push(entry('done', 'bill', b.id, date, b.title, b.titleEn, '/legal-ai/#reg-lookahead'));
  }

  for (const c of consultations) {
    const date = c.opensAt ?? c.addedAt;
    out.push(entry('done', 'consultation', c.id, date, c.title, c.titleEn, '/legal-ai/#reg-lookahead'));
  }

  for (const s of jobsIndexSnapshots) {
    const title = `AI 招聘指数 ${s.month}：${s.totalOpenings} 个在招职位`;
    const titleEn = `AI Jobs Index ${s.month}: ${s.totalOpenings} open positions`;
    out.push(entry('result', 'data', `jobs-${s.month}`, s.month, title, titleEn, '/data/#jobs'));
  }

  for (const p of harvestPosts()) {
    out.push(entry('judgment', 'essay', p.id ?? p.href, p.addedAt, p.zhTitle, p.enTitle, p.href));
  }

  const entries = out.filter((e): e is RecordEntry => e !== undefined);
  // Newest first. A shorter date (YYYY or YYYY-MM) sorts after the full
  // dates of the same period.
  entries.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return entries;
}

/** The annual review of each year: year → post slug. Add one line per year. */
export const ANNUAL_REVIEW_SLUG: Record<number, string> = {
  2026: 'state-of-singapore-ai-2026',
};

/** The first year with an annual review. Earlier years show no empty slot. */
export const FIRST_REVIEW_YEAR = 2026;

let _entries: RecordEntry[] | null = null;

export function recordEntries(): RecordEntry[] {
  return (_entries ??= build());
}

export function entriesByYear(year: number): RecordEntry[] {
  return recordEntries().filter((e) => e.year === year);
}

export function eventsByYear(year: number): TimelineEvent[] {
  return timelineEvents.filter((e) => e.year === year);
}

export interface YearSummary {
  year: number;
  counts: Record<RecordLayer, number>;
  total: number;
  events: number;
}

/** Every year that has at least one record or one timeline event, newest first. */
export function yearSummaries(): YearSummary[] {
  const map = new Map<number, YearSummary>();
  const get = (year: number): YearSummary => {
    let s = map.get(year);
    if (!s) {
      s = { year, counts: { said: 0, done: 0, result: 0, judgment: 0 }, total: 0, events: 0 };
      map.set(year, s);
    }
    return s;
  };
  for (const e of recordEntries()) {
    const s = get(e.year);
    s.counts[e.layer] += 1;
    s.total += 1;
  }
  const thisYear = new Date().getFullYear();
  for (const ev of timelineEvents) {
    // Future milestones stay on the timeline data; a year page starts when the year does.
    if (ev.year > thisYear) continue;
    get(ev.year).events += 1;
  }
  return [...map.values()].sort((a, b) => b.year - a.year);
}

/** A record entry as a display row: localized title, kind label and link. */
export function toRow(e: RecordEntry, lang: Lang): { date: string; kind: string; title: string; href: string } {
  return {
    date: e.date,
    kind: t(lang, KIND_LABEL_KEY[e.kind]),
    title: pickLocalized<string>(e, 'title', lang) || e.title,
    href: localizedHref(e.href, lang),
  };
}
