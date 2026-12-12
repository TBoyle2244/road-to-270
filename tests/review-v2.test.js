import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { applyAction, runPlan } from '../js/engine/actions.js';
import { openFloor, floorMove } from '../js/engine/floor.js';
import { fireEventsInPlace } from '../js/engine/events.js';
import { getElection } from '../js/data/index.js';
import { rng } from '../js/engine/rng.js';

test('asking an already-taken endorser costs nothing', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'udall', seed: 1 });
  s.endorsers.tkennedy = 'carter';
  const t = applyAction(s, 'udall', 'seekEndorsement', 'tkennedy', rng(1));
  assert.equal(t.candidates.udall.money, s.candidates.udall.money);
});

test('a failed rally still moves you, matching the travel preview', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  s.candidates.carter.money = 5; // can't afford the IA rally
  runPlan(s, s.candidates.carter, [{ action: 'campaignState', target: 'IA' }], rng(1));
  assert.equal(s.candidates.carter.location, 'IA');
});

test('a rival who accepts the VP slot stops working the floor', () => {
  let done = null;
  for (let seed = 1; seed < 40 && !done; seed++) {
    const s = newGame({ year: 1976, party: 'D', playerId: 'udall', seed: 3 });
    Object.assign(s.candidates.udall, { delegates: 1100, money: 3000 });
    Object.assign(s.candidates.carter, { delegates: 1200 });
    Object.assign(s.candidates.brown, { delegates: 300, active: true });
    const t = floorMove(openFloor(s, 'D'), 'offerVP', 'brown', rng(seed));
    if (t.floor?.vpPromise) done = t;
  }
  assert.ok(done);
  assert.equal(done.candidates.brown.active, false);
});

test('a follow-up in the same week as its trigger still fires', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  s.phase = 'general'; s.nominees = { D: 'carter', R: 'ford' };
  s.date = '1976-10-15';
  fireEventsInPlace(s, '1976-09-26'); // ruff-probe (9/27) and ruff-cleared (10/14) in one step
  assert.ok(s.eventsFired.includes('ruff-cleared'));
});

test('Reagan declared on November 20, 1975', () => {
  assert.equal(getElection(1976).events.find(e => e.id === 'reagan-announces').date, '1975-11-20');
});
