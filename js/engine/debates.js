import { clone, activeIn, log } from './util.js';
import { gauss } from './rng.js';

import { getElection } from '../data/index.js';
import { placeInfo } from './util.js';
import { primaryShares } from './polls.js';
import { nationalMargin, marginToPoll } from './general.js';

// Momentum by finish in a primary debate: winner, runner-up (3+ on stage), last place.
export const DEBATE_MOMENTUM = { first: 4, second: 1, last: -2 };
// Most a general-election debate can move the national race (points).
export const GENERAL_DEBATE_MAX = 0.8;
// How much each point of debate prep is worth on debate night.
export const PREP_WEIGHT = 0.6;
export const VP_DEBATE_MAX = 0.5;

// National primary poll for one party (same weighting as the weekly polls).
function partyPoll(state, party) {
  const e = getElection(state.year);
  const cands = activeIn(state, party);
  const codes = [...new Set([...e.states.map(x => x.code), ...e.calendar.map(c => c.state)])];
  const out = Object.fromEntries(cands.map(c => [c.id, 0]));
  let total = 0;
  for (const code of codes) {
    const ev = placeInfo(state.year, code).ev; total += ev;
    const sh = primaryShares(state, cands, code);
    for (const c of cands) out[c.id] += sh[c.id] * ev;
  }
  for (const id in out) out[id] /= total || 1;
  return out;
}
const generalPoll = state => marginToPoll(nationalMargin(state));

// Mutates state. Primary debates move momentum; general debates move the national shift.
// Records the full finishing order and what each campaign gained or lost in state.lastDebate.
export function runDebateInPlace(state, debate, rand, scores = {}) {
  const title = debate.title || 'Debate';
  if (debate.phase === 'vp') {
    const a = state.vp.D, b = state.vp.R;
    if (!a || !b) return;
    const before = generalPoll(state);
    const score = v => (v.debate ?? state.candidates[v.id]?.ratings.debate ?? 50) + gauss(rand) * 12;
    const sa = score(a), sb = score(b);
    const swing = Math.max(0.1, Math.min(VP_DEBATE_MAX, Math.abs(sa - sb) / 40));
    state.general.shift += sa >= sb ? swing : -swing;
    const after = generalPoll(state);
    const order = sa >= sb ? [[a, 'D'], [b, 'R']] : [[b, 'R'], [a, 'D']];
    state.lastDebate = { date: debate.date, phase: 'vp', title, winner: order[0][0].id,
      ranking: order.map(([v, p], i) => ({ id: v.id, name: v.name, party: p, rank: i + 1, momentum: 0, pollBefore: before[p], pollAfter: after[p], ticket: state.nominees[p] })) };
    log(state, `${title}: ${order[0][0].name} is judged the winner.`);
    return;
  }
  let field;
  if (debate.phase === 'primary') field = activeIn(state, debate.party);
  else if (debate.phase === 'general') field = ['D', 'R'].map(p => state.candidates[state.nominees[p]]).filter(Boolean);
  else return;
  if (field.length < 2) return;
  const before = debate.phase === 'primary' ? partyPoll(state, debate.party) : generalPoll(state);
  const scored = field.map(c => ({ c, s: scores[c.id] ?? simScore(c, rand) })).sort((a, b) => b.s - a.s);
  const win = scored[0].c;
  const moved = {};
  if (debate.phase === 'primary') {
    const n = scored.length;
    scored.forEach(({ c }, i) => {
      const m = i === 0 ? DEBATE_MOMENTUM.first : i === n - 1 ? DEBATE_MOMENTUM.last : i === 1 ? DEBATE_MOMENTUM.second : 0;
      c.momentum += m; moved[c.id] = m;
    });
  } else {
    const swing = Math.min(GENERAL_DEBATE_MAX, (scored[0].s - scored[1].s) / 20 + 0.2);
    state.general.shift += win.party === 'D' ? swing : -swing;
  }
  for (const { c } of scored) c.prep = 0;
  const after = debate.phase === 'primary' ? partyPoll(state, debate.party) : generalPoll(state);
  const key = c => (debate.phase === 'primary' ? c.id : c.party);
  state.lastDebate = { date: debate.date, phase: debate.phase, party: debate.party, title, winner: win.id,
    ranking: scored.map(({ c }, i) => ({ id: c.id, name: c.name, party: c.party, rank: i + 1, momentum: moved[c.id] || 0,
      pollBefore: before[key(c)] ?? 0, pollAfter: after[key(c)] ?? 0 })) };
  const rest = scored.length > 2 ? ` ${scored[1].c.name} is second; ${scored[scored.length - 1].c.name} finishes last.` : '';
  log(state, `${title}: ${win.name} is judged the winner.${rest}`);
}

export const simScore = (c, rand) => c.ratings.debate + c.prep * PREP_WEIGHT + gauss(rand) * 12;

// Who is on stage for a debate right now.
export function debateField(state, debate) {
  if (debate.phase === 'primary') return activeIn(state, debate.party);
  if (debate.phase === 'general') return ['D', 'R'].map(p => state.candidates[state.nominees[p]]).filter(Boolean);
  return [];
}

export function runDebate(input, debate, rand) {
  const state = clone(input);
  runDebateInPlace(state, debate, rand);
  return state;
}
