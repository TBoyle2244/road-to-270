import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { doAction, NATIONAL_TV } from '../js/engine/actions.js';
import { nationalMargin } from '../js/engine/general.js';
import { endorsementEffects } from '../js/engine/staff.js';
import { getElection } from '../js/data/index.js';
import { rng } from '../js/engine/rng.js';

test('a national TV address adds momentum in the primaries', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  for (const k in s.staff) s.staff[k] = null; // no ad maker, so the base numbers apply
  const c = s.candidates.carter, m = c.momentum, money = c.money;
  assert.ok(doAction(s, c, 'nationalAd', null, rng(1)));
  assert.equal(c.momentum - m, NATIONAL_TV.momentum);
  assert.equal(money - c.money, NATIONAL_TV.primaryCost);
});

test('in the general it moves the whole country, capped', () => {
  const e = getElection(1976);
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  s.phase = 'general'; s.nominees = { D: 'carter', R: 'ford' }; s.vp = { D: e.vpShortlist.D[0], R: e.vpShortlist.R[0] };
  s.candidates.carter.money = 20000;
  for (const k in s.staff) s.staff[k] = null;
  const before = nationalMargin(s);
  doAction(s, s.candidates.carter, 'nationalAd', null, rng(1));
  assert.ok(Math.abs(nationalMargin(s) - before - NATIONAL_TV.general) < 0.01);
  for (let i = 0; i < 6; i++) doAction(s, s.candidates.carter, 'nationalAd', null, rng(1));
  assert.ok(nationalMargin(s) - before <= NATIONAL_TV.cap + 0.01);
});

test('endorsers far from the center carry baggage; moderates do not', () => {
  const s = newGame({ year: 1980, party: 'R', playerId: 'reagan', seed: 1 });
  const e = getElection(1980);
  const helms = e.endorsers.find(x => x.id === 'helms'), ford = e.endorsers.find(x => x.id === 'gford');
  assert.ok(endorsementEffects(s, s.candidates.reagan, helms).baggage > 0);
  assert.equal(endorsementEffects(s, s.candidates.reagan, ford).baggage, 0);
});

test('the national TV cap is the same in both engine files', async () => {
  const { NATIONAL_TV_CAP } = await import('../js/engine/general.js');
  assert.equal(NATIONAL_TV_CAP, NATIONAL_TV.cap);
});
