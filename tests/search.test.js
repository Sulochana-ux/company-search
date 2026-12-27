import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseCSV, buildIndex, search, asNumber } from '../search.js';

const rows = parseCSV(readFileSync(new URL('../data/companies.csv', import.meta.url), 'utf8'));
const index = buildIndex(rows);
const names = q => search(index, q).results.map(r => r.company.name);
const top = q => search(index, q).results[0];

test('loads all 600 companies', () => assert.equal(rows.length, 600));

test('exact number finds exactly one company', () => {
  const r = search(index, 'u91543wb1991ptc100411').results;
  assert.equal(r.length, 1);
  assert.equal(r[0].company.name, 'Quillon Agro India Private Limited');
});
test('number is found inside pasted text and with spaces', () => {
  assert.equal(top('CIN: U91543WB1991PTC100411 (Quillon)').company.company_number, 'U91543WB1991PTC100411');
  assert.equal(asNumber('U91543 WB 1991 PTC 100411'), 'U91543WB1991PTC100411');
});
test('last six digits work', () => assert.equal(top('100411').kind, 'partial-number'));
test('a mistyped number is offered, not claimed as exact', () =>
  assert.equal(top('U91543WB1991PTC100417').kind, 'near-number'));
test('unknown number finds nothing', () => assert.equal(search(index, 'U00000XX0000PTC999999').results.length, 0));

test('spelling mistakes', () => {
  for (const [q, want] of [['quilon agro', 'Quillon Agro'], ['chandika textile', 'Chandika Textiles'],
    ['vasundhara packging', 'Vasundhra Packaging'], ['blue peak infra', 'Bluepeak Infra'],
    ['bluepeakinfra', 'Bluepeak Infra'], ['sahyadri helthcare', 'Sahyadriya Healthcare'],
    ['zepyhrus logistics', 'Zephyrus Logistics']]) assert.ok(top(q)?.company.name.startsWith(want), q);
});
test('the name without an extra "India" comes first', () =>
  assert.equal(top('chandica textile').company.name, 'Chandika Textiles Private Limited'));
test('"M/s" and "Company" are ignored', () => {
  for (const q of ['M/s Manthan Logistics Pvt Ltd', 'the Manthan Logistics Company']) assert.equal(search(index, q).partial, false, q);
});
test('a single letter asks for more', () => assert.equal(search(index, 'm').mode, 'too-short'));
test('every full registered name comes first, even beside a bracket twin', () => {
  for (const c of rows) assert.equal(top(c.name).company.name, c.name);
});
test('a full old name is marked, a single shared word is not', () => {
  const old = q => search(index, q).results.filter(r => r.kind.startsWith('old') && r.whole);
  assert.ok(old('udayan healthcare').some(r => r.company.name === 'Vasundhra Packaging Limited'));
  assert.equal(old('udayan').length, 0);
});
test('state and year put the intended twin first and keep the rest', () => {
  const r = search(index, 'chandika textiles karnataka 2018').results;
  assert.equal(r[0].company.company_number, 'U48131KA2018PTC181652');
  assert.equal(r.length, search(index, 'chandika textiles').results.length);
  assert.equal(top('chandika textiles in west bengal').company.state, 'West Bengal');
});
test('every company is first or tied when name, state and year are given', () => {
  for (const c of rows) {
    const t = top(`${c.name} ${c.state} ${c.incorporated.slice(0, 4)}`).company;
    assert.deepEqual([t.name, t.state, t.incorporated.slice(0, 4)], [c.name, c.state, c.incorporated.slice(0, 4)]);
  }
});
test('old name, with Pvt Ltd shorthand', () => {
  const r = top('everline foods pvt ltd');
  assert.equal(r.company.name, 'Quillon Agro India Private Limited');
  assert.equal(r.kind, 'old-name');
});
test('a current name ranks above the same text as an old name', () => {
  const r = search(index, 'Udayan Healthcare Limited').results;
  assert.equal(r[0].kind, 'name');
  assert.ok(r.some(x => x.kind === 'old-name' && x.company.name === 'Vasundhra Packaging Limited'));
});
test('all same-named companies are returned', () => {
  const n = names('Parvatiya Trading Private Limited').filter(x => x === 'Parvatiya Trading Private Limited');
  assert.equal(n.length, rows.filter(c => c.name === 'Parvatiya Trading Private Limited').length);
});
test('filters narrow and report what they hid', () => {
  const r = search(index, 'chandika textiles', { state: 'Kerala' });
  assert.equal(r.results.length, 0);
  assert.ok(r.unfiltered > 0);
});
test('empty, junk, legal words only and very long input do not break', () => {
  assert.equal(search(index, '').results.length, 0);
  assert.equal(search(index, '@@@###').mode, 'unreadable');
  assert.equal(search(index, 'private limited').mode, 'too-general');
  assert.equal(search(index, 'qqqqqq wwwwww').results.length, 0);
  assert.doesNotThrow(() => search(index, 'manthan '.repeat(5000)));
});

// Damage one letter in the longest word of every current name, three ways.
test('one-letter typo recall over all 600 names', () => {
  const damage = [w => w.slice(0, 3) + w.slice(4), w => w.slice(0, 2) + w[3] + w[2] + w.slice(4), w => w.slice(0, 4) + 'x' + w.slice(5)];
  let tries = 0, found = 0;
  for (const c of rows) for (const f of damage) {
    const parts = c.name.replace(/ (Private )?Limited$/, '').split(' ');
    const long = parts.reduce((a, b) => (b.length > a.length ? b : a));
    const q = parts.map(p => (p === long ? f(p) : p)).join(' ');
    tries++;
    if (search(index, q).results.slice(0, 10).some(r => r.company === c)) found++;
  }
  console.log(`typo recall in top 10: ${found}/${tries}`);
  assert.ok(found / tries > 0.98);
});
