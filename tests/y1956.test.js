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

const e = getElection(1956);

test('1956: 48 states, 531 electoral votes, 266 to win', () => {
  assert.deepEqual(validateElection(e), []);
  assert.deepEqual([electoral(1956).total, electoral(1956).toWin], [531, 266]);
  assert.equal(e.states.length, 48);
  for (const c of ['AK', 'HI', 'DC']) assert.ok(!e.states.some(s => s.code === c), `${c} did not vote in 1956`);
  assert.equal(realEV(1956, 'R'), 457);
  assert.equal(realEV(1956, 'D'), 73, 'one Alabama elector voted for Walter B. Jones');
  assert.equal(Object.values(e.realWinners).filter(w => w === 'D').length, 7, 'Stevenson carried seven states');
  assert.equal(e.calendar.filter(c => c.party === 'D').reduce((a, c) => a + c.delegates, 0), 1372);
  assert.equal(e.calendar.filter(c => c.party === 'R').reduce((a, c) => a + c.delegates, 0), 1323);
  assert.equal(e.calendar.filter(c => c.party === 'D' && c.type === 'primary').length, 17);
});

test('only one debate: Stevenson–Kefauver in Miami, the first on TV', () => {
  assert.equal(e.debates.length, 1);
  assert.equal(e.debates[0].phase, 'primary');
  assert.deepEqual(e.debates[0].participants, ['stevenson56', 'kefauver56']);
  assert.match(guideScreen(true, 'debates', 1956), /no fall debates/);
});

test('election night counts 531 with no Alaska, Hawaii or DC on the map', () => {
  const s = newGame({ year: 1956, party: 'D', playerId: 'stevenson56', seed: 3 });
  s.phase = 'general'; s.nominees = { D: 'stevenson56', R: 'eisenhower56' };
  const n = electionNight(s, rng(2));
  assert.equal(Object.values(n.ev).reduce((a, b) => a + b, 0), 531);
  for (const c of ['AK', 'HI', 'DC']) assert.equal(n.results[c], undefined);
  assert.match(guideScreen(true, 'general', 1956), /Win 266 electoral votes/);
  const map = usMap(s, 'D');
  assert.doesNotMatch(map, /data-code="(AK|HI|DC)"/);
  assert.match(map, /data-code="TX"/);
});

test('Eisenhower keeps Nixon; the guide says Ted Lanigan is invented', () => {
  assert.equal(e.vpShortlist.R.find(v => v.keepWith === 'eisenhower56').name, 'Richard Nixon');
  assert.match(guideScreen(true, 'independent', 1956), /Ted Lanigan/);
});

test('long last names shrink on the start screen buttons too', async () => {
  const { pinFit } = await import('../js/ui/common.js');
  assert.equal(pinFit('EISENHOWER'), 'xlong xxlong');
  assert.equal(pinFit('KNOWLAND'), 'xlong');
  assert.equal(pinFit('KENNEDY'), 'long');
  assert.equal(pinFit('NIXON'), '');
});
