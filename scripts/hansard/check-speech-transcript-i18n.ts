// scripts/hansard/check-speech-transcript-i18n.ts
// ────────────────────────────────────────────────────────────────────────
// Five-language hard gate for MDDI speech transcripts (rule #8 sibling of the
// debate gate). Full-scan, non-diff: walks every speechTranscripts entry and
// requires ja/ko to be present and paragraph-aligned with zh once a zh body
// exists. zh-tw is not stored (OpenCC-derived at render time, rule #10).
//
// Records with an empty zh body (source: 'unavailable' placeholders) are
// exempt — the page renders the localized "pending" fallback, not a
// wrong-language body.
//
// The existing eval:transcript (transcript-coverage) still owns the
// "a new mddiSpeeches url has NO transcript record at all" bug class in
// diff/cron mode; this gate owns ja/ko completeness across all records.

import { speechTranscripts } from '../../src/data/speech-transcripts.ts';



const errors: string[] = [];

for (const [id, t] of Object.entries(speechTranscripts)) {
  const zhLen = (t.paragraphs ?? []).length;
  if (zhLen === 0) continue; // unavailable placeholder — exempt

  // 2026-12: ja/ko editions are retired. A zh body needs its English source.
  if ((t.paragraphsEn ?? []).length === 0) errors.push(`${id}: missing English source transcript (paragraphsEn)`);
}

const total = Object.keys(speechTranscripts).length;
if (errors.length > 0) {
  console.error(`[check-speech-transcripts] ${errors.length} issue(s):`);
  for (const error of errors.slice(0, 80)) console.error(`- ${error}`);
  if (errors.length > 80) console.error(`... ${errors.length - 80} more`);
  process.exit(1);
}

console.log(`[check-speech-transcripts] OK — ${total} speech transcripts have zh + en text.`);
