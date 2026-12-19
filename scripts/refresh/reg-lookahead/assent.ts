// scripts/refresh/reg-lookahead/assent.ts
// ────────────────────────────────────────────────────────────────────────
// Observe the last step of a bill: assent by the President.
//
// The bills page of Parliament stops at "Date Passed". Singapore Statutes
// Online (SSO) publishes each new Act in the Acts Supplement with the
// sentence "passed by Parliament on <date> and assented to by the
// President on <date>". Pure functions; run.ts does the network calls.

const SSO = 'https://sso.agc.gov.sg';

const MONTHS: Record<string, string> = {
  january: '01',
  february: '02',
  march: '03',
  april: '04',
  may: '05',
  june: '06',
  july: '07',
  august: '08',
  september: '09',
  october: '10',
  november: '11',
  december: '12',
};

function toIso(day: string, month: string, year: string): string | undefined {
  const mm = MONTHS[month.toLowerCase()];
  return mm ? `${year}-${mm}-${day.padStart(2, '0')}` : undefined;
}

/** "Digital Infrastructure Bill" passed in 2026 → "Digital Infrastructure Act 2026". */
export function actTitleFromBill(billTitle: string, passedAt: string): string {
  return `${billTitle.replace(/\s+Bill\s*$/i, '').trim()} Act ${passedAt.slice(0, 4)}`;
}

/** The Acts Supplement list of one year. */
export function actsSupplementUrl(year: number): string {
  return `${SSO}/Browse/Acts-Supp/Published/${year}?PageSize=500`;
}

/** The Act page for `actTitle` in an Acts Supplement list, without the date suffix. */
export function findActPath(listHtml: string, actTitle: string): string | undefined {
  const want = actTitle.replace(/\s+/g, ' ').trim().toLowerCase();
  const re = /<a[^>]+href="(\/Acts-Supp\/\d+-\d{4})\/Published[^"]*"[^>]*>([^<]+)<\/a>/g;
  for (const m of listHtml.matchAll(re)) {
    const text = m[2]
      .replace(/&amp;/g, '&')
      .replace(/[\u2011]/g, '-')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
    if (text === want) return `${SSO}${m[1]}/Published`;
  }
  return undefined;
}

export interface Assent {
  assentedAt: string;
  /** Present only when the Act page states a commencement date. */
  commencedAt: string | undefined;
}

/** Assent and commencement dates from the text of an Act page. */
export function parseAssent(text: string): Assent | undefined {
  const a = text.match(/assented to by the President on (\d{1,2}) ([A-Za-z]+) (\d{4})/);
  const assentedAt = a ? toIso(a[1], a[2], a[3]) : undefined;
  if (!assentedAt) return undefined;
  const c = text.match(/Date of Commencement:\s*(\d{1,2}) ([A-Za-z]+) (\d{4})/);
  return { assentedAt, commencedAt: c ? toIso(c[1], c[2], c[3]) : undefined };
}
