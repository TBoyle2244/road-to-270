import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { allocate, runContest } from '../js/engine/primaries.js';
import { runConvention } from '../js/engine/convention.js';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { rng } from '../js/engine/rng.js';

const e = getElection(1976);
const rule = (st, p) => e.calendar.find(c => c.state === st && c.party === p);

test('real 1976 delegate rules are in the data', () => {
  assert.deepEqual(validateElection(e), []);
  for (const st of ['IL', 'PA', 'TX']) assert.equal(rule(st, 'D').rule, 'district', `D ${st}`);
  assert.equal(rule('CA', 'R').rule, 'wta');
  assert.equal(rule('MD', 'R').rule, 'wta');
  for (const st of ['TX', 'AL']) assert.equal(rule(st, 'R').rule, 'district', `R ${st}`);
  for (const st of ['MS', 'IA', 'NY']) assert.equal(rule(st, 'R').rule, 'uncommitted', `R ${st}`);
  assert.equal(rule('MA', 'D').rule, 'proportional');
  assert.equal(e.thresholds.D, 15);
  assert.equal(e.thresholds.R, 0);
});

test('district (loophole) primaries reward the leader beyond their vote share', () => {
  let leaderShare = 0;
  for (let seed = 1; seed <= 20; seed++) {
    const a = allocate({ a: 48, b: 30, c: 22 }, 98, 'district', rng(seed), 15);
    assert.equal(Object.values(a).reduce((x, y) => x + y, 0), 98);
    leaderShare += (a.a || 0) / 98;
  }
  assert.ok(leaderShare / 20 > 0.65, `leader got ${(leaderShare / 20 * 100).toFixed(0)}%`);
});

test('Republican proportional contests have no 15% cutoff', () => {
  const a = allocate({ a: 60, b: 32, c: 8 }, 50, 'proportional', rng(1), 0);
  assert.ok(a.c > 0);
});

test('uncommitted contests send delegates to an uncommitted bloc', () => {
  const s = newGame({ year: 1976, party: 'R', playerId: 'ford', seed: 1 });
  const idx = e.calendar.findIndex(c => c.state === 'MS' && c.party === 'R');
  const t = runContest(s, idx, rng(1));
  assert.equal(t.candidates['uncommitted-R'].delegates, 30);
  assert.equal(t.candidates.ford.delegates + t.candidates.reagan.delegates, 0);
});

test('uncommitted delegates pick a side at the convention', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  s.candidates.ford.delegates = 1050; s.candidates.reagan.delegates = 1000;
  s.candidates['uncommitted-R'].delegates = 200;
  const { state, nominee } = runConvention(s, 'R', rng(1));
  assert.ok(['ford', 'reagan'].includes(nominee));
  assert.equal(state.convention.R.final['uncommitted-R'] || 0, 0);
});
