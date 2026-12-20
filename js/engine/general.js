import { getElection } from '../data/index.js';
import { electoral } from './era.js';
import { clone, placeInfo, regionOf, log } from './util.js';
import { gauss } from './rng.js';
import { issueFit } from './issues.js';
import { diff } from './difficulty.js';
import { ATTACK } from './actions.js';
import { isIndie, indieShare, indieDraws, threeWay, leaderOf, indieOf } from './independent.js';

const cap = (v, m) => Math.max(-m, Math.min(m, v));
export const NATIONAL_TV_CAP = 2; // must match NATIONAL_TV.cap in actions.js (tested)

// Independents in the race right now. An entry with 'from' is a primary candidate who left to run
// as an independent on 'startDate' (John Anderson, April 24, 1980); they are in only if they did not win a nomination.
export function activeThirdParty(state) {
  const e = getElection(state.year);
  return (e.thirdParty || []).filter(t => {
    if (t.startDate && state.date < t.startDate) return false;
    if (t.playable && t.playable === state.playerId) return false; // you are playing them
    if (t.out && state.date >= t.out[0] && state.date < t.out[1]) return false; // out of the race for a while (Perot, July 16 to October 1, 1992)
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
    let sh = (t.byState?.[code] ?? t.share * (t.home === code ? 2.5 : 1)) * Math.max(0.2, 1 + (state.general?.thirdBoost?.[t.id] || 0));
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
  if (isIndie(state)) { const d = indieDraws(state); m -= indieShare(state, code) * (d.D - d.R); }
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

// 270 wins. With no majority (a tie, or an independent carrying states), the House decides;
// the game gives it to the party that controls the House.
export function decideWinner(ev, houseControl) {
  const total = Object.values(ev).reduce((a, b) => a + (b || 0), 0);
  const need = Math.floor(total / 2) + 1;
  for (const p of ['D', 'R', 'I', 'T']) if ((ev[p] || 0) >= need) return p;
  if (!ev.I && !ev.T) { if (ev.D > ev.R) return 'D'; if (ev.R > ev.D) return 'R'; }
  return houseControl;
}

// A strong third party (marked carries: true in the data) wins a state when it out-polls both parties there.
// Its electoral votes are counted as 'T'. Returns the carrier's id, or null.
export function thirdPartyCarries(state, code, margin) {
  if (isIndie(state) && indieOf(state)?.active) return null;
  for (const t of activeThirdParty(state).filter(t => t.carries)) {
    const sh = thirdPartyShare(state, code, t.id);
    const rest = 100 - thirdPartyShare(state, code);
    if (sh > rest / 2 + Math.abs(margin) * rest / 200) return t.id;
  }
  return null;
}
export const carrierOf = state => activeThirdParty(state).find(t => t.carries) || null;

export function electionNight(state, rand) {
  const e = getElection(state.year);
  const national = gauss(rand) * 2;
  const results = {};
  const indie = isIndie(state) && indieOf(state)?.active;
  const carrier = !indie && carrierOf(state);
  const ev = indie ? { D: 0, R: 0, I: 0 } : carrier ? { D: 0, R: 0, T: 0 } : { D: 0, R: 0 };
  const nationalI = indie ? gauss(rand) * 1.5 : 0;
  for (const st of e.states) {
    const margin = generalMargin(state, st.code) + national + gauss(rand) * 3;
    if (!indie) {
      const t = carrier && thirdPartyCarries(state, st.code, margin + gauss(rand) * 2);
      const winner = t ? 'T' : margin >= 0 ? 'D' : 'R';
      results[st.code] = t ? { winner, margin, carrier: t } : { winner, margin };
      ev[winner] += st.ev;
      continue;
    }
    const sh = threeWay(margin, Math.max(0.5, indieShare(state, st.code) + nationalI + gauss(rand) * 2), thirdPartyShare(state, st.code));
    const winner = leaderOf(sh);
    const sorted = [sh.D, sh.R, sh.I].sort((a, b) => b - a);
    results[st.code] = { winner, margin, shares: sh, lead: sorted[0] - sorted[1] };
    ev[winner] += st.ev;
  }
  const winner = decideWinner(ev, e.houseControl);
  const noMajority = (indie || !!ev.T) && !Object.keys(ev).some(p => (ev[p] || 0) >= electoral(state.year).toWin);
  const thirdParty = {};
  for (const t of activeThirdParty(state)) {
    let w = 0, sum = 0;
    for (const st of e.states) { sum += thirdPartyShare(state, st.code, t.id) * st.ev; w += st.ev; }
    thirdParty[t.id] = sum / w;
  }
  if (indie) {
    let w = 0, sum = 0;
    for (const st of e.states) { sum += results[st.code].shares.I * st.ev; w += st.ev; }
    thirdParty.indie = sum / w;
  }
  return { results, ev, winner, tie: !indie && !ev.T && ev.D === ev.R, noMajority, thirdParty };
}

// Mutates state.
export function finishElection(state, rand) {
  const e = getElection(state.year);
  const night = electionNight(state, rand);
  state.results = night;
  state.phase = 'results';
  const nomineeOf = p => (p === 'I' ? state.candidates[state.playerId] : p === 'T' ? { name: carrierOf(state)?.name || 'The third party' } : state.candidates[state.nominees[p]]);
  const winnerName = nomineeOf(night.winner).name;
  const won = night.winner === state.playerParty;
  const tieNote = night.tie ? ` The Electoral College ties ${night.ev.D}–${night.ev.R} and the House decides.` : '';
  const others = Object.keys(night.ev).filter(p => p !== night.winner).sort((a, b) => night.ev[b] - night.ev[a]);
  const score = [night.winner, ...others].map(p => night.ev[p]).join('–');
  const houseNote = night.noMajority ? ` No one reached ${electoral(state.year).toWin} electoral votes, so the House chose, and the ${e.parties[e.houseControl]} House picked its nominee.` : '';
  state.outcome = { type: won ? 'won' : 'lost', text: `${winnerName} wins the presidency, ${score}.${tieNote}${houseNote}` };
  log(state, `Election Day ${e.electionDay}: ${state.outcome.text}`);
}

export function generalWeek(input, rand) {
  const state = clone(input);
  if (state.date >= getElection(state.year).electionDay) finishElection(state, rand);
  return state;
}
