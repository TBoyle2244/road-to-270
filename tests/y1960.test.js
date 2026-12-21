import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { newGame } from '../js/engine/state.js';
import { electionNight } from '../js/engine/general.js';
import { rng } from '../js/engine/rng.js';
import { realEV } from '../js/engine/score.js';
import { electoral } from '../js/engine/era.js';
import { guideScreen } from '../js/ui/guide.js';
import { usMap } from '../js/ui/board.js';

const e = getElection(1960);

test('1960: 537 electoral votes, 269 to win, no DC, Alaska and Hawaii in', () => {
  assert.deepEqual(validateElection(e), []);
  assert.deepEqual([electoral(1960).total, electoral(1960).toWin], [537, 269]);
  assert.ok(!e.states.some(s => s.code === 'DC'));
  assert.ok(e.states.some(s => s.code === 'AK') && e.states.some(s => s.code === 'HI'));
  assert.equal(realEV(1960, 'T'), 15, 'Byrd got 15 electoral votes; unpledged electors carried Mississippi');
  assert.equal(e.realWinners.MS, 'T');
  assert.equal(e.debates.filter(d => d.phase === 'general').length, 4, 'the first televised debates');
});

test('election night counts 537 and the guide says 269', () => {
  const s = newGame({ year: 1960, party: 'D', playerId: 'kennedy60', seed: 3 });
  s.phase = 'general'; s.nominees = { D: 'kennedy60', R: 'nixon60' };
  const n = electionNight(s, rng(2));
  assert.equal(Object.values(n.ev).reduce((a, b) => a + b, 0), 537);
  assert.equal(n.results.DC, undefined);
  assert.match(guideScreen(true, 'general', 1960), /Win 269 electoral votes/);
  assert.doesNotMatch(usMap(s, 'D'), /data-code="DC"/);
});

test('uncommitted delegates lean the way the year\'s data says', () => {
  const s = newGame({ year: 1960, party: 'D', playerId: 'kennedy60', seed: 3 });
  assert.equal(s.candidates['uncommitted-D'].ideology, -18);
  assert.equal(newGame({ year: 1968, party: 'D', playerId: 'humphrey68', seed: 3 }).candidates['uncommitted-D'].ideology, -30);
});
