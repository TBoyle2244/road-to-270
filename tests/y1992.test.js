import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { debateField } from '../js/engine/debates.js';
import { activeThirdParty, thirdPartyShare, nationalThirdShare } from '../js/engine/general.js';
import { eventTargets } from '../js/engine/events.js';
import { guideScreen } from '../js/ui/guide.js';

const e = getElection(1992);

function fall(playerId = 'clinton', party = 'D', date = '1992-10-05') {
  const s = newGame({ year: 1992, party, playerId, seed: 3 });
  s.date = date; s.phase = 'general';
  s.nominees = { D: 'clinton', R: 'bush92' }; s.conventionsDone = { D: true, R: true };
  s.vp = { D: e.vpShortlist.D[0], R: e.vpShortlist.R[0] };
  for (const c of Object.values(s.candidates)) c.active = ['clinton', 'bush92', 'perot92'].includes(c.id);
  return s;
}

test('1992 validates, with real 1992 totals and money', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 538);
  assert.equal(e.delegatesToWin.D, 2145);
  assert.equal(e.delegatesToWin.R, 1105);
  assert.equal(e.calendar.filter(c => c.party === 'R').reduce((a, c) => a + c.delegates, 0), 2210);
  const dPledged = e.calendar.filter(c => c.party === 'D').reduce((a, c) => a + c.delegates, 0);
  assert.equal(dPledged + e.superdelegates.D.count, 4288);
  assert.equal(e.rules.general.publicGrant, 55240);
  assert.equal(e.rules.primary.spendingLimit, 27620);
});

test('Perot is in the race, out from July 16 to October 1, and strongest where he really was', () => {
  const s = fall();
  assert.ok(activeThirdParty(s).some(t => t.id === 'perot-ind'));
  assert.ok(thirdPartyShare(s, 'ME') > 25 && thirdPartyShare(s, 'MS') < 10);
  const n = nationalThirdShare(s, 'perot-ind');
  assert.ok(n > 17 && n < 21, `national ${n}`);
  s.date = '1992-08-01';
  assert.ok(!activeThirdParty(s).length, 'out in August');
  s.date = '1992-10-01';
  assert.ok(activeThirdParty(s).length, 'back on October 1');
});

test('Perot debates in the fall, and is never both a rival and you', () => {
  const s = fall();
  const st = e.debates.find(d => d.title.startsWith('Bush–Clinton–Perot debate, St. Louis'));
  assert.deepEqual(debateField(s, st).map(c => c.id).sort(), ['bush92', 'clinton', 'perot-t']);
  const p = fall('perot92', 'I');
  assert.ok(!activeThirdParty(p).length, 'no second Perot');
  assert.ok(!p.candidates['perot-t']);
  assert.ok(!eventTargets(p, e.events.find(x => x.id === 'perot-quits')).length, 'the rival-Perot event skips you');
  assert.deepEqual(eventTargets(p, e.events.find(x => x.id === 'perot-quit')).map(c => c.id), ['perot92']);
});

test('the guide calls Perot a real independent', () => {
  assert.match(guideScreen(true, 'independent', 1992), /really ran as an independent/);
});
