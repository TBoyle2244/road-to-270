import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { newGame } from '../js/engine/state.js';
import { runConventionInPlace } from '../js/engine/convention.js';
import { electionNight } from '../js/engine/general.js';
import { rng } from '../js/engine/rng.js';
import { realEV } from '../js/engine/score.js';
import { eraText } from '../js/engine/era.js';

const e = getElection(1948);

test('1948 validates: 531 electoral votes; Thurmond really carried four states', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 531);
  assert.equal(realEV(1948, 'T'), 39);
  assert.deepEqual(Object.keys(e.realWinners).filter(k => e.realWinners[k] === 'T').sort(), ['AL', 'LA', 'MS', 'SC']);
  assert.equal(e.calendar.filter(c => c.party === 'R').reduce((a, c) => a + c.delegates, 0), 1092);
});

test('when every delegation is uncommitted, the convention picks a real candidate, never the bloc', () => {
  const s = newGame({ year: 1948, party: 'R', playerId: 'dewey', seed: 4 });
  s.candidates['uncommitted-D'].delegates = 1234;
  s.candidates.russell48.active = true;
  const nominee = runConventionInPlace(s, 'D', rng(1)) || s.nominees.D;
  assert.ok(['truman48', 'russell48'].includes(nominee), nominee);
});

test('Thurmond carries the Deep South; the era is radio', () => {
  const s = newGame({ year: 1948, party: 'D', playerId: 'truman48', seed: 4 });
  s.phase = 'general'; s.date = '1948-10-20'; s.nominees = { D: 'truman48', R: 'dewey' };
  const n = electionNight(s, rng(3));
  assert.equal(n.results.MS.winner, 'T');
  assert.equal(n.results.SC.winner, 'T');
  assert.equal(eraText('<b>Run TV ads</b>', 1948), '<b>Run radio ads</b>');
});
