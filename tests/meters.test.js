import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { applyAction } from '../js/engine/actions.js';
import { advanceWeek } from '../js/engine/turn.js';
import { updatePolls } from '../js/engine/polls.js';
import { LIMITS } from '../js/engine/limits.js';
import { renderGame } from '../js/ui/campaign.js';
import { rng } from '../js/engine/rng.js';

const s = () => updatePolls(newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 }));

test('organization tops out at 100', () => {
  const g = s(); g.candidates.carter.org = 99; g.candidates.carter.money = 5000;
  assert.equal(applyAction(g, 'carter', 'hireStaff', null, rng(1)).candidates.carter.org, LIMITS.org);
  assert.equal(LIMITS.org, 100);
});

test('momentum stays within plus or minus 20', () => {
  let g = s(); g.candidates.carter.momentum = 60; g.candidates.udall.momentum = -60;
  g = advanceWeek(g, []);
  assert.ok(g.candidates.carter.momentum <= LIMITS.momentum);
  assert.ok(g.candidates.udall.momentum >= -LIMITS.momentum);
});

test('Team tab shows every stat as "X of Y"', () => {
  const html = renderGame({ game: s(), tab: 'team', queue: [] });
  for (const label of ['Organization', 'Momentum', 'Debate prep', 'Charisma', 'Fundraising', 'Debating', 'Staff jobs', 'Actions this week', 'Delegates', 'Endorsements'])
    assert.match(html, new RegExp(`${label}[\\s\\S]{0,400}? of `), label);
  assert.match(html, /of 100/);
  assert.match(html, new RegExp(`of ${LIMITS.prep}`));
});
