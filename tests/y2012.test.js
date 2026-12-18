import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { guideScreen } from '../js/ui/guide.js';

const e = getElection(2012);

test('2012 validates, on the 2010-census map, with real totals and money', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 538);
  assert.equal(e.states.find(s => s.code === 'TX').ev, 38);
  assert.equal(e.states.find(s => s.code === 'NY').ev, 29);
  assert.equal(e.delegatesToWin.R, 1144);
  assert.equal(e.rules.primary.spendingLimit, 45600);
  assert.equal(e.rules.general.publicGrant, 91240);
});

test('neither nominee takes the grant, and the guide says so', () => {
  const s = newGame({ year: 2012, party: 'R', playerId: 'romney12', seed: 2 });
  assert.ok(s.candidates.romney12.noGeneralGrant && s.candidates.obama12.noGeneralGrant);
  assert.match(guideScreen(true, 'finance', 2012), /neither nominee took the public grant/);
});

test('Roseanne Barr really ran, and the guide and results say so', () => {
  const r = e.independent.candidates.find(c => c.id === 'roseanne');
  assert.match(r.title, /\(ran in 2012\)/);
  assert.match(r.realNote, /really ran/);
  assert.match(guideScreen(true, 'independent', 2012), /Roseanne Barr, a .* who really ran that year/);
});
