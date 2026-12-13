import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { applyAction, canAfford, fundraiseGain } from '../js/engine/actions.js';
import { advanceWeek, phaseCheck } from '../js/engine/turn.js';
import { finance } from '../js/engine/finance.js';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { rng } from '../js/engine/rng.js';

const e = getElection(1976);
const g = date => { const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 }); if (date) s.date = date; return s; };

test('1976 rules are in the data and valid', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.rules.general.publicGrant, 21800);
  assert.equal(e.rules.primary.spendingLimit, 10900);
});

test('federal matching boosts primary fundraising, but not before 1976 or during the freeze', () => {
  const raise = d => fundraiseGain(g(d), g(d).candidates.carter);
  assert.ok(raise('1976-02-10') > raise('1975-11-03'), 'matching starts in 1976');
  assert.ok(raise('1976-02-10') > raise('1976-04-12'), 'frozen March 22 to May 21');
  assert.equal(raise('1976-04-12'), raise('1975-11-03'));
  assert.ok(raise('1976-06-01') > raise('1976-04-12'), 'restored');
});

test('primary spending limit stops spending at the cap', () => {
  const s = g('1976-02-10');
  const limit = finance(s).primaryLimit;
  s.candidates.carter.money = 99999; s.candidates.carter.primarySpent = limit - 100;
  assert.equal(canAfford(s, s.candidates.carter, 150), false, 'an ad would break the limit');
  assert.equal(canAfford(s, s.candidates.carter, 15), true);
  const t = applyAction(s, 'carter', 'campaignState', 'GA', rng(1));
  assert.equal(t.candidates.carter.primarySpent, limit - 85);
});

test('general election: public grant replaces primary money, no fundraising, no debt', () => {
  const s = g('1976-08-23');
  s.nominees = { D: 'carter', R: 'ford' }; s.conventionsDone = { D: true, R: true };
  s.vp = { D: e.vpShortlist.D[0], R: e.vpShortlist.R[0] };
  s.candidates.carter.money = 4000; s.candidates.ford.money = -50;
  phaseCheck(s);
  const grant = finance(s).generalGrant;
  assert.equal(s.candidates.carter.money, grant);
  assert.equal(s.candidates.ford.money, grant);
  const t = applyAction(s, 'carter', 'fundraise', null, rng(1));
  assert.equal(t.candidates.carter.money, grant, 'no private fundraising');
  s.candidates.carter.money = 100;
  assert.equal(canAfford(s, s.candidates.carter, 150), false, 'cannot spend past the grant');
});

test('the freeze is announced as a real event', () => {
  assert.ok(e.events.some(x => x.id === 'fec-freeze' && x.date === '1976-03-22'));
});
