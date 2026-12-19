// scripts/refresh/reg-lookahead/summary-guards.ts
// ────────────────────────────────────────────────────────────────────────
// Pure helpers that keep model guesses out of the lookahead records.
//
// Two bad records reached the site (found 2026-12-19):
//   - a consultation titled "PDPC": the page title is "PDPC | <real title>"
//     and the old code kept the part before the last "|".
//   - a bill summary that began "Unable to verify": the model was asked to
//     summarise a bill from its title alone.
//
// The bill summary now starts from the long title on Singapore Statutes
// Online, which is the official one-sentence statement of what a bill does.

const SITE_NAMES = new Set([
  'pdpc',
  'imda',
  'mddi',
  'mas',
  'csa',
  'personal data protection commission',
  'infocomm media development authority',
  'ministry of digital development and information',
]);

/** The page's own title, without the site name on either side of a "|". */
export function cleanPageTitle(raw: string): string {
  const parts = raw
    .split('|')
    .map((p) => p.trim())
    .filter(Boolean);
  const real = parts.filter((p) => !SITE_NAMES.has(p.toLowerCase()));
  const pick = (real.length > 0 ? real : parts).sort((a, b) => b.length - a.length)[0];
  return pick ?? raw.trim();
}

/** Bills Supplement page for a bill number such as "9/2026" or "Bill 9/2026". */
export function ssoBillUrl(billNumber: string | undefined): string | undefined {
  const m = billNumber?.match(/(\d+)\/(\d{4})/);
  return m ? `https://sso.agc.gov.sg/Bills-Supp/${m[1]}-${m[2]}/Published` : undefined;
}

/** The long title ("An Act to ...") from a Bills Supplement page. */
export function extractLongTitle(html: string): string | undefined {
  const text = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/[\u00a0\u2011]/g, (c) => (c === '\u2011' ? '-' : ' '))
    .replace(/\s+/g, ' ');
  const m = text.match(/An Act to [^.]{20,1500}?\.(?= |$)/);
  return m ? m[0].trim() : undefined;
}

const HEDGE_RE =
  /unable to (verify|determine|confirm)|cannot (verify|determine|confirm)|without (current|access to)|not provided in the (excerpt|text|source)|no (dates|details|detailed summary|information)[^.]{0,40}(provided|available)|typically (address|cover|include)|likely (regulates|covers|addresses)/i;

/** True when a summary shows the model did not see the source text. */
export function isHedgedSummary(summary: string): boolean {
  return HEDGE_RE.test(summary);
}
