import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { newGame } from '../js/engine/state.js';
import { handoffInPlace } from '../js/engine/handoff.js';
import { realEV } from '../js/engine/score.js';
import { electoral } from '../js/engine/era.js';
import { guideScreen } from '../js/ui/guide.js';

const e = getElection(1952);

test('1952 validates: 48 states, 531 electoral votes, 266 to win', () => {
  assert.deepEqual(validateElection(e), []);
  assert.deepEqual([electoral(1952).total, electoral(1952).toWin], [531, 266]);
  assert.equal(realEV(1952, 'R'), 442);
  assert.equal(e.states.length, 48);
  assert.equal(e.calendar.filter(c => c.party === 'R').reduce((a, c) => a + c.delegates, 0), 1206);
  assert.equal(e.debates.length, 0);
});

test('Truman out, Stevenson drafted: he enters in July whether the computer played Truman or a player quit as Truman', () => {
  const s = newGame({ year: 1952, party: 'R', playerId: 'taft', seed: 2 });
  s.candidates.truman52.active = false; s.candidates.truman52.exitReason = 'withdrew';
  s.date = '1952-07-14';
  assert.ok(handoffInPlace(s));
  assert.ok(s.candidates.stevenson52.active);
  const p = newGame({ year: 1952, party: 'D', playerId: 'truman52', seed: 2 });
  p.candidates.truman52.active = false; p.date = '1952-07-14';
  assert.ok(handoffInPlace(p), 'a player who already left does not block the draft');
});

test('MacArthur really was on a few ballots; the guide says there were no debates', () => {
  assert.match(e.independent.candidates[0].title, /\(ran in 1952\)/);
  assert.match(guideScreen(true, 'debates', 1952), /no debates/);
});
