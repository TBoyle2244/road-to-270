import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { debateField } from '../js/engine/debates.js';
import { activeThirdParty, nationalThirdShare, thirdPartyShare } from '../js/engine/general.js';
import { guideScreen } from '../js/ui/guide.js';

const e = getElection(2000);

test('2000 validates, with real totals and money', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 538);
  assert.deepEqual(e.delegatesToWin, { D: 2170, R: 1034 });
  const dPledged = e.calendar.filter(c => c.party === 'D').reduce((a, c) => a + c.delegates, 0);
  assert.equal(dPledged + e.superdelegates.D.count, 4338);
  assert.equal(e.rules.primary.spendingLimit, 33780);
  assert.equal(e.rules.general.publicGrant, 67560);
  assert.ok(e.candidates.find(c => c.id === 'bush00').noMatching, 'Bush turned down matching money');
});

test('Nader runs from June, strongest in Alaska, and is kept out of the debates', () => {
  const s = newGame({ year: 2000, party: 'R', playerId: 'bush00', seed: 2 });
  s.date = '2000-05-01';
  assert.ok(!activeThirdParty(s).length);
  s.date = '2000-10-01'; s.phase = 'general'; s.nominees = { D: 'gore', R: 'bush00' };
  const n = nationalThirdShare(s, 'nader00');
  assert.ok(n > 2 && n < 4, `national ${n}`);
  assert.ok(thirdPartyShare(s, 'AK') > thirdPartyShare(s, 'MS'));
  assert.deepEqual(debateField(s, e.debates.find(d => d.title === 'Bush–Gore debate, Boston')).map(c => c.id).sort(), ['bush00', 'gore']);
});

test('Trump is a labeled what-if independent with his real 1999-2000 moments', () => {
  const t = e.independent.candidates.find(c => c.id === 'trump00');
  assert.match(t.title, /\(What-if\)/);
  assert.equal(e.events.filter(x => x.target === 'trump00').length, 3);
  assert.match(guideScreen(true, 'independent', 2000), /never actually ran/);
});
