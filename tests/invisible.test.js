import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { applyAction } from '../js/engine/actions.js';
import { aiTurn } from '../js/engine/ai.js';
import { updatePolls } from '../js/engine/polls.js';
import { advanceWeek } from '../js/engine/turn.js';
import { rng } from '../js/engine/rng.js';

const start = () => newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 5 });

test('fundraise raises money scaled by money rating', () => {
  const s = start();
  const rich = applyAction(s, 'jackson', 'fundraise', null, rng(1));
  const poor = applyAction(s, 'harris', 'fundraise', null, rng(1));
  const gain = id => (id === 'jackson' ? rich : poor).candidates[id].money - s.candidates[id].money;
  assert.ok(gain('jackson') > gain('harris'));
});

test('campaignState raises that state poll for that candidate', () => {
  const s = updatePolls(start());
  const before = s.polls.D.states.NH.udall;
  let t = s;
  for (let i = 0; i < 3; i++) t = applyAction(t, 'udall', 'campaignState', 'NH', rng(1));
  t = updatePolls(t);
  assert.ok(t.polls.D.states.NH.udall > before);
});

test('applyAction does not mutate input', () => {
  const s = start();
  applyAction(s, 'carter', 'fundraise', null, rng(1));
  assert.equal(s.candidates.carter.money, start().candidates.carter.money);
});

test('ai spends in earliest calendar states first', () => {
  const s = updatePolls(start());
  const t = aiTurn(s, 'udall', rng(3));
  const targeted = Object.keys(t.candidates.udall.presence).concat(Object.keys(t.candidates.udall.ads));
  assert.ok(targeted.length > 0, 'AI should campaign somewhere');
  for (const code of targeted) assert.ok(['IA', 'MS', 'OK', 'MN', 'NH'].includes(code), code);
});

test('polls sum to ~100 per state', () => {
  const s = updatePolls(start());
  const sum = Object.values(s.polls.D.states.IA).reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(sum - 100) < 0.5);
  assert.equal(s.polls.D.states.IA.brown, undefined, 'inactive candidates not polled');
});

test('advanceWeek increments week and date', () => {
  const s = advanceWeek(start(), [{ action: 'fundraise' }]);
  assert.equal(s.week, 1);
  assert.equal(s.date, '1975-10-13');
});

test('advanceWeek caps player actions at 3', () => {
  const s = start();
  const t = advanceWeek(s, Array(6).fill({ action: 'campaignState', target: 'IA' }));
  const four = advanceWeek(s, Array(3).fill({ action: 'campaignState', target: 'IA' }));
  assert.equal(t.candidates.carter.presence.IA, four.candidates.carter.presence.IA);
});
