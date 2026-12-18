import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { thirdPartyShare } from '../js/engine/general.js';
import { guideScreen } from '../js/ui/guide.js';

const e = getElection(2016);

test('2016 validates, with real totals and money', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 538);
  assert.deepEqual(e.delegatesToWin, { D: 2382, R: 1237 });
  const dPledged = e.calendar.filter(c => c.party === 'D').reduce((a, c) => a + c.delegates, 0);
  assert.equal(dPledged + e.superdelegates.D.count, 4763);
  assert.ok(e.candidates.find(c => c.id === 'trump16').noGeneralGrant && e.candidates.find(c => c.id === 'hclinton16').noGeneralGrant);
});

test('McMullin is strong in Utah and nearly absent elsewhere; Trump skips the Des Moines debate', () => {
  const s = newGame({ year: 2016, party: 'D', playerId: 'hclinton16', seed: 3 });
  s.date = '2016-10-01'; s.phase = 'general'; s.nominees = { D: 'hclinton16', R: 'trump16' };
  assert.ok(thirdPartyShare(s, 'UT') > 15);
  assert.ok(thirdPartyShare(s, 'MS') < thirdPartyShare(s, 'UT') / 3);
  assert.deepEqual(e.debates.find(d => d.title.includes('Des Moines')).absent, ['trump16']);
});

test('both nominees get the same number of real events', () => {
  const n = id => e.events.filter(x => x.target === id).length;
  assert.equal(n('hclinton16'), 5);
  assert.equal(n('trump16'), 5);
  assert.match(guideScreen(true, 'independent', 2016), /Mark Cuban, a real .* who never actually ran/);
});
