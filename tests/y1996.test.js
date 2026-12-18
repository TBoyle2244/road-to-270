import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { debateField } from '../js/engine/debates.js';
import { activeThirdParty, nationalThirdShare } from '../js/engine/general.js';
import { guideScreen } from '../js/ui/guide.js';

const e = getElection(1996);

test('1996 validates, with real totals and money', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 538);
  assert.equal(e.delegatesToWin.R, 988);
  assert.equal(e.calendar.filter(c => c.party === 'R').reduce((a, c) => a + c.delegates, 0), 1975);
  assert.equal(e.rules.primary.spendingLimit, 30910);
  assert.equal(e.rules.general.publicGrant, 61820);
  assert.equal(e.candidates.filter(c => c.party === 'D').length, 1, 'Clinton runs unopposed');
});

test('Perot runs from his Reform nomination, about 8%, and is kept out of the debates', () => {
  const s = newGame({ year: 1996, party: 'D', playerId: 'clinton96', seed: 2 });
  s.date = '1996-08-01';
  assert.ok(!activeThirdParty(s).length, 'not yet nominated');
  s.date = '1996-10-01'; s.phase = 'general'; s.nominees = { D: 'clinton96', R: 'dole96' };
  const n = nationalThirdShare(s, 'perot96');
  assert.ok(n > 7 && n < 10, `national ${n}`);
  assert.deepEqual(debateField(s, e.debates.find(d => d.title.startsWith('Clinton–Dole debate'))).map(c => c.id).sort(), ['clinton96', 'dole96']);
});

test('Colin Powell is a labeled what-if independent', () => {
  const p = e.independent.candidates.find(c => c.id === 'powell96');
  assert.match(p.title, /\(What-if\)/);
  assert.match(guideScreen(true, 'independent', 1996), /Colin Powell, a real .* who never actually ran/);
});
