import { getElection } from '../data/index.js';
import { clone, placeInfo, regionOf, log } from './util.js';
import { gauss } from './rng.js';
import { issueFit } from './issues.js';
import { diff } from './difficulty.js';
import { ATTACK } from './actions.js';

const cap = (v, m) => Math.max(-m, Math.min(m, v));
export const NATIONAL_TV_CAP = 2; // must match NATIONAL_TV.cap in actions.js (tested)

// Independents in the race right now. An entry with 'from' is a primary candidate who left to run
// as an independent on 'startDate' (John Anderson, April 24, 1980); they are in only if they did not win a nomination.
export function activeThirdParty(state) {
  const e = getElection(state.year);
  return (e.thirdParty || []).filter(t => {
    if (t.startDate && state.date < t.startDate) return false;
    if (t.from && Object.values(state.nominees || {}).includes(t.from)) return false;
    if (t.from && (state.candidates?.[t.from]?.active || t.from === state.playerId)) return false; // still running for a nomination
    return true;
  });
}

// An independent's national share (percent), weighted by electoral votes.
export function nationalThirdShare(state, id) {
  const e = getElection(state.year);
  let w = 0, sum = 0;
  for (const st of e.states) { sum += thirdPartyShare(state, st.code, id) * st.ev; w += st.ev; }
  return sum / (w || 1);
}

// Independent candidates' share (percent) in a state.
export function thirdPartyShare(state, code, which) {
  const e = getElection(state.year);
  if (state.noThirdParty) return 0;
  let total = 0;
  for (const t of activeThirdParty(state)) {
    if (which && t.id !== which) continue;
    let sh = t.share * (t.home === code ? 2.5 : 1) * Math.max(0.2, 1 + (state.general?.thirdBoost?.[t.id] || 0));
    const D = state.candidates[state.nominees.D];
    if (D && t.draws.D > 0.5 && D.ideology > -20) sh *= 1.3; // a centrist Democrat leaves room on the left
    total += sh;
  }
  return total;
}

function thirdPartyNet(state, code) {
  const e = getElection(state.year);
  let net = 0;
  for (const t of activeThirdParty(state)) net += thirdPartyShare(state, code, t.id) * (t.draws.D - t.draws.R);
  return net;
}

// Democratic margin (points) in one state. Positive = D ahead.
export function generalMargin(state, code) {
  const st = placeInfo(state.year, code);
  const D = state.candidates[state.nominees.D], R = state.candidates[state.nominees.R];
  if (!D || !R) return st.lean;
  let m = st.lean + state.general.shift;
  const home = (c, sign) => {
    if (c.home === code) m += 8 * sign;
    else if (st.region && regionOf(state.year, c.home) === st.region) m += (st.region === 'South' ? 6 : 2) * sign;
  };
  home(D, 1); home(R, -1);
  if (state.vp.D?.home === code) m += 4;
  if (state.vp.R?.home === code) m -= 4;
  m += (D.ratings.charisma - R.ratings.charisma) / 8;
  m -= (Math.abs(D.ideology) - Math.abs(R.ideology)) / 10; // moderates win swing voters
  m += (D.momentum - R.momentum) * 0.2;
  m -= thirdPartyNet(state, code);
  const edge = diff(state).generalEdge;
  if (state.nominees.D === state.playerId) m += edge;
  if (state.nominees.R === state.playerId) m -= edge;
  m += (((st.region && D.boost?.[st.region]) || 0) - ((st.region && R.boost?.[st.region]) || 0)) * 0.5;
  m += (issueFit(state, D, st.region, 'general') - issueFit(state, R, st.region, 'general')) * 0.5;
  const pres = p => (state.general.presence[p][code] || 0) * 0.5 + (state.general.ads[p][code] || 0) * 0.4;
  m += cap(pres('D'), 8) - cap(pres('R'), 8);
  const hits = state.general.hits || {};
  m -= cap((hits.D?.[code] || 0) * ATTACK.general, ATTACK.generalCap);
  m += cap((hits.R?.[code] || 0) * ATTACK.general, ATTACK.generalCap);
  const nat = state.general.national || {};
  m += cap(nat.D || 0, NATIONAL_TV_CAP) - cap(nat.R || 0, NATIONAL_TV_CAP);
  // Endorsers far from the political center cost a little with swing voters everywhere.
  m -= (D.baggage || 0) - (R.baggage || 0);
  return m;
}

export function nationalMargin(state) {
  const e = getElection(state.year);
  let w = 0, sum = 0;
  for (const st of e.states) { sum += generalMargin(state, st.code) * st.ev; w += st.ev; }
  return sum / w;
}

// Two-way poll for a state from a margin.
export const marginToPoll = m => ({ D: 50 + m / 2, R: 50 - m / 2 });

export function decideWinner(ev, houseControl) {
  if (ev.D > ev.R) return 'D';
  if (ev.R > ev.D) return 'R';
  return houseControl;
}

export function electionNight(state, rand) {
  const e = getElection(state.year);
  const national = gauss(rand) * 2;
  const results = {};
  const ev = { D: 0, R: 0 };
  for (const st of e.states) {
    const margin = generalMargin(state, st.code) + national + gauss(rand) * 3;
    const winner = margin >= 0 ? 'D' : 'R';
    results[st.code] = { winner, margin };
    ev[winner] += st.ev;
  }
  const winner = decideWinner(ev, e.houseControl);
  const thirdParty = {};
  for (const t of activeThirdParty(state)) {
    let w = 0, sum = 0;
    for (const st of e.states) { sum += thirdPartyShare(state, st.code, t.id) * st.ev; w += st.ev; }
    thirdParty[t.id] = sum / w;
  }
  return { results, ev, winner, tie: ev.D === ev.R, thirdParty };
}

// Mutates state.
export function finishElection(state, rand) {
  const e = getElection(state.year);
  const night = electionNight(state, rand);
  state.results = night;
  state.phase = 'results';
  const winnerName = state.candidates[state.nominees[night.winner]].name;
  const won = night.winner === state.playerParty;
  const tieNote = night.tie ? ' The Electoral College ties 269–269 and the House decides.' : '';
  state.outcome = { type: won ? 'won' : 'lost',
    text: `${winnerName} wins the presidency, ${night.ev[night.winner]}–${night.ev[night.winner === 'D' ? 'R' : 'D']}.${tieNote}` };
  log(state, `Election Day ${e.electionDay}: ${state.outcome.text}`);
}

export function generalWeek(input, rand) {
  const state = clone(input);
  if (state.date >= getElection(state.year).electionDay) finishElection(state, rand);
  return state;
}
