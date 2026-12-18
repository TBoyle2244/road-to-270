import { clone, activeIn, log } from './util.js';
import { gauss } from './rng.js';

import { getElection } from '../data/index.js';
import { placeInfo } from './util.js';
import { primaryShares } from './polls.js';
import { nationalMargin, marginToPoll, activeThirdParty, nationalThirdShare } from './general.js';
import { inDebates, isIndie, nationalIndie, INDIE, likelyNominees } from './independent.js';

// Momentum by finish in a primary debate: winner, runner-up (3+ on stage), last place.
export const DEBATE_MOMENTUM = { first: 4, second: 1, last: -2 };
// Most a general-election debate can move the national race (points).
export const GENERAL_DEBATE_MAX = 0.8;
// How much each point of debate prep is worth on debate night.
export const PREP_WEIGHT = 0.6;
export const VP_DEBATE_MAX = 0.5;
// How much an independent's support changes (fraction of their share) after a debate win or loss.
export const INDEPENDENT_DEBATE = { win: 0.2, lose: -0.15 };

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
const generalPoll = state => {
  const p = marginToPoll(nationalMargin(state));
  for (const t of activeThirdParty(state)) p[`ind:${t.from}`] = nationalThirdShare(state, t.id);
  if (isIndie(state)) p[`ind:${state.playerId}`] = nationalIndie(state);
  return p;
};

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
  if (debate.phase !== 'primary' && debate.phase !== 'general') return;
  const field = debateField(state, debate);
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
    const indep = c => !Object.values(nomineesFor(state, debate)).includes(c.id);
    if (!indep(win)) state.general.shift += win.party === 'D' ? swing : -swing;
    // An independent on stage gains or loses support by how they did.
    for (const { c } of scored) if (indep(c)) {
      if (c.party === 'I' && c.id === state.playerId) { state.general.indieShift = (state.general.indieShift || 0) + (c.id === win.id ? INDIE.debateWin : INDIE.debateLoss); continue; }
      const t = activeThirdParty(state).find(x => x.from === c.id);
      if (!t) continue;
      state.general.thirdBoost = state.general.thirdBoost || {};
      state.general.thirdBoost[t.id] = (state.general.thirdBoost[t.id] || 0) + (c.id === win.id ? INDEPENDENT_DEBATE.win : INDEPENDENT_DEBATE.lose);
    }
  }
  for (const { c } of scored) c.prep = 0;
  const after = debate.phase === 'primary' ? partyPoll(state, debate.party) : generalPoll(state);
  const nomineeIds = Object.values(nomineesFor(state, debate));
  const key = c => (debate.phase === 'primary' ? c.id : nomineeIds.includes(c.id) ? c.party : `ind:${c.id}`);
  state.lastDebate = { date: debate.date, phase: debate.phase, party: debate.party, title, winner: win.id,
    ranking: scored.map(({ c }, i) => ({ id: c.id, name: c.name, party: c.party, rank: i + 1, momentum: moved[c.id] || 0,
      pollBefore: before[key(c)] ?? 0, pollAfter: after[key(c)] ?? 0 })) };
  const rest = scored.length > 2 ? ` ${scored[1].c.name} is second; ${scored[scored.length - 1].c.name} finishes last.` : '';
  log(state, `${title}: ${win.name} is judged the winner.${rest}`);
}

export const simScore = (c, rand) => c.ratings.debate + c.prep * PREP_WEIGHT + gauss(rand) * 12;

// A general-election debate before the conventions (Biden–Trump, June 2024) uses each party's likely nominee.
const nomineesFor = (state, debate) => (debate.presumptive ? likelyNominees(state) : state.nominees);

// Who is on stage for a debate right now.
// participants: limit the stage to these candidate ids or nominee tokens ('D', 'R'), e.g. the Nashua debate.
// absent: candidates who really skipped it (Reagan in Des Moines, January 1980).
// skippedBy: a party whose nominee refused (Carter and the Reagan–Anderson debate) unless the player
// opted in through an event flag listed in joinFlag.
export function debateField(state, debate) {
  const absent = new Set(debate.absent || []);
  let field;
  if (debate.phase === 'primary') field = activeIn(state, debate.party);
  else if (debate.phase === 'general') {
    const noms = nomineesFor(state, debate);
    const parties = ['D', 'R'].filter(p => !(debate.skippedBy === p && !(debate.joinFlag && state.flags?.[debate.joinFlag] && noms[p] === state.playerId)));
    field = parties.map(p => state.candidates[noms[p]]).filter(Boolean);
    for (const t of activeThirdParty(state)) if (debate.independents?.includes(t.from) && state.candidates[t.from]) field.push(state.candidates[t.from]);
    if (inDebates(state)) field.push(state.candidates[state.playerId]); // an independent polling high enough gets in
  } else return [];
  if (debate.participants) {
    const want = new Set(debate.participants.map(x => (x === 'D' || x === 'R' ? state.nominees[x] : x)).filter(Boolean));
    field = field.filter(c => want.has(c.id));
  }
  return [...new Map(field.filter(c => !absent.has(c.id) || c.id === state.playerId).map(c => [c.id, c])).values()];
}

export function runDebate(input, debate, rand) {
  const state = clone(input);
  runDebateInPlace(state, debate, rand);
  return state;
}
