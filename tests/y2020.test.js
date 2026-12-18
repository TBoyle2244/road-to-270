import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { guideScreen } from '../js/ui/guide.js';

const e = getElection(2020);

test('2020 validates, with real totals and the first-ballot rule', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 538);
  assert.equal(e.delegatesToWin.D, 1991);
  assert.ok(!e.superdelegates, 'superdelegates cannot vote on the first ballot');
  assert.equal(e.calendar.find(c => c.party === 'D' && c.state === 'NY').date, '2020-06-23', 'New York moved for the pandemic');
  assert.equal(e.rules.general.publicGrant, 103700);
});

test('both nominees get the same number of real events, and Kanye West really ran', () => {
  const n = id => e.events.filter(x => x.target === id).length;
  assert.equal(n('biden20'), 5);
  assert.equal(n('trump20'), 5);
  assert.match(e.independent.candidates[0].title, /\(ran in 2020\)/);
  assert.match(guideScreen(true, 'independent', 2020), /Kanye West, a .* who really ran that year/);
});
