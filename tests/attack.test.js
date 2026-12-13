import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { doAction, attackTarget, backlashOf, actionCost, ATTACK, COST, GENERAL_AD } from '../js/engine/actions.js';
import { primaryStrength, updatePolls } from '../js/engine/polls.js';
import { generalMargin } from '../js/engine/general.js';
import { advanceWeek } from '../js/engine/turn.js';
import { GUIDE } from '../js/ui/guide.js';
import { stateSheet } from '../js/ui/board.js';
import { getElection } from '../js/data/index.js';
import { rng } from '../js/engine/rng.js';

const primary = () => {
  const s = updatePolls(newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 5 }));
  s.candidates.carter.money = 5000;
  return s;
};
function fall() {
  const e = getElection(1980);
  const s = newGame({ year: 1980, party: 'D', playerId: 'carter', seed: 3 });
  s.date = '1980-09-15'; s.phase = 'general';
  s.nominees = { D: 'carter', R: 'reagan' }; s.conventionsDone = { D: true, R: true };
  s.vp = { D: e.vpShortlist.D[0], R: e.vpShortlist.R[0] };
  for (const c of Object.values(s.candidates)) c.active = ['carter', 'reagan'].includes(c.id);
  s.candidates.carter.money = 20000;
  return s;
}

test('a primary attack hits the rival polling best in that state, not you', () => {
  const s = primary();
  const poll = s.polls.D.states.NH;
  const rival = attackTarget(s, s.candidates.carter, 'NH');
  assert.notEqual(rival.id, 'carter');
  for (const [id, v] of Object.entries(poll)) if (id !== 'carter') assert.ok(v <= poll[rival.id]);
  const before = primaryStrength(s, rival, 'NH');
  const mine = primaryStrength(s, s.candidates.carter, 'NH');
  assert.ok(doAction(s, s.candidates.carter, 'attackAds', 'NH', rng(1)));
  assert.ok(primaryStrength(s, rival, 'NH') < before);
  assert.equal(primaryStrength(s, s.candidates.carter, 'NH'), mine, 'the first attack costs no momentum');
  assert.equal(s.candidates.carter.money, 5000 - COST.attackAds);
});

test('the hit on a rival is capped and fades each week', () => {
  const s = primary();
  const me = s.candidates.carter;
  const rival = attackTarget(s, me, 'IA');
  for (let i = 0; i < 6; i++) doAction(s, me, 'attackAds', 'IA', rng(1));
  assert.ok(rival.hits.IA > ATTACK.cap);
  const base = primaryStrength({ ...s, candidates: { ...s.candidates, [rival.id]: { ...rival, hits: {} } } }, { ...rival, hits: {} }, 'IA');
  assert.equal(Math.round((base - primaryStrength(s, rival, 'IA')) * 100) / 100, ATTACK.cap);
  const t = advanceWeek(s, []);
  assert.ok(t.candidates[rival.id].hits.IA < rival.hits.IA);
});

test('going negative again costs growing momentum, and it cools off', () => {
  const s = primary();
  const me = s.candidates.carter;
  me.momentum = 5;
  doAction(s, me, 'attackAds', 'IA', rng(1));
  assert.equal(me.momentum, 5);
  const one = backlashOf(s, me);
  assert.ok(one > 0 && one <= ATTACK.backlash);
  doAction(s, me, 'attackAds', 'IA', rng(1));
  assert.ok(Math.abs(me.momentum - (5 - one)) < 1e-9);
  const two = backlashOf(s, me);
  assert.ok(Math.abs(two - 2 * one) < 1e-9, 'the third attack costs twice the second');
  doAction(s, me, 'attackAds', 'IA', rng(1));
  assert.ok(Math.abs(me.momentum - (5 - 3 * one)) < 1e-9);
  const t = advanceWeek(s, []);
  assert.ok(t.candidates.carter.negativity < 3);
  assert.ok(backlashOf(t, t.candidates.carter) < backlashOf(s, me));
});

test('a general-election attack moves the state toward you, priced like TV ads and capped', () => {
  const s = fall();
  const me = s.candidates.carter;
  assert.equal(attackTarget(s, me, 'OH').id, 'reagan');
  assert.equal(actionCost(s, me, 'attackAds', 'OH'), GENERAL_AD.base + GENERAL_AD.perElector * 25);
  const m0 = generalMargin(s, 'OH');
  doAction(s, me, 'attackAds', 'OH', rng(1));
  assert.ok(generalMargin(s, 'OH') > m0);
  for (let i = 0; i < 5; i++) doAction(s, me, 'attackAds', 'OH', rng(1));
  me.momentum = 0; // ignore the backlash to see the cap
  s.candidates.reagan.momentum = 0;
  const capped = generalMargin(s, 'OH');
  s.general.hits.R.OH = 0;
  assert.ok(Math.abs(capped - generalMargin(s, 'OH') - ATTACK.generalCap) < 1e-9);
});

test('the state screen names the target and the backlash', () => {
  const s = fall();
  const html = stateSheet(s, 'OH', 'GA', 3, []);
  assert.match(html, /Run attack ads on Ronald Reagan/);
  assert.match(html, /no backlash/);
  const lash = backlashOf(s, { ...s.candidates.carter, negativity: 1 }).toFixed(1);
  assert.ok(stateSheet(s, 'OH', 'GA', 3, [{ action: 'attackAds', target: 'PA' }]).includes(`backlash: you lose ${lash} momentum`));
});

test('How to Play explains attack ads with the engine numbers', () => {
  const text = JSON.stringify(GUIDE);
  for (const n of ['Run attack ads', `$${COST.attackAds}K`, `${ATTACK.hit} points`, `at most ${ATTACK.cap}`, `up to ${ATTACK.generalCap} points`, `${ATTACK.backlash} for every recent attack`, `about ${(ATTACK.backlash * 2).toFixed(1)}`])
    assert.ok(text.includes(n), n);
});

test('old saves without attack fields still play a week', () => {
  const s = primary();
  delete s.candidates.carter.hits; delete s.candidates.carter.negativity; delete s.general.hits;
  const t = advanceWeek(s, [{ action: 'attackAds', target: 'IA' }]);
  assert.ok(t.week > s.week);
});
