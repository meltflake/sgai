// URL reachability validator for "LLM-supplemented" data pipelines.
//
// Front-line defense against fabricated URLs whose format looks right
// but the page never existed (e.g. `fintechfestival.sg/speakers/spkr<NUMBER>-<slug>`
// where the slug is real but the spkr ID was hallucinated).
//
// Per CLAUDE.md rule #6 (sourceUrl 真实性约定): every "LLM 补脑" pipeline
// — voices prospect, manual edits, agent batch backfill, etc. — must run
// every sourceUrl through this check before writing to src/data/*.ts.
//
// Pipelines that already have ground-truth APIs (hansard SPRS, YouTube)
// don't need this — the URL is asserted by the upstream API, not invented.

import { spawnSync } from 'node:child_process';

export type UrlCheckEntry = {
  url: string;
  /** Where in the prospect record the url lives, e.g. 'signatureWork[2].sourceUrl'. Used for error reports only. */
  context?: string;
};

export type UrlCheckResult = {
  url: string;
  context?: string;
  /** HTTP status number, or `'ERR:<name>'` for fetch failures. */
  status: number | string;
};

export type ValidateOptions = {
  /** Max parallel fetches. Default 6. */
  concurrency?: number;
  /** Per-request timeout. Default 10 s. */
  timeoutMs?: number;
  /**
   * Times to retry a *transient* result (an `ERR:*` fetch error — TypeError /
   * AbortError / network reset — or a 5xx server error) before declaring a URL
   * broken. Default 2. A 4xx (incl. 404/410) is deterministic and never retried.
   * Without this, a slow-but-live URL (200 in 3–6 s) intermittently times out
   * under concurrent load, or a big site blips a momentary 500, and gets flagged
   * broken — a false positive that opens a spurious weekly issue.
   */
  retries?: number;
};

/**
 * Treat as "reachable enough":
 * - 2xx, 3xx — page exists.
 * - 401 / 403 / 429 — bot wall, paywall, or rate limit. Page likely real;
 *   we can't disprove existence. Caller should still hand-verify.
 * - 999 — LinkedIn's anti-bot signal (and a few similar JS-required sites).
 *   Treated as a soft-warn rather than a hard fail; the page exists, the
 *   server just doesn't want a non-browser User-Agent.
 *
 * Anything else (404, 410, 5xx, network/DNS error, timeout) → broken.
 */
export function isReachable(status: number | string): boolean {
  if (typeof status !== 'number') return false;
  if (status >= 200 && status < 400) return true;
  return status === 401 || status === 403 || status === 429 || status === 999;
}

/**
 * Validate a list of URLs concurrently. Returns only the broken ones.
 * Pass an empty array → empty array (no work).
 */
export async function validateUrls(
  entries: UrlCheckEntry[],
  opts: ValidateOptions = {},
): Promise<UrlCheckResult[]> {
  const concurrency = opts.concurrency ?? 6;
  const timeoutMs = opts.timeoutMs ?? 10000;
  const retries = opts.retries ?? 2;
  const broken: UrlCheckResult[] = [];
  const queue = [...entries];

  async function worker() {
    while (queue.length) {
      const item = queue.shift();
      if (!item) break;
      const status = await checkWithRetry(item.url, timeoutMs, retries);
      if (!isReachable(status)) broken.push({ url: item.url, context: item.context, status });
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, entries.length) }, () => worker());
  await Promise.all(workers);
  return broken;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * A *transient* result worth retrying: the fetch threw (timeout / network reset
 * / TLS → `ERR:*` string), or the server returned 5xx. Both are "not the page's
 * fault, probably temporary" — a slow homepage that times out under concurrent
 * load, or a momentary 502/500 on a big site. A 4xx (incl. 404/410) is a
 * deterministic "page not there" — re-fetching won't change it, so we don't
 * retry it (and 401/403/429/999 are already soft-passed by isReachable).
 */
export function isTransient(status: number | string): boolean {
  return typeof status === 'string' || status >= 500;
}

/**
 * checkOne, but retry transient results with a short backoff so a slow-but-live
 * URL gets independent chances instead of an intermittent false "broken".
 */
async function checkWithRetry(url: string, timeoutMs: number, retries: number): Promise<number | string> {
  let status = await checkOne(url, timeoutMs);
  for (let attempt = 1; isTransient(status) && attempt <= retries; attempt += 1) {
    await sleep(400 * attempt);
    status = await checkOne(url, timeoutMs);
  }
  // Node's fetch and curl do not share a network stack. oecd.ai / gpai.ai /
  // helsinki.fi answered curl with 2xx/3xx while fetch hit ETIMEDOUT on every
  // retry, so the weekly url-health eval reported 9 false "broken" URLs
  // (2026-10-12). A second opinion from curl settles an `ERR:*` verdict.
  if (typeof status === 'string') {
    const second = curlStatus(url, timeoutMs);
    if (second !== null) return second;
  }
  return status;
}

const FULL_BROWSER_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 13_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

// Two UA personalities, tried in order. The full Chrome UA keeps bot-walled
// hosts happy (LinkedIn 404, several .gov.sg pages 403, moovita.com 406 with a
// bare UA). But some WAFs fingerprint the "too perfect" Chrome UA over HTTP/2
// and kill the stream: oxfordinsights.com → ERR_HTTP2_STREAM_ERROR and
// simonchesterman.com → 502, both stable since 2026-11 and flagged as broken
// by every weekly url-health run. A bare `Mozilla/5.0` passes those. Every URL
// gets both personalities before the checker calls it broken.
const USER_AGENTS = [FULL_BROWSER_UA, 'Mozilla/5.0'];

/** HTTP status via the system curl, or null when curl is missing or every
 *  attempt fails to produce a status code. Per UA: HEAD first; a >=400 HEAD is
 *  re-tried as GET because some servers reject HEAD or answer GET 200 where
 *  HEAD 400 (mindline.sg). The first "good" result (<400 or a soft-wall code)
 *  wins; otherwise the last status seen is returned.
 *  `curlBin` is injectable for tests. */
export function curlStatus(url: string, timeoutMs: number, curlBin = 'curl'): number | null {
  const maxTime = String(Math.max(1, Math.ceil(timeoutMs / 1000)));
  const run = (ua: string, method: 'HEAD' | 'GET'): number | null => {
    const args = ['-sS', '-o', '/dev/null', '-w', '%{http_code}', '-L', '-m', maxTime, '-A', ua];
    if (method === 'HEAD') args.push('-I');
    args.push(url);
    const r = spawnSync(curlBin, args, { encoding: 'utf8', timeout: timeoutMs * 2 + 2000 });
    if (r.error || r.status !== 0) return null;
    const code = Number((r.stdout || '').trim());
    return Number.isInteger(code) && code >= 100 && code <= 599 ? code : null;
  };
  let last: number | null = null;
  for (const ua of USER_AGENTS) {
    const head = run(ua, 'HEAD');
    if (head !== null && head < 400) return head;
    const get = run(ua, 'GET');
    const code = get ?? head;
    if (code !== null && (code < 400 || code === 401 || code === 403 || code === 429 || code === 999)) return code;
    if (code !== null) last = code;
  }
  return last;
}

async function checkOne(url: string, timeoutMs: number): Promise<number | string> {
  const baseHeaders = {
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9',
  };

  async function fetchOnce(method: 'HEAD' | 'GET', headers: Record<string, string>): Promise<Response> {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { method, redirect: 'follow', signal: controller.signal, headers });
    } finally {
      clearTimeout(t);
    }
  }

  let last: number | string = 'ERR:fetch';
  for (const ua of USER_AGENTS) {
    const headers = { ...baseHeaders, 'User-Agent': ua };
    try {
      let resp = await fetchOnce('HEAD', headers);
      // Some servers reject HEAD or return wrong status for HEAD. Retry with
      // GET whenever HEAD looks failed — e.g. mindline.sg answers HEAD 400
      // but GET 200 (2026-12-27). Only override when GET reveals the page is
      // actually live or behind a soft wall; a GET 404 must not mask a HEAD 400.
      if (resp.status >= 400) {
        try {
          const getResp = await fetchOnce('GET', headers);
          if (isReachable(getResp.status)) {
            resp = getResp;
          }
        } catch {
          /* keep HEAD result */
        }
      }
      if (isReachable(resp.status)) return resp.status;
      last = resp.status;
    } catch (err) {
      const e = err as { name?: string };
      // Slow / flaky server → AbortError. Retry once with GET; servers
      // sometimes stall on HEAD but stream a quick GET.
      if (e.name === 'AbortError') {
        try {
          const resp = await fetchOnce('GET', headers);
          if (isReachable(resp.status)) return resp.status;
          last = resp.status;
          continue;
        } catch (err2) {
          const e2 = err2 as { name?: string };
          last = `ERR:${e2.name ?? 'fetch'}`;
          continue;
        }
      }
      last = `ERR:${e.name ?? 'fetch'}`;
    }
  }
  return last;
}

/**
 * Walk a prospect-shaped object and pull every sourceUrl from the standard
 * voices fields. Handy default for voices/people-style data; other
 * pipelines should hand-build their own UrlCheckEntry[] list.
 */
export function collectVoicesSourceUrls(
  data: Record<string, unknown>,
  fields: readonly string[] = ['signatureWork', 'notableQuotes', 'speakingRecord', 'externalRoles'],
): UrlCheckEntry[] {
  const out: UrlCheckEntry[] = [];
  for (const k of fields) {
    const arr = data[k];
    if (!Array.isArray(arr)) continue;
    arr.forEach((entry, i) => {
      if (entry && typeof entry === 'object') {
        const url = (entry as Record<string, unknown>).sourceUrl;
        if (typeof url === 'string' && /^https?:\/\//i.test(url)) {
          out.push({ url, context: `${k}[${i}].sourceUrl` });
        }
      }
    });
  }
  return out;
}
