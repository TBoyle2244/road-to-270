import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { advanceWeek } from '../js/engine/turn.js';
import { simulateDebate, startDebate, answerDebate, debateOptions, DEBATE_ROUNDS } from '../js/engine/debatePlay.js';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { rng } from '../js/engine/rng.js';

const e = getElection(1976);

function general(pid = 'carter', party = 'D') {
  const s = newGame({ year: 1976, party, playerId: pid, seed: 5 });
  s.phase = 'general'; s.nominees = { D: 'carter', R: 'ford' }; s.conventionsDone = { D: true, R: true };
  s.vp = { D: e.vpShortlist.D[0], R: e.vpShortlist.R[0] };
  for (const c of Object.values(s.candidates)) c.active = ['carter', 'ford'].includes(c.id);
  return s;
}
const firstGeneral = e.debates.findIndex(d => d.phase === 'general');
const secondGeneral = e.debates.findIndex((d, i) => d.phase === 'general' && i > firstGeneral);

test('data with debate questions validates', () => assert.deepEqual(validateElection(e), []));

test('a debate the player is in waits for a choice', () => {
  let s = general();
  s.date = '1976-09-20';
  s = advanceWeek(s, []);
  assert.equal(s.pendingDebate, firstGeneral);
  assert.equal(advanceWeek(s, []).week, s.week, 'week is blocked until the debate is settled');
});

test('debates without the player still run on their own', () => {
  let s = newGame({ year: 1976, party: 'R', playerId: 'ford', seed: 5 });
  s.date = '1976-02-09';
  s.pending = [];
  s = advanceWeek(s, []);
  assert.equal(s.pendingDebate ?? null, null);
  assert.ok(s.debatesDone.includes(0));
});

test('simulating settles it like before', () => {
  const s = general(); s.pendingDebate = firstGeneral;
  const t = simulateDebate(s, rng(1));
  assert.equal(t.pendingDebate, null);
  assert.ok(t.lastDebate.winner);
  assert.notEqual(t.general.shift, s.general.shift);
});

test('playing goes question by question and ends with a result', () => {
  let s = general(); s.pendingDebate = firstGeneral;
  s = startDebate(s, rng(1));
  assert.equal(s.liveDebate.round, 0);
  assert.equal(s.liveDebate.questions.length, DEBATE_ROUNDS);
  let comebacks = 0;
  for (let i = 0; !s.liveDebate.result && i < DEBATE_ROUNDS * 2; i++) {
    const opts = debateOptions(s);
    assert.ok(opts.length >= 3);
    if (s.liveDebate.stage === 'comeback') { comebacks++; assert.ok(s.liveDebate.exchange.text, 'rival fires back'); }
    s = answerDebate(s, 0, rng(i + 2));
    assert.ok(s.liveDebate.last.feedback);
  }
  assert.equal(comebacks, DEBATE_ROUNDS, 'every question is a back-and-forth');
  assert.equal(s.pendingDebate, null);
  assert.ok(s.liveDebate.result.winner);
  assert.equal(s.candidates.carter.prep, 0);
});

test('good answers beat bad answers', () => {
  const play = (pick, seed) => {
    let s = general(); s.pendingDebate = firstGeneral;
    s = startDebate(s, rng(seed));
    for (let i = 0; !s.liveDebate.result && i < DEBATE_ROUNDS * 2; i++) {
      const opts = debateOptions(s);
      s = answerDebate(s, pick(opts), rng(seed * 10 + i));
    }
    return s.liveDebate.result.winner === 'carter';
  };
  const best = opts => opts.reduce((bi, o, i, a) => (o.expected > a[bi].expected ? i : bi), 0);
  const worst = opts => opts.reduce((bi, o, i, a) => (o.expected < a[bi].expected ? i : bi), 0);
  let good = 0, bad = 0;
  for (let seed = 1; seed <= 30; seed++) { if (play(best, seed)) good++; if (play(worst, seed)) bad++; }
  assert.ok(good > bad + 6, `good ${good} vs bad ${bad}`);
});

test('Ford gets the real Eastern Europe trap in the second debate', () => {
  let s = general('ford', 'R'); s.pendingDebate = secondGeneral;
  s = startDebate(s, rng(1));
  const all = [];
  for (let i = 0; !s.liveDebate.result && i < DEBATE_ROUNDS * 2; i++) { all.push(...debateOptions(s).map(o => o.kind)); s = answerDebate(s, 0, rng(i)); }
  assert.ok(all.includes('trap'));
  let c = general(); c.pendingDebate = secondGeneral;
  c = startDebate(c, rng(1));
  assert.ok(!debateOptions(c).some(o => o.kind === 'trap'));
});

test('some questions go to the rival first, and they can take a shot at you', async () => {
  const { rivalOpening } = await import('../js/engine/debatePlay.js');
  let s = general(); s.pendingDebate = firstGeneral;
  s = startDebate(s, rng(4));
  assert.equal(rivalOpening(s), null, 'you answer the first question first');
  s = answerDebate(s, 0, rng(1)); s = answerDebate(s, 1, rng(2));
  const o = rivalOpening(s);
  assert.ok(o && o.name === 'Gerald Ford' && o.text.includes('Ford'));
});
