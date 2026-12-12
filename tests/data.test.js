import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateElection } from '../js/data/schema.js';
import { getElection, YEARS } from '../js/data/index.js';

const e = getElection(1976);

test('1976 data is valid', () => {
  assert.deepEqual(validateElection(e), []);
});

test('electoral votes total 538', () => {
  assert.equal(e.states.reduce((s, x) => s + x.ev, 0), 538);
  assert.equal(e.states.length, 51);
});

test('calendar sorted by date', () => {
  const dates = e.calendar.map(c => c.date);
  assert.deepEqual(dates, [...dates].sort());
});

test('calendar delegates cover delegatesToWin for both parties', () => {
  for (const p of ['D', 'R']) {
    const sum = e.calendar.filter(c => c.party === p).reduce((s, c) => s + c.delegates, 0);
    assert.ok(sum >= e.delegatesToWin[p], `${p}: ${sum} < ${e.delegatesToWin[p]}`);
  }
});

test('every candidate party is D or R and ids unique', () => {
  const ids = e.candidates.map(c => c.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const c of e.candidates) assert.ok(['D', 'R'].includes(c.party));
});

test('vp shortlists have home states that exist', () => {
  const codes = new Set(e.states.map(s => s.code));
  for (const p of ['D', 'R']) {
    assert.ok(e.vpShortlist[p].length >= 3);
    for (const v of e.vpShortlist[p]) assert.ok(codes.has(v.home), v.name);
  }
});

test('validateElection flags missing year', () => {
  const bad = { ...e, year: undefined };
  assert.ok(validateElection(bad).length > 0);
});

test('YEARS lists 1976', () => {
  assert.ok(YEARS.includes(1976));
});
