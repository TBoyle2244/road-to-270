import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { advanceWeek } from '../js/engine/turn.js';
import { slotCost, planSlots } from '../js/engine/actions.js';

const start = () => newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 2 });

test('candidates start in their home state', () => {
  assert.equal(start().candidates.carter.location, 'GA');
});

test('rallying in your own region costs one action; another region costs two', () => {
  const s = start();
  assert.equal(slotCost(s, s.candidates.carter, 'campaignState', 'FL', 'GA'), 1);
  assert.equal(slotCost(s, s.candidates.carter, 'campaignState', 'IA', 'GA'), 2);
  assert.equal(slotCost(s, s.candidates.carter, 'runAds', 'IA', 'GA'), 1);
  assert.equal(slotCost(s, s.candidates.carter, 'campaignState', 'PR', 'GA'), 2);
});

test('planSlots walks the trip: fly once, then rally nearby', () => {
  const s = start();
  const plan = [{ action: 'campaignState', target: 'IA' }, { action: 'campaignState', target: 'MN' }, { action: 'fundraise' }];
  assert.equal(planSlots(s, s.candidates.carter, plan), 4); // fly+rally IA (2), MN nearby (1), fundraise (1)
});

test('a week that overspends its actions drops the extras', () => {
  const s = start();
  const t = advanceWeek(s, Array(3).fill({ action: 'campaignState', target: 'IA' }));
  const twice = advanceWeek(start(), Array(2).fill({ action: 'campaignState', target: 'IA' }));
  assert.equal(t.candidates.carter.location, 'IA');
  assert.equal(t.candidates.carter.presence.IA, twice.candidates.carter.presence.IA);
});
