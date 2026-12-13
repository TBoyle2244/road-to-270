// Playable debates: the player answers the moderator round by round, or simulates the debate.
import { getElection } from '../data/index.js';
import { clone, log } from './util.js';
import { gauss } from './rng.js';
import { runDebateInPlace, debateField } from './debates.js';
import { optionFor } from './issues.js';
import { roleFactor } from './staff.js';

export const DEBATE_ROUNDS = 4;

// How good your team's debate advice is: prep plus the right staff.
export const ADVICE_STAFF = { pollster: 15, press: 10, manager: 5 };
export function advice(state) {
  const me = state.candidates[state.playerId];
  let insight = me.prep;
  for (const [role, pts] of Object.entries(ADVICE_STAFF)) insight += pts * roleFactor(state, me.id, role);
  const chance = Math.max(0.1, Math.min(0.95, 0.1 + insight / 60));
  const quality = chance >= 0.75 ? 'strong' : chance >= 0.45 ? 'mixed' : 'shaky';
  return { insight, chance, quality };
}

const debateOf = state => getElection(state.year).debates[state.pendingDebate];

export const playerInDebate = (state, d) => debateField(state, d).some(c => c.id === state.playerId);

function opponent(state, d) {
  const me = state.candidates[state.playerId];
  const others = debateField(state, d).filter(c => c.id !== me.id);
  const poll = id => state.polls?.[me.party]?.national?.[id] || 0;
  return others.sort((a, b) => poll(b.id) - poll(a.id))[0];
}

// How an audience likes a position: your party's voters in a primary, everyone in the general.
function appeal(state, d, c, opt, issueId) {
  if (!opt) return 0;
  let v = d.phase === 'primary' ? opt.appeal[c.party] : opt.appeal.general;
  if (c.emphasis?.[issueId]) v *= 1.5;
  v *= 1 + 0.25 * roleFactor(state, c.id, 'pollster');
  return v;
}

export function simulateDebate(input, rand) {
  const state = clone(input);
  const d = debateOf(state);
  if (!d) return state;
  runDebateInPlace(state, d, rand);
  state.pendingDebate = null;
  return state;
}

export function startDebate(input, rand) {
  const state = clone(input);
  const d = debateOf(state);
  const e = getElection(state.year);
  let topics = [...(d.topics || e.issues.map(i => i.id))];
  while (topics.length < DEBATE_ROUNDS) topics = topics.concat(e.issues.map(i => i.id));
  // Keep the trap question (if any) in; shuffle the rest lightly.
  const qs = topics.slice(0, DEBATE_ROUNDS).sort(() => rand() - 0.5);
  // One roll per question decides whether the team's advice is right.
  state.liveDebate = { idx: state.pendingDebate, round: 0, questions: qs, points: 0, last: null, result: null,
    adviceRolls: qs.map(() => rand()), adviceChance: advice(state).chance };
  return state;
}

export function debateOptions(state) {
  const live = state.liveDebate;
  if (!live || live.result) return [];
  const e = getElection(state.year);
  const d = e.debates[live.idx];
  const me = state.candidates[state.playerId];
  const opp = opponent(state, d);
  const issueId = live.questions[live.round];
  const mine = optionFor(e, me, issueId);
  const theirs = opp && optionFor(e, opp, issueId);
  const pZing = 0.25 + me.ratings.charisma / 200;
  const opts = [
    { kind: 'stance', label: `Defend your position: ${mine.label}`, hint: 'Plays well if voters like your position', expected: 3 + appeal(state, d, me, mine, issueId) * 2.5 },
    opp && (theirs.id === mine.id
      ? { kind: 'attack', label: `Go after ${opp.name}'s record instead`, hint: 'You agree on this one, so it is a personal attack', expected: 2 + (me.ratings.charisma - 50) / 15 }
      : { kind: 'attack', label: `Go after ${opp.name}: "${theirs.label}"`, hint: 'Plays well if their position is unpopular', expected: 3 - appeal(state, d, opp, theirs, issueId) * 2 + (me.ratings.charisma - 50) / 15 }),
    { kind: 'pivot', label: 'Pivot to your core message', hint: 'Safe, rarely memorable', expected: 3 + me.ratings.debate / 30 },
    { kind: 'zinger', label: 'Go for a memorable one-liner', hint: 'Risky: big win or a flop', expected: pZing * 12 + (1 - pZing) * -5, p: pZing },
  ].filter(Boolean);
  const trap = d.trap;
  if (trap && trap.issue === issueId && trap.who === me.id) opts.push({ kind: 'trap', label: trap.label, hint: 'What really happened', expected: trap.points, feedback: trap.feedback });
  // Team advice: right if the roll beats your prep-and-staff odds, otherwise it points somewhere bad.
  const byValue = [...opts].sort((a, b) => b.expected - a.expected);
  const good = (live.adviceRolls?.[live.round] ?? 1) < (live.adviceChance ?? 0);
  const pick = good ? byValue[0] : byValue[byValue.length - 1];
  pick.advised = true;
  return opts;
}

const FEEDBACK = {
  stance: v => (v >= 5 ? 'The audience nods along. That position is a winner with this crowd.' : v >= 1 ? 'A solid, steady answer.' : 'A few groans. That position isn\'t popular in this room.'),
  attack: v => (v >= 5 ? 'A direct hit. Your opponent looks rattled.' : v >= 1 ? 'The jab lands, but only just.' : 'It comes off as mean, and the attack backfires.'),
  pivot: () => 'You stay on message. Safe, if not memorable.',
  zinger: v => (v > 0 ? 'The hall erupts in laughter. That line will lead the evening news.' : 'The joke falls flat. Silence.'),
};

export function answerDebate(input, choice, rand) {
  const state = clone(input);
  const live = state.liveDebate;
  if (!live || live.result) return state;
  const e = getElection(state.year);
  const d = e.debates[live.idx];
  const opts = debateOptions(state);
  const o = opts[choice] || opts[0];
  let pts;
  if (o.kind === 'zinger') pts = rand() < o.p ? 12 : -5;
  else if (o.kind === 'trap') pts = o.expected;
  else pts = o.expected + gauss(rand) * 2;
  live.points += pts;
  const opp = opponent(state, d);
  const issueId = live.questions[live.round];
  const theirs = opp && optionFor(e, opp, issueId);
  live.last = {
    question: e.debateQuestions?.[issueId] || issueId, answer: o.label, points: pts,
    feedback: o.feedback || FEEDBACK[o.kind](pts),
    rival: opp ? `${opp.name}'s answer: ${theirs.label}.` : '',
  };
  live.round += 1;
  if (live.round >= DEBATE_ROUNDS) finish(state, d, rand);
  return state;
}

function finish(state, d, rand) {
  const me = state.candidates[state.playerId];
  const live = state.liveDebate;
  const myScore = me.ratings.debate * 0.7 + me.prep + live.points * 0.9;
  runDebateInPlace(state, d, rand, { [me.id]: myScore });
  live.result = { winner: state.lastDebate.winner, title: d.title };
  state.pendingDebate = null;
  log(state, `You played the ${d.title.replace(' (game)', '')} yourself.`);
}
