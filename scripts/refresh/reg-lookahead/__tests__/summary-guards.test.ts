// Guards for the two bad records found on 2026-12-19: a consultation
// titled "PDPC", and a bill summary that began "Unable to verify".

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { cleanPageTitle, extractLongTitle, isHedgedSummary, ssoBillUrl } from '../summary-guards.ts';

test('cleanPageTitle drops the site name on either side', () => {
  assert.equal(
    cleanPageTitle('PDPC | Public Consultation on the Proposed Advisory Guidelines on Use of Personal Data in Generative AI'),
    'Public Consultation on the Proposed Advisory Guidelines on Use of Personal Data in Generative AI'
  );
  assert.equal(
    cleanPageTitle('Public Consultation on Digital Infrastructure Bill | MDDI'),
    'Public Consultation on Digital Infrastructure Bill'
  );
  assert.equal(cleanPageTitle('Public Consultation on X'), 'Public Consultation on X');
});

test('ssoBillUrl maps a bill number to the Bills Supplement page', () => {
  assert.equal(ssoBillUrl('9/2026'), 'https://sso.agc.gov.sg/Bills-Supp/9-2026/Published');
  assert.equal(ssoBillUrl('Bill 20/2026'), 'https://sso.agc.gov.sg/Bills-Supp/20-2026/Published');
  assert.equal(ssoBillUrl(undefined), undefined);
});

test('extractLongTitle reads the "An Act to" sentence from the bill page', () => {
  const html =
    '<td>Read the first time on 7 April 2026.</td><td class="longTitle">An Act to amend the Info-communications Media Development Authority Act 2016 to enhance the provisions relating to fair and efficient market conduct in the media industry, and to amend the Telecommunications Act&nbsp;1999 for related purposes.</td><td>Be it enacted by the President</td>';
  assert.equal(
    extractLongTitle(html),
    'An Act to amend the Info-communications Media Development Authority Act 2016 to enhance the provisions relating to fair and efficient market conduct in the media industry, and to amend the Telecommunications Act 1999 for related purposes.'
  );
  assert.equal(extractLongTitle('<p>No bill here</p>'), undefined);
});

test('isHedgedSummary catches a model that did not see the source', () => {
  assert.ok(isHedgedSummary('Unable to verify specific provisions of Bill 9/2026 without current parliamentary sources.'));
  assert.ok(isHedgedSummary('No dates or detailed summary are provided in the excerpt.'));
  assert.ok(isHedgedSummary('IMDA Amendment Bills typically address regulatory updates.'));
  assert.ok(!isHedgedSummary('The Bill sets up two licensing regimes for data centres and cloud services.'));
});
