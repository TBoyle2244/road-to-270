import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { finance, privateGeneralFor, canAfford } from '../js/engine/finance.js';
import { fundraiseGain } from '../js/engine/actions.js';
import { applyEffects, effectParts } from '../js/engine/events.js';
import { guideScreen } from '../js/ui/guide.js';

const e = getElection(2008);

function fall(playerId, party) {
  const s = newGame({ year: 2008, party, playerId, seed: 4 });
  s.date = '2008-09-10'; s.phase = 'general';
  s.nominees = { D: 'obama', R: 'mccain08' };
  return s;
}

test('2008 validates, with real totals and money', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 538);
  assert.deepEqual(e.delegatesToWin, { D: 2117, R: 1191 });
  const dPledged = e.calendar.filter(c => c.party === 'D').reduce((a, c) => a + c.delegates, 0);
  assert.equal(dPledged + e.superdelegates.D.count, 4233);
  assert.equal(e.calendar.find(c => c.party === 'D' && c.state === 'FL').delegates, 93, 'Florida at half strength');
  assert.equal(e.rules.general.publicGrant, 84100);
});

test('money opt-outs from the data reach the candidates', () => {
  const s = newGame({ year: 2008, party: 'D', playerId: 'obama', seed: 1 });
  assert.ok(s.candidates.obama.noMatching && s.candidates.obama.noGeneralGrant);
  assert.ok(s.candidates.mccain08.noMatching && !s.candidates.mccain08.noGeneralGrant);
});

test('a nominee who turns down the grant can raise money in the fall; one on the grant cannot', () => {
  const s = fall('obama', 'D');
  const o = s.candidates.obama, m = s.candidates.mccain08;
  assert.ok(finance(s).generalGrant > 0);
  assert.ok(privateGeneralFor(s, o) && fundraiseGain(s, o) > 0);
  assert.ok(!privateGeneralFor(s, m) && fundraiseGain(s, m) === 0);
  applyEffects(s, o, { noGeneralGrant: false });
  assert.equal(fundraiseGain(s, o), 0, 'taking the grant ends fall fundraising');
  assert.equal(effectParts({ noGeneralGrant: true }).hurts[0], 'no public grant for the general election');
  m.money = 0; assert.ok(!canAfford(s, m, 10), 'no debt on the grant');
});

test('Colbert is a labeled what-if with his real October 2007 moments, and the guide explains turning down the grant', () => {
  assert.match(e.independent.candidates[0].title, /\(What-if\)/);
  assert.equal(e.events.filter(x => x.target === 'colbert08').length, 2);
  assert.match(guideScreen(true, 'finance', 2008), /Turning down the grant/);
});
