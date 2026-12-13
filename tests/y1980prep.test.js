import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { activeThirdParty } from '../js/engine/general.js';
import { canAfford, optedOut } from '../js/engine/finance.js';
import { fundraiseGain } from '../js/engine/actions.js';
import { getElection } from '../js/data/index.js';

test('an independent who left a party joins only after the switch, and not if nominated', () => {
  const e = getElection(1976);
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  const saved = e.thirdParty;
  try {
    e.thirdParty = [{ id: 'x', name: 'X', from: 'reagan', startDate: '1976-04-24', home: 'CA', ideology: 0, share: 5, draws: { D: 0.5, R: 0.5 } }];
    s.candidates.reagan.active = false;
    s.date = '1976-04-01'; assert.equal(activeThirdParty(s).length, 0);
    s.date = '1976-05-01'; assert.equal(activeThirdParty(s).length, 1);
    s.nominees = { D: 'carter', R: 'reagan' }; assert.equal(activeThirdParty(s).length, 0);
  } finally { e.thirdParty = saved; }
});

test('turning down matching money: no match and no primary spending limit', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  s.date = '1976-02-01';
  const c = s.candidates.udall;
  const withMatch = fundraiseGain(s, c);
  c.noMatching = true;
  assert.ok(optedOut(s, c));
  assert.ok(fundraiseGain(s, c) < withMatch);
  c.primarySpent = 999999; c.money = 1e6;
  assert.ok(canAfford(s, c, 100));
});
