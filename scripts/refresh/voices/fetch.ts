// scripts/refresh/voices/fetch.ts
// ────────────────────────────────────────────────────────────────────────
// Fetch one ministry speech page (MDDI / MAS / PMO) and extract:
//   - h1 title (used for the AI summarizer's title input)
//   - publishedDate (best-effort)
//   - English paragraphs[] (main body text, multi-strategy)
//
// Strategies ported from scripts/voices/02_fetch_speeches.py
// BeautifulSoup logic, but implemented with regex over the raw HTML
// because the repo doesn't ship cheerio / node-html-parser. The
// per-ministry templates are stable enough that this is fine; if a site
// rebuilds we can wrap a real parser behind the same interface.
//
// Per-source notes (2026-08 live probes):
//   MAS: body lives in a `_mas-typeset ... mas-rte-content` div; <main>
//        also carries related-article teasers (`mas-search-card`) that
//        must NOT leak into the transcript. First <h1> is the site logo
//        (empty text) so extractH1 falls through to og:title, which is
//        the full speech title. Publication date appears as a
//        "Published Date: 19 May 2026" text marker (with &#160;).
//   PMO: body is ordinary <p> blocks inside <main>; the container also
//        emits a "Newsroom <title>" breadcrumb paragraph (dropped by
//        MDDI_HEADER_RE), a bare speaker byline ("DPM Gan Kim Yong")
//        and a "Topics" tag-list header — both dropped by the
//        title-substring / NOISE_LINES filters below.
//
// CloudFront is sensitive: we send a real desktop UA + standard headers,
// matching 02_fetch_speeches.py.

import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

export interface FetchedSpeech {
  speechId: string;
  sourceUrl: string;
  fetchedAt: string;
  /** <h1> or og:title; used to seed the AI summarizer. */
  title: string;
  /** ISO date if extractable, else null. */
  publishedDate: string | null;
  paragraphs: string[];
}

export interface FetchResult {
  successes: FetchedSpeech[];
  failures: Array<{ speechId: string; sourceUrl: string; error: string }>;
}

const RAW_DIR = resolve('scripts/refresh/voices/data/raw');
const SPEECHES_DIR = resolve('scripts/refresh/voices/data/speeches');

const REAL_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const SKIP_SUBSTRINGS = [
  'Call the 24/7 ScamShield',
  'ScamShield Helpline',
  'Subscribe to our newsletter',
  // MDDI CMS migration notice injected into older articles' body.
  'This article has been migrated from an earlier version of the site',
];

const NOISE_LINES = new Set(['***', '.  .  .  .  .', '. . . . .', 'Topics', 'Summary', 'News Speeches']);

// MOE renders a "Published on: 01 Apr 2026" line as a body <p>; it is a
// date marker, not speech text.
const PUBLISHED_ON_RE = /^Published on:/i;

// PMO renders the date and the People / Topics tags above the speech as
// <p class="prose-label-…">. Body text never uses these classes.
const LABEL_CLASS_RE = /\bprose-label-/;

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&#160;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&rdquo;/g, '”')
    .replace(/&ldquo;/g, '“')
    .replace(/&hellip;/g, '…')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&bull;/g, '•')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/\u00a0/g, ' ');
}

function stripInlineTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

export function extractH1(html: string): string {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (m) {
    const text = stripInlineTags(m[1]);
    if (text) return text;
  }
  const og = html.match(/<meta\s+(?:property|name)=["']og:title["']\s+content=["']([^"']+)["']/i);
  if (og) return decodeEntities(og[1].trim());
  const t = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (t) return decodeEntities(t[1].replace(/\s+/g, ' ').trim());
  return '';
}

export function extractDate(html: string): string | null {
  // Explicit publication markers beat every heuristic below (the
  // inline-date fallback could otherwise pick up an unrelated date —
  // MOE pages embed JSON notices like "Sunday, 16 August 2026" that the
  // whole-doc scan hit first): MAS renders "Published Date: 19 May
  // 2026", MOE renders "Published on: <!-- -->01 Apr 2026" (hydration
  // comment between marker and date). Allow comments/tags/NBSP entities
  // between the marker and the date.
  const published = html.match(
    /Published (?:Date|on):(?:<!--.*?-->|<[^>]*>|&#160;|&nbsp;|\s)*(\d{1,2}(?:&#160;|&nbsp;|\s)+\w+(?:&#160;|&nbsp;|\s)+\d{4})/i
  );
  if (published) {
    const cleaned = published[1].replace(/&#160;|&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    const normalized = normalizeDate(cleaned);
    if (normalized) return normalized;
  }
  const timeTag = html.match(/<time[^>]+datetime=["']([^"']+)["']/i);
  if (timeTag) return normalizeDate(timeTag[1]);
  const metas = [
    /<meta\s+(?:property|name)=["']article:published_time["']\s+content=["']([^"']+)["']/i,
    /<meta\s+(?:property|name)=["']article:modified_time["']\s+content=["']([^"']+)["']/i,
    /<meta\s+name=["']publish-date["']\s+content=["']([^"']+)["']/i,
    /<meta\s+name=["']date["']\s+content=["']([^"']+)["']/i,
  ];
  for (const re of metas) {
    const m = html.match(re);
    if (m) return normalizeDate(m[1]);
  }
  const text = stripInlineTags(html);
  const inline = text.match(
    /\b(\d{1,2}\s+(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4})\b/
  );
  if (inline) return normalizeDate(inline[1]);
  return null;
}

function normalizeDate(input: string): string | null {
  if (/^\d{4}-\d{2}-\d{2}/.test(input)) return input.slice(0, 10);
  const months: Record<string, string> = {
    jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
    jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12',
  };
  const m = input.toLowerCase().match(/^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/);
  if (m) {
    const day = m[1].padStart(2, '0');
    const month = months[m[2].slice(0, 3)];
    if (month) return `${m[3]}-${month}-${day}`;
  }
  const d = new Date(input);
  if (!Number.isNaN(d.getTime())) return d.toISOString().slice(0, 10);
  return null;
}

// MDDI's body container sometimes swallows the page's breadcrumb + title
// block, which renders as one <p> starting with the "Newsroom" breadcrumb
// ("Newsroom <Title> Speeches"). Speech bodies never start with "Newsroom",
// so dropping that leading block is safe. (2026-06-20: this leaked into
// every backfilled transcript's first paragraph — header text + a mangled
// machine translation of the title.)
const MDDI_HEADER_RE = /^\s*Newsroom\b/i;

export interface ExtractOptions {
  /** Speech URL — selects the per-ministry body container strategy. */
  sourceUrl?: string;
  /** Page title — short paragraphs that are substrings of the title
   *  (PMO's bare speaker byline, breadcrumb fragments) are dropped. */
  title?: string;
}

/** Walk <p>...</p> blocks inside a given HTML chunk, returning their
 *  stripped text. Drops empty paragraphs and lines hit by SKIP_SUBSTRINGS
 *  / NOISE_LINES / the MDDI breadcrumb header / title fragments. */
function extractPs(chunk: string, opts: ExtractOptions = {}): string[] {
  const out: string[] = [];
  for (const m of chunk.matchAll(/<p([^>]*)>([\s\S]*?)<\/p>/gi)) {
    if (LABEL_CLASS_RE.test(m[1])) continue;
    const text = stripInlineTags(m[2]);
    if (!text) continue;
    if (NOISE_LINES.has(text)) continue;
    if (SKIP_SUBSTRINGS.some((s) => text.includes(s))) continue;
    if (MDDI_HEADER_RE.test(text)) continue;
    if (PUBLISHED_ON_RE.test(text)) continue;
    if (/^\d{1,2}\s+\w+\s+\d{4}$/.test(text)) continue;
    // PMO byline: a short paragraph that is verbatim part of the page
    // title ("DPM Gan Kim Yong"). Length-capped so a genuine short body
    // line ("Thank you.") can't be hit unless it literally appears in
    // the title.
    if (opts.title && text.length < 80 && opts.title.includes(text)) continue;
    out.push(text);
  }
  return out;
}

/** Try to isolate the body container before scanning <p>. Per-ministry
 *  strategies first, then the generic MDDI / <main> fallbacks. */
function tryBodyContainer(html: string, opts: ExtractOptions = {}): string | null {
  // MAS: rich-text body div, sliced off before the related-article
  // teasers (mas-search-card) that live inside the same <main>.
  if (opts.sourceUrl && /mas\.gov\.sg/i.test(opts.sourceUrl)) {
    const start = html.indexOf('_mas-typeset');
    if (start !== -1) {
      const stops = [html.indexOf('mas-search-card', start), html.indexOf('</main>', start)].filter(
        (i) => i !== -1
      );
      const end = stops.length ? Math.min(...stops) : html.length;
      return html.slice(start, end);
    }
  }
  // Strategy 1: div.w-full.overflow-x-auto.break-words (MDDI)
  const s1 = html.match(
    /<div[^>]*class=["'][^"']*\bw-full\b[^"']*\boverflow-x-auto\b[^"']*\bbreak-words\b[^"']*["'][\s\S]*?(?=<\/div>\s*<(?:footer|nav|aside))/i
  );
  if (s1) return s1[0];
  // Strategy 2: <main>...</main> (PMO body is plain <p> blocks in main)
  const s2 = html.match(/<main\b[\s\S]*?<\/main>/i);
  if (s2) return s2[0];
  return null;
}

/** MAS packs multiple numbered speech points ("21. …&nbsp;22. …") and
 *  "o"-bullet sublists into single <p> blocks on some pages (the
 *  2026-08-03 insurers-promise page rendered as 5 mega-paragraphs).
 *  Split them back into one paragraph per point so transcripts read —
 *  and translate — as the speech was delivered. */
export function splitMasPoints(paragraphs: string[]): string[] {
  // A point boundary needs BOTH a sentence-ending mark before it and a
  // "N. Capital" / "a. Capital" marker after — the lookbehind is what
  // keeps identifiers like "RBC 2. Our framework…" from false-splitting.
  const pointBoundary = /(?<=[.!?:;'"”’)])\s+(?=(?:\d{1,2}|[a-z])\.\s+[A-Z“"'])/;
  const bulletBoundary = /(?<=[.:;])\s+(?=o\s+[A-Z])/;
  const out: string[] = [];
  for (const p of paragraphs) {
    for (const part of p.split(pointBoundary)) {
      for (const sub of part.split(bulletBoundary)) {
        const cleaned = sub.replace(/^o\s+/, '').trim();
        if (cleaned) out.push(cleaned);
      }
    }
  }
  return out;
}

export function extractParagraphs(html: string, opts: ExtractOptions = {}): string[] {
  const isMas = !!opts.sourceUrl && /mas\.gov\.sg/i.test(opts.sourceUrl);
  const container = tryBodyContainer(html, opts);
  if (container) {
    const ps = extractPs(container, opts);
    if (ps.length >= 5) return isMas ? splitMasPoints(ps) : ps;
  }
  // Fallback: whole document. Strip script/style first to avoid noise.
  const cleaned = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ');
  const ps = extractPs(cleaned, opts);
  return isMas ? splitMasPoints(ps) : ps;
}

async function fetchHtml(url: string): Promise<string> {
  const resp = await fetch(url, {
    headers: {
      'User-Agent': REAL_UA,
      Accept:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.9',
      'Sec-Ch-Ua': '"Chromium";v="131", "Not_A Brand";v="24", "Google Chrome";v="131"',
      'Sec-Ch-Ua-Mobile': '?0',
      'Sec-Ch-Ua-Platform': '"macOS"',
      'Sec-Fetch-Dest': 'document',
      'Sec-Fetch-Mode': 'navigate',
      'Sec-Fetch-Site': 'none',
      'Sec-Fetch-User': '?1',
      'Upgrade-Insecure-Requests': '1',
    },
    redirect: 'follow',
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status} ${resp.statusText}`);
  return await resp.text();
}

export interface FetchOptions {
  /** Sleep between requests (CloudFront is sensitive). Default 1500 ms. */
  sleepBetweenMs?: number;
  /** Write the raw page payload to scripts/refresh/voices/data/raw/<id>.html. */
  saveRaw?: boolean;
  /** Write the structured speech JSON to data/speeches/<id>.json. Default true. */
  saveSpeechJson?: boolean;
}

export async function fetchSpeeches(
  candidates: Array<{ speechId: string; sourceUrl: string }>,
  options: FetchOptions = {}
): Promise<FetchResult> {
  const sleepBetween = options.sleepBetweenMs ?? 1500;
  const saveSpeechJson = options.saveSpeechJson ?? true;
  const successes: FetchedSpeech[] = [];
  const failures: FetchResult['failures'] = [];

  if (saveSpeechJson) mkdirSync(SPEECHES_DIR, { recursive: true });
  if (options.saveRaw) mkdirSync(RAW_DIR, { recursive: true });

  for (let i = 0; i < candidates.length; i += 1) {
    const c = candidates[i];
    if (i > 0) await sleep(sleepBetween);
    try {
      const html = await fetchHtml(c.sourceUrl);
      if (options.saveRaw) {
        writeFileSync(`${RAW_DIR}/${c.speechId}.html`, html);
      }
      const paragraphs = extractParagraphs(html, {
        sourceUrl: c.sourceUrl,
        title: extractH1(html),
      });
      if (paragraphs.length === 0) {
        failures.push({
          speechId: c.speechId,
          sourceUrl: c.sourceUrl,
          error: 'no-paragraphs',
        });
        continue;
      }
      const record: FetchedSpeech = {
        speechId: c.speechId,
        sourceUrl: c.sourceUrl,
        fetchedAt: new Date().toISOString().slice(0, 10),
        title: extractH1(html),
        publishedDate: extractDate(html),
        paragraphs,
      };
      if (saveSpeechJson) {
        writeFileSync(
          `${SPEECHES_DIR}/${c.speechId}.json`,
          `${JSON.stringify(record, null, 2)}\n`
        );
      }
      successes.push(record);
    } catch (error) {
      failures.push({
        speechId: c.speechId,
        sourceUrl: c.sourceUrl,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  return { successes, failures };
}
