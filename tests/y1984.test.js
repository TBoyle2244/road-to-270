import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { getElection, YEARS } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { superdelegatesInPlace, SUPER_PULL } from '../js/engine/primaries.js';
import { advanceWeek } from '../js/engine/turn.js';
import { guideScreen } from '../js/ui/guide.js';

const e = getElection(1984);

test('1984 is playable and its data validates', () => {
  assert.ok(YEARS.includes(1984));
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 538);
  assert.equal(e.calendar.filter(c => c.party === 'R').reduce((a, c) => a + c.delegates, 0), 2235);
  assert.equal(e.delegatesToWin.D, 1967);
  assert.equal(e.thresholds.D, 20);
  for (const id of ['mondale', 'reagan', 'hart', 'jackson']) {
    const s = newGame({ year: 1984, party: e.candidates.find(c => c.id === id).party, playerId: id, seed: 2 });
    assert.ok(advanceWeek(s, [{ action: 'fundraise' }]).week === 1, id);
  }
});

test('real 1984 facts: Reagan carried 49 states, Mondale only Minnesota and D.C.', () => {
  const d = Object.entries(e.realWinners).filter(([, w]) => w === 'D').map(([k]) => k).sort();
  assert.deepEqual(d, ['DC', 'MN']);
  assert.equal(e.states.find(s => s.code === 'CA').ev, 47);
  assert.equal(e.states.find(s => s.code === 'NY').ev, 36);
  assert.equal(e.rules.general.publicGrant, 40400);
});

test('superdelegates declare once, on their date, leaning hard to the delegate leader', () => {
  const s = newGame({ year: 1984, party: 'D', playerId: 'hart', seed: 1 });
  s.candidates.jackson.active = true;
  s.candidates.mondale.delegates = 1600; s.candidates.hart.delegates = 1200; s.candidates.jackson.delegates = 400;
  s.date = '1984-06-04';
  superdelegatesInPlace(s);
  assert.equal(s.candidates.mondale.delegates, 1600, 'not before the date');
  s.date = '1984-06-11';
  superdelegatesInPlace(s);
  const got = id => s.candidates[id].delegates - { mondale: 1600, hart: 1200, jackson: 400 }[id];
  assert.equal(got('mondale') + got('hart') + got('jackson'), e.superdelegates.D.count);
  const w = [1600, 1200, 400].map(x => x ** SUPER_PULL), t = w.reduce((a, b) => a + b);
  assert.equal(got('mondale'), Math.round(568 * w[0] / t));
  assert.ok(got('mondale') > got('hart') && got('hart') > got('jackson'));
  const before = s.candidates.mondale.delegates;
  superdelegatesInPlace(s);
  assert.equal(s.candidates.mondale.delegates, before, 'only once');
});

test('the 1984 guide uses 1984 facts', () => {
  const html = guideScreen(true, 'finance', 1984);
  assert.ok(html.includes('Money rules (the real 1984 law)'));
  assert.ok(html.includes('$20.2 million'));
  assert.ok(html.includes('$40.4 million'));
  const all = guideScreen(true, null, 1984);
  assert.ok(all.includes('superdelegates'));
});

test('every 1984 debate trap names a real candidate and topic', () => {
  for (const d of e.debates) for (const t of d.traps || []) {
    assert.ok(e.candidates.some(c => c.id === t.who), t.who);
    assert.ok(d.topics.includes(t.issue), t.issue);
  }
});

test('How to Play explains superdelegates with the engine numbers, only in years that had them', () => {
  const w = [1600, 1200].map(x => x ** SUPER_PULL);
  const pct = Math.round(100 * w[0] / (w[0] + w[1]));
  const html = guideScreen(true, null, 1984);
  assert.ok(html.includes('568 Democratic party leaders') && html.includes('June 6') && html.includes(`about ${pct}%`));
  assert.ok(!guideScreen(true, null, 1980).includes('568 Democratic party leaders'));
});
