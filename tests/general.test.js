import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { generalMargin, nationalMargin, electionNight, decideWinner } from '../js/engine/general.js';
import { resolveEvent } from '../js/engine/events.js';
import { advanceWeek } from '../js/engine/turn.js';
import { applyAction } from '../js/engine/actions.js';
import { rng } from '../js/engine/rng.js';

function generalState(playerId = 'carter', party = 'D') {
  const s = newGame({ year: 1976, party, playerId, seed: 3 });
  s.phase = 'general';
  s.nominees = { D: 'carter', R: 'ford' };
  s.conventionsDone = { D: true, R: true };
  s.vp = { D: { id: 'glenn', name: 'John Glenn', home: 'OH', ideology: -20 }, R: { id: 'baker', name: 'Howard Baker', home: 'TN', ideology: 30 } };
  for (const c of Object.values(s.candidates)) c.active = c.id === 'carter' || c.id === 'ford';
  return s;
}

test('event fires on its date not before', () => {
  let s = newGame({ year: 1976, party: 'R', playerId: 'ford', seed: 1 });
  s = advanceWeek(s, [{ action: 'fundraise' }]);
  assert.equal(s.date, '1975-10-13');
  assert.ok(!s.pending.includes('pardon'));
  s = advanceWeek(s, [{ action: 'fundraise' }]);
  assert.ok(s.pending.includes('pardon'));
});

test('advanceWeek blocked while an event is pending', () => {
  let s = newGame({ year: 1976, party: 'R', playerId: 'ford', seed: 1 });
  s = advanceWeek(advanceWeek(s, []), []);
  assert.equal(advanceWeek(s, []).week, s.week);
});

test('event choice applies its effects', () => {
  let s = newGame({ year: 1976, party: 'R', playerId: 'ford', seed: 1 });
  s = advanceWeek(advanceWeek(s, []), []);
  const before = s.candidates.ford.momentum;
  const t = resolveEvent(s, 'pardon', 1);
  assert.equal(t.candidates.ford.momentum, before - 4);
  assert.equal(t.candidates.ford.org, s.candidates.ford.org + 2);
  assert.equal(t.pending.length, 0);
});

test('events aimed at AI candidates resolve automatically', () => {
  let s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  s = advanceWeek(advanceWeek(s, []), []);
  assert.ok(s.eventsFired.includes('pardon'));
  assert.ok(!s.pending.includes('pardon'));
});

test('event for a candidate not in the race is skipped', () => {
  const s = generalState();
  s.nominees.D = 'udall';
  s.date = '1976-09-14';
  const t = advanceWeek(s, []);
  assert.ok(!t.pending.includes('playboy'));
});

test('EV totals sum to 538', () => {
  const night = electionNight(generalState(), rng(1));
  assert.equal(night.ev.D + night.ev.R, 538);
  assert.equal(Object.keys(night.results).length, 51);
});

test('tie goes to House', () => {
  assert.equal(decideWinner({ D: 269, R: 269 }, 'D'), 'D');
  assert.equal(decideWinner({ D: 269, R: 269 }, 'R'), 'R');
  assert.equal(decideWinner({ D: 300, R: 238 }, 'R'), 'D');
});

test('campaigning in a state moves its margin more than national', () => {
  const s = generalState();
  let t = s;
  for (let i = 0; i < 3; i++) t = applyAction(t, 'carter', 'campaignState', 'OH', rng(1));
  const dState = generalMargin(t, 'OH') - generalMargin(s, 'OH');
  const dNat = nationalMargin(t) - nationalMargin(s);
  assert.ok(dState > 0);
  assert.ok(dState > dNat * 5);
});

test('VP home state shifts toward the ticket', () => {
  const s = generalState();
  const t = JSON.parse(JSON.stringify(s));
  t.vp.D = { id: 'mondale', name: 'Walter Mondale', home: 'MN', ideology: -50 };
  assert.ok(generalMargin(t, 'MN') > generalMargin(s, 'MN'));
  assert.ok(generalMargin(t, 'OH') < generalMargin(s, 'OH'));
});

test('election day ends the game with a result', () => {
  let s = generalState();
  s.date = '1976-10-25';
  for (let i = 0; i < 3 && s.phase !== 'results'; i++) {
    while (s.pending.length) s = resolveEvent(s, s.pending[0], 0);
    s = advanceWeek(s, [{ action: 'runAds', target: 'OH' }]);
  }
  assert.equal(s.phase, 'results');
  assert.ok(['won', 'lost'].includes(s.outcome.type));
  assert.equal(s.results.ev.D + s.results.ev.R, 538);
});
