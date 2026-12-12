import { clone, activeIn, log } from './util.js';
import { gauss } from './rng.js';

// Mutates state. Primary debates move momentum; general debates move the national shift.
export function runDebateInPlace(state, debate, rand) {
  let field;
  if (debate.phase === 'primary') field = activeIn(state, debate.party);
  else if (debate.phase === 'general') field = ['D', 'R'].map(p => state.candidates[state.nominees[p]]).filter(Boolean);
  else return; // VP debates are handled by events
  if (field.length < 2) return;
  const scored = field.map(c => ({ c, s: c.ratings.debate + c.prep + gauss(rand) * 12 }))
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

export function runDebate(input, debate, rand) {
  const state = clone(input);
  runDebateInPlace(state, debate, rand);
  return state;
}
