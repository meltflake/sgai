// A passed bill becomes law when the President assents. The bills page of
// Parliament does not show that step. Singapore Statutes Online does.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { actTitleFromBill, findActPath, parseAssent, actsSupplementUrl } from '../assent.ts';

test('actTitleFromBill turns a bill title into the Act title of that year', () => {
  assert.equal(actTitleFromBill('Digital Infrastructure Bill', '2026-10-07'), 'Digital Infrastructure Act 2026');
  assert.equal(
    actTitleFromBill('Info-communications Media Development Authority (Amendment) Bill', '2026-05-07'),
    'Info-communications Media Development Authority (Amendment) Act 2026'
  );
});

test('actsSupplementUrl lists one year of the Acts Supplement', () => {
  assert.equal(actsSupplementUrl(2026), 'https://sso.agc.gov.sg/Browse/Acts-Supp/Published/2026?PageSize=500');
});

test('findActPath finds the Act page link by exact title', () => {
  const html =
    '<a href="/Acts-Supp/24-2026/Published/20261110?DocDate=20261110">Energy Conservation (Amendment) Act 2026</a>' +
    '<a href="/Acts-Supp/25-2026/Published/20261110?DocDate=20261110">Digital Infrastructure Act 2026</a>';
  assert.equal(findActPath(html, 'Digital Infrastructure Act 2026'), 'https://sso.agc.gov.sg/Acts-Supp/25-2026/Published');
  assert.equal(findActPath(html, 'Some Other Act 2026'), undefined);
});

test('parseAssent reads the assent date and the commencement date', () => {
  const dia =
    'The following Act was passed by Parliament on 7 October 2026 and assented to by the President on 29 October 2026:— Digital Infrastructure Act 2026';
  assert.deepEqual(parseAssent(dia), { assentedAt: '2026-10-29', commencedAt: undefined });
  const imda =
    'passed by Parliament on 7 May 2026 and assented to by the President on 25 May 2026:— IMDA (Amendment) Act 2026 I assent. Date of Commencement: 2 October 2026 An Act to amend';
  assert.deepEqual(parseAssent(imda), { assentedAt: '2026-05-25', commencedAt: '2026-10-02' });
  assert.equal(parseAssent('no assent here'), undefined);
});
