import { getElection } from '../data/index.js';
import { clone, placeInfo, regionOf, activeIn } from './util.js';
import { issueFit } from './issues.js';
import { diff } from './difficulty.js';
import { ATTACK } from './actions.js';

// Where each party's primary electorate sits ideologically (-100 left .. +100 right).
const ELECTORATE = { D: { South: -10, other: -40 }, R: { South: 50, other: 35 } };

// A sitting president's edge in his own party's primaries. Each election can set its own
// (\`incumbentEdge\` in the data file); 17 points otherwise.
export const INCUMBENT_EDGE = 17;
export const incumbentEdge = state => getElection(state.year).incumbentEdge ?? INCUMBENT_EDGE;

// How strong a candidate is with their party's voters in one state or territory.
export function primaryStrength(state, c, code) {
  const place = placeInfo(state.year, code);
  const center = place.region === 'South' ? ELECTORATE[c.party].South : ELECTORATE[c.party].other;
  let s = 20
    + c.ratings.charisma * 0.2
    + c.org * 0.15
    + c.momentum
    + c.endorsements
    + (c.presence[code] || 0)
    + (c.ads[code] || 0) * 0.8
    - Math.min(ATTACK.cap, c.hits?.[code] || 0)
    + (c.incumbent ? incumbentEdge(state) : 0)
    - Math.abs(c.ideology - center) * 0.25
    + issueFit(state, c, place.region, 'primary') * 0.6
    + ((place.region && c.boost?.[place.region]) || 0)
    + (c.id === state.playerId ? diff(state).primaryEdge : 0);
  if (c.home === code) s += 30;
  else if (place.region && regionOf(state.year, c.home) === place.region) s += 8;
  return Math.max(1, s);
}

// Shares (percent) among the given candidates for one place.
export function primaryShares(state, cands, code) {
  const w = cands.map(c => primaryStrength(state, c, code) ** 1.6);
  const total = w.reduce((a, b) => a + b, 0) || 1;
  const out = {};
  cands.forEach((c, i) => { out[c.id] = (w[i] / total) * 100; });
  return out;
}

export function updatePolls(input) {
  const state = clone(input);
  const e = getElection(state.year);
  const codes = [...new Set([...e.states.map(s => s.code), ...e.calendar.map(c => c.state)])];
  state.polls = {};
  for (const party of ['D', 'R']) {
    const cands = activeIn(state, party);
    const states = {};
    const national = Object.fromEntries(cands.map(c => [c.id, 0]));
    let evTotal = 0;
    for (const code of codes) {
      states[code] = primaryShares(state, cands, code);
      const ev = placeInfo(state.year, code).ev;
      evTotal += ev;
      for (const c of cands) national[c.id] += states[code][c.id] * ev;
    }
    for (const id in national) national[id] /= evTotal || 1;
    state.polls[party] = { national, states };
  }
  return state;
}
