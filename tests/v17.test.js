import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { checkDropouts } from '../js/engine/primaries.js';
import { startDebate, debateOptions, advice } from '../js/engine/debatePlay.js';
import { getElection } from '../js/data/index.js';
import { rng } from '../js/engine/rng.js';

const e = getElection(1976);

test('endorsers return to the board when their candidate drops out', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'udall', seed: 1 });
  s.endorsers.tkennedy = 'harris';
  s.candidates.harris.money = -500;
  const t = checkDropouts(s);
  assert.equal(t.candidates.harris.active, false);
  assert.equal(t.endorsers.tkennedy, null);
});

function debate(prep, team) {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 5 });
  s.phase = 'general'; s.nominees = { D: 'carter', R: 'ford' };
  for (const c of Object.values(s.candidates)) c.active = ['carter', 'ford'].includes(c.id);
  s.candidates.carter.prep = prep;
  for (const id in s.staff) if (s.staff[id] === 'carter') s.staff[id] = null;
  if (team) { s.staff.pcaddell = 'carter'; s.staff.jpowell = 'carter'; s.staff.hjordan = 'carter'; }
  s.pendingDebate = e.debates.findIndex(d => d.phase === 'general');
  return s;
}

test('advice quality rises with prep and team', () => {
  assert.ok(advice(debate(45, true)).chance > 0.9);
  assert.ok(advice(debate(0, false)).chance < 0.25);
  assert.ok(advice(debate(30, false)).chance > advice(debate(0, false)).chance);
});

test('every question carries exactly one piece of team advice', () => {
  const s = startDebate(debate(20, false), rng(1));
  const opts = debateOptions(s);
  assert.equal(opts.filter(o => o.advised).length, 1);
});

const advisedIsBest = s => {
  const opts = debateOptions(s);
  const best = Math.max(...opts.map(o => o.expected));
  return opts.find(o => o.advised).expected === best;
};

test('well prepared, strong team: advice points to the best answer', () => {
  let right = 0;
  for (let seed = 1; seed <= 40; seed++) if (advisedIsBest(startDebate(debate(45, true), rng(seed)))) right++;
  assert.ok(right >= 36, `${right}/40`);
});

test('unprepared, no team: advice usually points to a bad answer', () => {
  let right = 0;
  for (let seed = 1; seed <= 40; seed++) if (advisedIsBest(startDebate(debate(0, false), rng(seed)))) right++;
  assert.ok(right <= 12, `${right}/40`);
});

test('dropped-out candidates can be asked for an endorsement, and bring delegates', async () => {
  const { endorserList } = await import('../js/engine/staff.js');
  const { applyAction } = await import('../js/engine/actions.js');
  let s = newGame({ year: 1976, party: 'D', playerId: 'udall', seed: 1 });
  assert.ok(!endorserList(s).some(x => x.id === 'c:harris'), 'not while still running');
  s.candidates.harris.money = -500; s.candidates.harris.delegates = 120;
  s = checkDropouts(s);
  const x = endorserList(s).find(y => y.id === 'c:harris');
  assert.ok(x && x.party === 'D' && x.weight >= 2);
  assert.equal(s.endorsers['c:harris'], null);
  s.candidates.udall.momentum = 40; s.candidates.udall.ratings.charisma = 95;
  let tries = 0;
  while (s.endorsers['c:harris'] !== 'udall' && tries++ < 40) s = applyAction(s, 'udall', 'seekEndorsement', 'c:harris', rng(tries));
  assert.equal(s.endorsers['c:harris'], 'udall');
  assert.equal(s.candidates.udall.delegates, 60);
  assert.equal(s.candidates.harris.delegates, 60);
});

test('late entrants get a few weeks before they can drop for low support', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'udall', seed: 1 });
  s.date = '1976-03-22';
  s.contestsDone = [...Array(40).keys()];
  Object.assign(s.candidates.brown, { active: true });
  s.polls = { D: { national: { brown: 2 } } };
  assert.equal(checkDropouts(s).candidates.brown.active, true);
  s.date = '1976-05-10';
  assert.equal(checkDropouts(s).candidates.brown.active, false);
});
