import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { allocate, runContest, checkDropouts } from '../js/engine/primaries.js';
import { runDebate } from '../js/engine/debates.js';
import { advanceWeek } from '../js/engine/turn.js';
import { getElection } from '../js/data/index.js';
import { rng } from '../js/engine/rng.js';
import { resolveEvent } from '../js/engine/events.js';

const e = getElection(1976);
const start = () => newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 9 });

test('proportional splits delegates by vote share (15% threshold)', () => {
  const a = allocate({ a: 50, b: 30, c: 12, d: 8 }, 100, 'proportional');
  assert.equal(a.c || 0, 0);
  assert.equal(a.d || 0, 0);
  assert.equal(a.a + a.b, 100);
  assert.ok(a.a > a.b);
  assert.equal(a.a, 63); // 50/80 of 100 = 62.5 -> largest remainder
});

test('proportional with nobody over threshold still allocates', () => {
  const a = allocate({ a: 14, b: 13, c: 12 }, 10, 'proportional');
  assert.equal(Object.values(a).reduce((x, y) => x + y, 0), 10);
});

test('winner-take-all gives all to leader', () => {
  assert.deepEqual(allocate({ a: 40, b: 45, c: 15 }, 167, 'wta'), { b: 167 });
});

test('contest sums equal contest delegates and marks done', () => {
  const idx = e.calendar.findIndex(c => c.state === 'IA' && c.party === 'D');
  const s = runContest(start(), idx, rng(2));
  const total = Object.values(s.candidates).filter(c => c.party === 'D').reduce((a, c) => a + c.delegates, 0);
  assert.equal(total, 47);
  assert.ok(s.contestsDone.includes(idx));
  assert.ok(s.contestResults[idx].winner);
});

test('contest winner gains momentum', () => {
  const idx = e.calendar.findIndex(c => c.state === 'NH' && c.party === 'D');
  const s = runContest(start(), idx, rng(2));
  const w = s.contestResults[idx].winner;
  assert.ok(s.candidates[w].momentum > 0);
});

test('broke AI drops out', () => {
  const s = start();
  s.candidates.harris.money = -250;
  const t = checkDropouts(s);
  assert.equal(t.candidates.harris.active, false);
  assert.equal(t.candidates.harris.exitReason, 'out of money');
});

test('player past the debt limit goes into a money crisis', () => {
  const s = start();
  s.candidates.carter.money = -250;
  const t = checkDropouts(s);
  assert.notEqual(t.phase, 'results');
  assert.ok(t.candidates.carter.crisis > 0);
});

test('withdraw action ends run', () => {
  const t = advanceWeek(start(), [{ action: 'withdraw' }]);
  assert.equal(t.phase, 'results');
});

test('debate prep improves debate result on average', () => {
  let prepped = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const s = start();
    s.candidates.udall.prep = 45;
    const t = runDebate(s, { date: '1976-02-16', phase: 'primary', party: 'D' }, rng(seed));
    if (t.lastDebate.winner === 'udall') prepped++;
  }
  assert.ok(prepped >= 15, `udall won ${prepped}/40`);
});

test('weeks through Iowa move phase to primaries and award delegates', () => {
  let s = start();
  for (let i = 0; i < 16; i++) {
    while (s.pending.length) s = resolveEvent(s, s.pending[0], 0);
    s = advanceWeek(s, [{ action: 'fundraise' }, { action: 'campaignState', target: 'IA' }]);
  }
  assert.equal(s.phase, 'primaries');
  const total = Object.values(s.candidates).filter(c => c.party === 'D').reduce((a, c) => a + c.delegates, 0);
  assert.ok(total >= 47);
});
