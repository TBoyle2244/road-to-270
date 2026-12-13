import { clone, activeIn, log } from './util.js';
import { gauss } from './rng.js';

// Mutates state. Primary debates move momentum; general debates move the national shift.
export function runDebateInPlace(state, debate, rand, scores = {}) {
  let field;
  if (debate.phase === 'primary') field = activeIn(state, debate.party);
  else if (debate.phase === 'general') field = ['D', 'R'].map(p => state.candidates[state.nominees[p]]).filter(Boolean);
  else if (debate.phase === 'vp') {
    const a = state.vp.D, b = state.vp.R;
    if (!a || !b) return;
    const score = v => (v.debate ?? state.candidates[v.id]?.ratings.debate ?? 50) + gauss(rand) * 12;
    const sa = score(a), sb = score(b);
    const swing = Math.max(0.2, Math.min(1, Math.abs(sa - sb) / 25));
    state.general.shift += sa >= sb ? swing : -swing;
    const w = sa >= sb ? a : b;
    state.lastDebate = { date: debate.date, winner: w.id, title: debate.title || 'VP debate' };
    log(state, `${debate.title || 'VP debate'}: ${w.name} is judged the winner.`);
    return;
  } else return;
  if (field.length < 2) return;
  const scored = field.map(c => ({ c, s: scores[c.id] ?? simScore(c, rand) }))
    .sort((a, b) => b.s - a.s);
  const win = scored[0].c, lose = scored[scored.length - 1].c;
  if (debate.phase === 'primary') {
    win.momentum += 4;
    lose.momentum -= 2;
  } else {
    const swing = Math.min(2, (scored[0].s - scored[1].s) / 15 + 0.3);
    state.general.shift += win.party === 'D' ? swing : -swing;
  }
  for (const { c } of scored) c.prep = 0;
  state.lastDebate = { date: debate.date, winner: win.id, title: debate.title || 'Debate' };
  log(state, `${debate.title || 'Debate'}: ${win.name} is judged the winner.`);
}

export const simScore = (c, rand) => c.ratings.debate + c.prep + gauss(rand) * 12;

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
