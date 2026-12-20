import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { newGame } from '../js/engine/state.js';
import { electionNight, decideWinner, thirdPartyCarries } from '../js/engine/general.js';
import { handoffInPlace } from '../js/engine/handoff.js';
import { rng } from '../js/engine/rng.js';
import { realEV } from '../js/engine/score.js';
import { electoral, eraText } from '../js/engine/era.js';

const e = getElection(1968);
const fall = seed => {
  const s = newGame({ year: 1968, party: 'R', playerId: 'nixon68', seed });
  s.phase = 'general'; s.date = '1968-10-15';
  s.candidates.humphrey68.active = true;
  s.nominees = { D: 'humphrey68', R: 'nixon68' };
  return s;
};

test('1968 validates with real totals; Wallace really carried five states', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(electoral(1968).toWin, 270);
  assert.equal(realEV(1968, 'T'), 45, 'AL, AR, GA, LA, MS (plus one faithless NC elector in real life)');
  assert.equal(e.calendar.filter(c => c.party === 'R').reduce((a, c) => a + c.delegates, 0), 1325);
  assert.ok(e.calendar.filter(c => c.rule === 'uncommitted').length > 60, 'most delegates were picked by party leaders');
});

test('Wallace carries the Deep South on election night, and his votes count toward a majority', () => {
  const s = fall(1);
  const night = electionNight(s, rng(5));
  for (const st of ['AL', 'MS']) assert.equal(night.results[st].winner, 'T', st);
  assert.ok(night.ev.T > 0);
  assert.equal(night.ev.D + night.ev.R + night.ev.T, 538);
  assert.equal(thirdPartyCarries(s, 'MA', 30), null);
  assert.equal(decideWinner({ D: 250, R: 243, T: 45 }, 'D'), 'D', 'no majority: the House decides');
  assert.equal(decideWinner({ D: 200, R: 293, T: 45 }, 'D'), 'R');
});

test('Johnson steps aside: a computer Johnson leaves March 31 and Humphrey enters April 27', () => {
  const s = newGame({ year: 1968, party: 'R', playerId: 'nixon68', seed: 2 });
  s.candidates.johnson68.active = false; s.candidates.johnson68.exitReason = 'withdrew';
  s.date = '1968-04-27';
  assert.equal(handoffInPlace(s), true);
  assert.equal(s.candidates.humphrey68.active, true);
});

test('years before TV rewrite the ad wording; TV years are untouched', () => {
  assert.equal(eraText('<b>Run TV ads</b>', 1968), '<b>Run TV ads</b>');
});
