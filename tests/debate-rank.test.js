import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { runDebateInPlace, DEBATE_MOMENTUM } from '../js/engine/debates.js';
import { getElection } from '../js/data/index.js';
import { rng } from '../js/engine/rng.js';

test('a primary debate records the finishing order and each campaign\'s change', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 3 });
  const d = getElection(1976).debates.find(x => x.phase === 'primary' && x.party === 'D') || { phase: 'primary', party: 'D', date: '1976-03-01', title: 'Test' };
  const before = Object.fromEntries(Object.values(s.candidates).map(c => [c.id, c.momentum]));
  runDebateInPlace(s, d, rng(1));
  const r = s.lastDebate.ranking;
  assert.ok(r.length >= 2);
  assert.deepEqual(r.map(x => x.rank), r.map((_, i) => i + 1));
  assert.equal(r[0].momentum, DEBATE_MOMENTUM.first);
  assert.equal(r.at(-1).momentum, DEBATE_MOMENTUM.last);
  for (const x of r) {
    assert.equal(s.candidates[x.id].momentum - before[x.id], x.momentum);
    assert.ok(Number.isFinite(x.pollBefore) && Number.isFinite(x.pollAfter));
  }
  assert.ok(r[0].pollAfter >= r[0].pollBefore);
});
