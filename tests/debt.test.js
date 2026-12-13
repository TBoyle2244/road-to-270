import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { applyAction, canAfford, weeklyCost } from '../js/engine/actions.js';
import { rng } from '../js/engine/rng.js';

const g = (difficulty = 'normal') => newGame({ year: 1976, party: 'D', playerId: 'udall', seed: 1, difficulty });

test('you can spend into debt down to your limit', () => {
  const s = g(); s.candidates.udall.money = 10;
  const t = applyAction(s, 'udall', 'runAds', 'IA', rng(1));
  assert.equal(t.candidates.udall.money, -140);
  assert.ok(t.candidates.udall.ads.IA > 0);
});

test('but not past it', () => {
  const s = g(); s.candidates.udall.money = -100;
  assert.equal(canAfford(s, s.candidates.udall, 150), false);
  const t = applyAction(s, 'udall', 'runAds', 'IA', rng(1));
  assert.equal(t.candidates.udall.money, -100);
  assert.equal(canAfford(g('easy'), Object.assign(g('easy').candidates.udall, { money: -100 }), 150), true);
});

test('rivals still pay cash', () => {
  const s = g(); s.candidates.carter.money = 10;
  assert.equal(applyAction(s, 'carter', 'runAds', 'IA', rng(1)).candidates.carter.money, 10);
});

test('weekly cost matches upkeep', () => {
  const s = g();
  const c = s.candidates.udall;
  assert.equal(weeklyCost(s, c), Math.round(c.org * 0.8));
});
