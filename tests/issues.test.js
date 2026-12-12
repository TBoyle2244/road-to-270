import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { applyAction } from '../js/engine/actions.js';
import { issueFit } from '../js/engine/issues.js';
import { primaryStrength } from '../js/engine/polls.js';
import { generalMargin } from '../js/engine/general.js';
import { validateElection } from '../js/data/schema.js';
import { getElection } from '../js/data/index.js';
import { advanceWeek } from '../js/engine/turn.js';
import { rng } from '../js/engine/rng.js';

const start = (pid = 'carter', party = 'D') => newGame({ year: 1976, party, playerId: pid, seed: 2 });

test('data with issues still validates', () => {
  assert.deepEqual(validateElection(getElection(1976)), []);
});

test('every candidate has a stance on every issue', () => {
  const s = newGame({ year: 1976, party: 'D', seed: 1,
    custom: { name: 'X', home: 'TX', ideology: 60, ratings: { money: 50, charisma: 50, organization: 50, debate: 50 } } });
  for (const c of Object.values(s.candidates)) {
    for (const i of getElection(1976).issues) assert.ok(i.options.some(o => o.id === c.stances[i.id]), `${c.id} ${i.id}`);
  }
  assert.equal(s.candidates.player.stances.busing, 'oppose', 'conservative custom defaults to nearest stance');
  assert.equal(s.candidates.carter.stances.trust, 'outsider');
});

test('a speech on a popular stance raises strength where it plays', () => {
  const s = start();
  const before = primaryStrength(s, s.candidates.wallace, 'AL');
  const t = applyAction(s, 'wallace', 'giveSpeech', 'busing', rng(1));
  assert.ok(t.candidates.wallace.emphasis.busing > 0);
  assert.ok(primaryStrength(t, t.candidates.wallace, 'AL') > before);
});

test('busing support hurts in the South in a general election', () => {
  const s = start();
  s.phase = 'general'; s.nominees = { D: 'carter', R: 'ford' };
  const t = JSON.parse(JSON.stringify(s));
  t.candidates.carter.stances.busing = 'support';
  assert.ok(generalMargin(t, 'GA') < generalMargin(s, 'GA'));
  assert.ok(issueFit(t, t.candidates.carter, 'South', 'general') < issueFit(s, s.candidates.carter, 'South', 'general'));
});

test('changing a stance is free before Iowa but a flip-flop after', () => {
  const s = start();
  const t = applyAction(s, 'carter', 'changeStance', 'busing:support', rng(1));
  assert.equal(t.candidates.carter.stances.busing, 'support');
  assert.equal(t.candidates.carter.momentum, s.candidates.carter.momentum);
  const late = start(); late.contestsDone = [0];
  const u = applyAction(late, 'carter', 'changeStance', 'busing:support', rng(1));
  assert.equal(u.candidates.carter.momentum, late.candidates.carter.momentum - 3);
  assert.ok(u.log.some(l => /flip-flop/i.test(l.text)));
});

test('bad stance target is ignored', () => {
  const s = start();
  const t = applyAction(s, 'carter', 'changeStance', 'busing:nonsense', rng(1));
  assert.equal(t.candidates.carter.stances.busing, 'oppose');
});

test('speech emphasis wears off after three weeks', () => {
  let s = start();
  s = advanceWeek(s, [{ action: 'giveSpeech', target: 'economy' }]);
  assert.ok(s.candidates.carter.emphasis.economy > 0);
  for (let i = 0; i < 3; i++) { s.pending = []; s = advanceWeek(s, []); }
  assert.ok(!s.candidates.carter.emphasis.economy);
});
