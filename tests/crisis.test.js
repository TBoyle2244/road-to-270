import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { checkDropouts, CRISIS_WEEKS } from '../js/engine/primaries.js';
import { advanceWeek } from '../js/engine/turn.js';
import { simulateRest } from '../js/engine/spectate.js';
import { staffOf } from '../js/engine/staff.js';
import { saveGame, loadGame, loadPrevious } from '../js/engine/save.js';

const g = () => newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 2 });

test('going past the debt limit starts a money crisis instead of folding', () => {
  const s = g(); s.candidates.carter.money = -300;
  const t = checkDropouts(s);
  assert.notEqual(t.phase, 'results');
  assert.equal(t.candidates.carter.crisis, CRISIS_WEEKS);
  assert.equal(staffOf(t, 'carter').length, 0, 'senior staff quit');
  assert.ok(t.candidates.carter.momentum < s.candidates.carter.momentum);
});

test('getting back above the limit ends the crisis', () => {
  const s = g(); s.candidates.carter.money = -300;
  const t = checkDropouts(s);
  t.candidates.carter.money = 50;
  assert.equal(checkDropouts(t).candidates.carter.crisis, 0);
});

test('still past the limit when the crisis runs out: the campaign folds', () => {
  let s = g(); s.candidates.carter.money = -300;
  s = checkDropouts(s);
  for (let i = 0; i < CRISIS_WEEKS && s.phase !== 'results'; i++) {
    s.candidates.carter.money = -300;
    s.pending = []; s.pendingDebate = null;
    s = advanceWeek(s, []);
  }
  assert.equal(s.phase, 'results');
  assert.equal(s.outcome.type, 'withdrew');
});

test('when your run ends, the rest of the race still plays out', () => {
  const s = g();
  const t = advanceWeek(s, [{ action: 'withdraw' }]);
  const rest = simulateRest(t);
  assert.ok(rest.nominees.D && rest.nominees.R, 'both parties pick nominees');
  assert.ok(rest.results && rest.results.ev.D + rest.results.ev.R === 538);
});

test('you can go back one week', () => {
  const mem = {};
  globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; }, removeItem: k => { delete mem[k]; } };
  const a = g(); saveGame(a);
  const b = { ...a, week: 1, date: '1975-10-13' }; saveGame(b);
  assert.equal(loadGame().week, 1);
  assert.equal(loadPrevious().week, 0);
  delete globalThis.localStorage;
});
