import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { runConvention, pickVP } from '../js/engine/convention.js';
import { advanceWeek } from '../js/engine/turn.js';
import { rng } from '../js/engine/rng.js';
import { simulateDebate } from '../js/engine/debatePlay.js';
import { floorMove } from '../js/engine/floor.js';
import { resolveEvent } from '../js/engine/events.js';

const start = (pid = 'carter', party = 'D') => newGame({ year: 1976, party, playerId: pid, seed: 4 });

test('majority wins first ballot', () => {
  const s = start();
  s.candidates.carter.delegates = 1600;
  s.candidates.udall.delegates = 900;
  const { state, nominee } = runConvention(s, 'D', rng(1));
  assert.equal(nominee, 'carter');
  assert.equal(state.convention.D.ballots, 1);
  assert.equal(state.nominees.D, 'carter');
  assert.equal(state.awaitingVp, true, 'player nominee must pick a VP');
});

test('contested convention resolves', () => {
  const s = start();
  Object.assign(s.candidates.carter, { delegates: 1000 });
  Object.assign(s.candidates.udall, { delegates: 900 });
  Object.assign(s.candidates.jackson, { delegates: 700 });
  Object.assign(s.candidates.wallace, { delegates: 400, active: false, exitReason: 'low support' });
  const { state, nominee } = runConvention(s, 'D', rng(1));
  assert.ok(['carter', 'udall', 'jackson'].includes(nominee));
  assert.ok(state.convention.D.ballots > 1 && state.convention.D.ballots <= 10);
});

test('released conservative delegates flow to the closest candidate', () => {
  const s = start('ford', 'R');
  // Carter (-15) is the moderate; Wallace's (40) delegates should mostly go to him over Udall (-60).
  const d = start();
  Object.assign(d.candidates.carter, { delegates: 1000 });
  Object.assign(d.candidates.udall, { delegates: 1100 });
  Object.assign(d.candidates.wallace, { delegates: 700, active: false, exitReason: 'low support' });
  const { nominee } = runConvention(d, 'D', rng(1));
  assert.equal(nominee, 'carter');
  assert.ok(s);
});

test('player losing nomination ends run', () => {
  const s = start();
  s.candidates.carter.delegates = 100;
  s.candidates.udall.delegates = 2000;
  const { state } = runConvention(s, 'D', rng(1));
  assert.equal(state.phase, 'results');
  assert.equal(state.outcome.type, 'lost-nomination');
});

test('pickVP records running mate and clears wait', () => {
  const s = start();
  s.candidates.carter.delegates = 1600;
  const { state } = runConvention(s, 'D', rng(1));
  const t = pickVP(state, 'D', 'mondale');
  assert.equal(t.vp.D.id, 'mondale');
  assert.equal(t.vp.D.home, 'MN');
  assert.equal(t.awaitingVp, false);
});

test('AI nominee picks VP from shortlist', () => {
  const s = start();
  s.candidates.ford.delegates = 1200;
  const { state } = runConvention(s, 'R', rng(1));
  assert.ok(['dole', 'baker', 'connally', 'ruckelshaus', 'schweiker'].includes(state.vp.R.id));
});

test('advanceWeek is blocked while VP choice is pending', () => {
  const s = start();
  s.awaitingVp = true;
  assert.equal(advanceWeek(s, []).week, s.week);
});

test('full season as Ford reaches a convention outcome', () => {
  let s = start('ford', 'R');
  for (let i = 0; i < 90 && s.phase !== 'results' && s.phase !== 'general'; i++) {
    if (s.floor) s = floorMove(s, 'callVote', null, rng(3));
    else if (s.pendingDebate != null) s = simulateDebate(s, rng(7));
    else if (s.pending.length) s = resolveEvent(s, s.pending[0], 0);
    else if (s.awaitingVp) s = pickVP(s, 'R', 'dole');
    else s = advanceWeek(s, [{ action: 'fundraise' }, { action: 'campaignState', target: 'NH' }, { action: 'runAds', target: 'FL' }]);
  }
  assert.ok(['results', 'general'].includes(s.phase), s.phase);
  assert.ok(s.nominees.D && s.nominees.R);
});

test('candidates with no delegates do not drag out the roll call', () => {
  const s = start();
  Object.assign(s.candidates.carter, { delegates: 1200 });
  Object.assign(s.candidates.udall, { delegates: 1100 });
  Object.assign(s.candidates.brown, { delegates: 300, active: true });
  Object.assign(s.candidates.wallace, { delegates: 400, active: false });
  const { state } = runConvention(s, 'D', rng(1));
  assert.ok(state.convention.D.ballots <= 3, `took ${state.convention.D.ballots} ballots`);
});
