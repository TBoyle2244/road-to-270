import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { surrogatesOf, surrogatePlan, surrogateWeekInPlace, SURROGATE } from '../js/engine/surrogates.js';
import { scoreOf, realEV, addRecord, recordKey } from '../js/engine/score.js';
import { guideScreen } from '../js/ui/guide.js';
import { scoreCard } from '../js/ui/results.js';

const fall = () => {
  const s = newGame({ year: 2024, party: 'R', playerId: 'trump24', seed: 4 });
  s.nominees = { D: 'harris24', R: 'trump24' }; s.phase = 'general';
  s.candidates.harris24.active = true;
  s.vp = { D: { id: 'walz', name: 'Tim Walz', home: 'MN' }, R: { id: 'vance', name: 'JD Vance', home: 'OH' }, I: null };
  return s;
};

test('running mates and endorsers campaign for free; home state counts double', () => {
  const s = fall();
  s.endorsers.musk = 'trump24';
  const list = surrogatesOf(s, s.candidates.trump24);
  assert.deepEqual(list.map(x => x.id), ['vp', 'musk']);
  s.surrogates = { vp: 'OH', musk: 'PA' };
  const before = { OH: s.general.presence.R.OH || 0, PA: s.general.presence.R.PA || 0 };
  surrogateWeekInPlace(s);
  assert.equal(s.general.presence.R.OH - before.OH, SURROGATE.vp * SURROGATE.home);
  assert.equal(s.general.presence.R.PA - before.PA, 3 * SURROGATE.endorser);
  assert.ok(Object.keys(s.general.presence.D).length > 0, 'the rival\'s running mate campaigns too');
});

test('auto sends surrogates to different close states; only your biggest endorsers go', () => {
  const s = fall();
  const plan = surrogatePlan(s, s.candidates.trump24);
  assert.equal(plan.length, 1); assert.ok(plan[0].auto);
  for (const id of ['musk', 'kreynolds', 'sununu']) s.endorsers[id] = 'trump24';
  const p2 = surrogatePlan(s, s.candidates.trump24);
  assert.equal(p2.length, 1 + SURROGATE.endorsers);
  assert.equal(new Set(p2.map(x => x.target)).size, p2.length);
});

test('score compares your electoral votes with history, and records keep the best', () => {
  assert.equal(realEV(2024, 'R'), 312); assert.equal(realEV(2024, 'D'), 226);
  const s = fall();
  s.results = { ev: { D: 200, R: 338 } }; s.outcome = { type: 'won' };
  const sc = scoreOf(s);
  assert.deepEqual({ mine: sc.mine, real: sc.real, diff: sc.diff, won: sc.won }, { mine: 338, real: 312, diff: 26, won: true });
  let r = addRecord({}, s);
  assert.ok(r.newBest);
  s.results = { ev: { D: 300, R: 238 } }; s.outcome = { type: 'lost' };
  r = addRecord(r.records, s);
  assert.equal(r.newBest, false);
  const e = r.records[recordKey(s)];
  assert.deepEqual([e.best, e.plays, e.wins], [338, 2, 1]);
  assert.match(scoreCard(s), /fell <b>74<\/b> short of history/);
});

test('an independent is scored against zero', () => {
  const s = newGame({ year: 2020, party: 'I', playerId: 'kanye', seed: 2 });
  s.results = { ev: { D: 200, R: 150, I: 188 } };
  assert.equal(scoreOf(s).diff, 188);
});

test('guide explains surrogates and the score with the engine numbers', () => {
  const g = guideScreen(true, 'actions', 2024) + guideScreen(true, 'general', 2024);
  assert.ok(g.includes(`${SURROGATE.endorsers} biggest endorsers`));
  assert.ok(g.includes(`count ${SURROGATE.home}× as much`));
  assert.ok(g.includes(`about ${Math.round(SURROGATE.vp / 10 * 100)}% of a rally`));
  assert.match(g, /Your score/);
});
