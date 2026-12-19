// scripts/archive/policy-sources.ts
// ────────────────────────────────────────────────────────────────────────
// Keep a dated text copy of every policy source document.
//
// Government pages change and disappear. The site links to them, but a link
// does not keep the words. This script fetches each `sourceUrl` and `pdfUrl`
// in src/data/policies.ts, extracts the plain text, and writes a new version
// only when the text changed since the last stored version. Over the years
// the folder becomes a version history of each document.
//
// Output (plain files, not used by the site build):
//   archive/policy-sources/<key>/<YYYY-MM-DD>.txt   extracted text
//   archive/policy-sources/manifest.json            one row per URL
//
// Full text is kept only for public-sector sources (see OFFICIAL_HOSTS).
// The raw bytes are not stored (PDFs are large). The manifest keeps the
// sha256 of the raw bytes, so a later copy can be checked against it, and
// the closest Wayback Machine snapshot when one exists.
//
// USAGE:
//   npx tsx scripts/archive/policy-sources.ts [--dry-run] [--limit=N] [--no-commit] [--no-push]

import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { chromium, type Browser } from 'playwright';

import { categories } from '../../src/data/policies.ts';
import { autoCommit, buildPRBody, pushAndOpenPR } from '../lib/auto-commit.ts';

const ROOT = 'archive/policy-sources';
const MANIFEST = join(ROOT, 'manifest.json');
const UA = 'Mozilla/5.0 (compatible; sgai-archive/1.0; +https://sgai.md/)';

interface Version {
  fetchedAt: string;
  httpStatus: number;
  contentType: string;
  bytes: number;
  rawSha256: string;
  textSha256: string;
  textChars: number;
  /** null when the source is not official: hashes only, no stored text. */
  file: string | null;
}

interface SourceRow {
  key: string;
  url: string;
  kind: 'page' | 'pdf';
  policyIds: string[];
  lastCheckedAt: string;
  lastError: string | null;
  waybackUrl: string | null;
  versions: Version[];
}

interface Manifest {
  schemaVersion: 1;
  note: string;
  updatedAt: string;
  sources: SourceRow[];
}

const flags = new Set(process.argv.slice(2));
const limitArg = process.argv.find((a) => a.startsWith('--limit='));
const LIMIT = limitArg ? Number(limitArg.split('=')[1]) : Infinity;
const DRY = flags.has('--dry-run');
const today = new Date().toISOString().slice(0, 10);

// Full text is stored only for public-sector sources. The repo is public,
// and news or company pages are copyrighted; for those the manifest keeps
// the hashes and the Wayback link, not the words.
const OFFICIAL_HOSTS = [/\.gov\.sg$/, /(^|\.)gov\.uk$/, /\.gov$/, /^(www\.)?asean\.org$/, /^(www\.)?gpai\.ai$/, /^(www\.)?aiverifyfoundation\.sg$/];
const isOfficial = (url: string) => OFFICIAL_HOSTS.some((re) => re.test(new URL(url).hostname));

const sha256 = (b: Buffer | string) => createHash('sha256').update(b).digest('hex');

function keyFor(url: string): string {
  const host = new URL(url).hostname.replace(/^www\./, '').replace(/[^a-z0-9.-]/gi, '');
  return `${host}-${sha256(url).slice(0, 10)}`;
}

function listTargets(): Map<string, { kind: 'page' | 'pdf'; policyIds: string[] }> {
  const out = new Map<string, { kind: 'page' | 'pdf'; policyIds: string[] }>();
  const add = (url: string | undefined, kind: 'page' | 'pdf', id: string) => {
    if (!url || !/^https?:\/\//.test(url)) return;
    const row = out.get(url) ?? { kind, policyIds: [] };
    if (!row.policyIds.includes(id)) row.policyIds.push(id);
    out.set(url, row);
  };
  for (const c of categories)
    for (const p of c.policies) {
      const id = p.id ?? p.titleEn ?? p.title;
      add(p.sourceUrl, /\.pdf($|\?)/i.test(p.sourceUrl ?? '') ? 'pdf' : 'page', id);
      add(p.pdfUrl, 'pdf', id);
    }
  return out;
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };

/** HTML to readable text. Keeps block breaks so the copy stays readable;
 *  prefers <main> or <article> to drop site chrome. */
export function htmlToText(html: string): string {
  const body =
    html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html.match(/<article[\s\S]*?<\/article>/i)?.[0] ?? html;
  return body
    .replace(/<(script|style|noscript|svg|nav|header|footer|form)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|h[1-6]|li|tr|section|article|blockquote|table)>/gi, '\n')
    .replace(/<li[^>]*>/gi, '- ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e: string) => {
      if (ENTITIES[e]) return ENTITIES[e];
      const code = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : e.startsWith('#') ? Number(e.slice(1)) : NaN;
      return Number.isInteger(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : m;
    })
    .replace(/[ \t\u00a0]+/g, ' ')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .join('\n');
}

function pdfToText(buf: Buffer): string {
  const dir = mkdtempSync(join(tmpdir(), 'sgai-pdf-'));
  try {
    writeFileSync(join(dir, 'in.pdf'), buf);
    const r = spawnSync('pdftotext', ['-enc', 'UTF-8', join(dir, 'in.pdf'), join(dir, 'out.txt')]);
    if (r.error || r.status !== 0) throw new Error(`pdftotext failed: ${r.error?.message ?? r.stderr}`);
    return readFileSync(join(dir, 'out.txt'), 'utf8')
      .split('\n')
      .map((l) => l.trimEnd())
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

async function fetchBytes(url: string): Promise<{ status: number; type: string; buf: Buffer }> {
  const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(60000) });
  const buf = Buffer.from(await res.arrayBuffer());
  return { status: res.status, type: (res.headers.get('content-type') ?? '').split(';')[0].trim(), buf };
}

async function wayback(url: string): Promise<string | null> {
  try {
    const r = await fetch(`https://archive.org/wayback/available?url=${encodeURIComponent(url)}`, {
      signal: AbortSignal.timeout(20000),
    });
    const j = (await r.json()) as { archived_snapshots?: { closest?: { url?: string; available?: boolean } } };
    const c = j.archived_snapshots?.closest;
    return c?.available && c.url ? c.url.replace(/^http:/, 'https:') : null;
  } catch {
    return null;
  }
}

let browser: Browser | null = null;

/** Script-only sites (IMDA, PDPC) send an empty shell to plain fetch.
 *  Render them in headless Chromium and read the text after load. */
async function renderedText(url: string): Promise<string> {
  browser ??= await chromium.launch();
  const page = await browser.newPage({ userAgent: UA });
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    const html = await page.content();
    return htmlToText(html);
  } finally {
    await page.close();
  }
}

function loadManifest(): Manifest {
  if (existsSync(MANIFEST)) return JSON.parse(readFileSync(MANIFEST, 'utf8')) as Manifest;
  return {
    schemaVersion: 1,
    note: 'Text copies of policy source documents. A new version is stored only when the extracted text changes.',
    updatedAt: today,
    sources: [],
  };
}

async function main() {
  const manifest = loadManifest();
  const byUrl = new Map(manifest.sources.map((s) => [s.url, s]));
  const targets = [...listTargets()].slice(0, LIMIT);
  const added: Array<{ url: string; file: string | null }> = [];
  const failed: Array<{ url: string; error: string }> = [];

  for (const [url, t] of targets) {
    const row: SourceRow = byUrl.get(url) ?? {
      key: keyFor(url),
      url,
      kind: t.kind,
      policyIds: [],
      lastCheckedAt: today,
      lastError: null,
      waybackUrl: null,
      versions: [],
    };
    row.policyIds = t.policyIds;
    row.lastCheckedAt = today;
    try {
      const { status, type, buf } = await fetchBytes(url);
      if (status >= 400) throw new Error(`HTTP ${status}`);
      const isPdf = type === 'application/pdf' || buf.subarray(0, 5).toString() === '%PDF-';
      row.kind = isPdf ? 'pdf' : 'page';
      let text = isPdf ? pdfToText(buf) : htmlToText(buf.toString('utf8'));
      if (!isPdf && text.length < 1000) {
        const rendered = await renderedText(url).catch((e: Error) => {
          process.stdout.write(`  ~ render skipped for ${url}: ${e.message.split('\n')[0]}\n`);
          return '';
        });
        if (rendered.length > text.length) text = rendered;
      }
      if (text.length < 200) throw new Error(`extracted only ${text.length} chars (blocked page or script-only site)`);
      const textSha256 = sha256(text);
      const last = row.versions.at(-1);
      if (last?.textSha256 !== textSha256) {
        const file = isOfficial(url) ? `${row.key}/${today}.txt` : null;
        const header = `Source: ${url}\nFetched: ${today}\nPolicies: ${row.policyIds.join(', ')}\nRaw sha256: ${sha256(buf)}\n\n`;
        if (!DRY && file) {
          mkdirSync(join(ROOT, row.key), { recursive: true });
          writeFileSync(join(ROOT, file), header + text + '\n');
        }
        row.versions.push({
          fetchedAt: today,
          httpStatus: status,
          contentType: type,
          bytes: buf.length,
          rawSha256: sha256(buf),
          textSha256,
          textChars: text.length,
          file,
        });
        added.push({ url, file });
        process.stdout.write(`  + ${file ?? `${row.key} (hash only)`} (${text.length} chars)\n`);
      } else {
        process.stdout.write(`  = ${row.key} unchanged\n`);
      }
      row.lastError = null;
    } catch (e) {
      row.lastError = e instanceof Error ? e.message : String(e);
      failed.push({ url, error: row.lastError });
      process.stdout.write(`  ! ${url}: ${row.lastError}\n`);
    }
    row.waybackUrl = (await wayback(url)) ?? row.waybackUrl;
    byUrl.set(url, row);
  }

  await browser?.close();
  manifest.sources = [...byUrl.values()].sort((a, b) => a.key.localeCompare(b.key));
  manifest.updatedAt = today;
  if (!DRY) writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');

  const report = (extra: Record<string, unknown>) =>
    process.stdout.write('\n' + JSON.stringify({ domain: 'policy-sources', added: added.length, failures: failed.length, ...extra }) + '\n');

  if (DRY || flags.has('--no-commit') || added.length === 0) {
    report({ reason: DRY ? 'dry-run' : added.length === 0 ? 'no-change' : 'no-commit' });
    return;
  }
  const commit = autoCommit({
    domain: 'policy-sources',
    files: [ROOT],
    message: `archive(policy-sources): ${added.length} new text versions`,
  });
  let prUrl = '';
  if (!flags.has('--no-push')) {
    const body = buildPRBody({
      domain: 'policy-sources',
      diffStat: commit.diffStat,
      newEntries: added.map((a) => ({ title: a.file ?? `${a.url} (hash only)`, sourceUrl: a.url, confidence: 'high' as const })),
    });
    const failLines = failed.map((f) => `- ${f.url}: ${f.error}`).join('\n');
    const pr = await pushAndOpenPR({
      branch: commit.branch,
      title: `[data-refresh] policy-sources: ${added.length} new text versions`,
      body: failed.length ? `${body}\n\n## Fetch failures\n${failLines}` : body,
      labels: ['data-refresh'],
    });
    prUrl = pr.pr?.url ?? '';
  }
  report({ pr_url: prUrl || null });
}

await main();
