// Running as an independent: no primaries, no party machine, no public money.
// You campaign for November all year, get on each state's ballot, and win states three ways.
import { getElection } from '../data/index.js';
import { placeInfo, regionOf, log } from './util.js';
import { issueFit } from './issues.js';
import { diff } from './difficulty.js';

// Game rules for independents (not historical figures).
export const INDIE = {
  baseShare: 8,          // national support (percent) before anything else, for an unknown
  homeBonus: 10,         // extra support in your home state
  regionBonus: 3,        // extra support in your home region
  momentum: 0.8,         // support per point of momentum
  rallyBuzz: 1.2,        // momentum an independent gains from each rally (crowds make news), times charisma/100
  fanRaise: 1.5,         // independents raise this much more per fundraiser (fans give online)
  fieldCap: 20,          // most that rallies and ads can add in one state
  nationalCap: 5,        // most that national TV addresses can add everywhere
  debateGate: 15,        // national support needed to get into the fall debates
  debateWin: 2.5,        // support gained nationwide for winning a debate
  debateLoss: -1,        // support lost for losing one
  writeIn: 1.5,          // support in a state where you are not on the ballot
  petitionBase: 20,      // petition drive: $K base cost...
  petitionPerElector: 4, // ...plus this per electoral vote
  autoPerOrg: 1 / 20,    // states your organization gets you on the ballot each week, per point of organization
  vpDaysAfter: 7,        // you pick a running mate this many days after the later convention
};

export const isIndie = state => state.playerParty === 'I';
export const indieOf = state => (isIndie(state) ? state.candidates[state.playerId] : null);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function indieData(year) {
  return getElection(year).independent || null;
}

// Who the major parties will probably nominate: the nominee, else whoever leads in delegates, then polls.
export function likelyNominees(state) {
  const out = { ...state.nominees };
  for (const p of ['D', 'R']) {
    if (out[p]) continue;
    const field = Object.values(state.candidates).filter(c => c.party === p && !c.uncommitted && c.active);
    field.sort((a, b) => b.delegates - a.delegates || (state.polls?.[p]?.national?.[b.id] || 0) - (state.polls?.[p]?.national?.[a.id] || 0));
    out[p] = field[0]?.id || null;
  }
  return out;
}

export const ballotDeadline = state => indieData(state.year)?.ballotDeadline || getElection(state.year).electionDay;
export const onBallot = (state, code) => !!state.ballot?.[code];
export const petitionCost = (state, code) => INDIE.petitionBase + INDIE.petitionPerElector * (placeInfo(state.year, code)?.ev || 3);

// Where a candidate starts nationally: fame (baseShare), charisma and how far from the center they are.
export const startShare = c => (c.baseShare ?? INDIE.baseShare) + (c.ratings.charisma - 50) / 10 - Math.abs(c.ideology) / 10;

// The independent's share of the vote (percent) in one state.
export function indieShare(state, code) {
  const c = indieOf(state);
  if (!c || !c.active) return 0;
  if (!onBallot(state, code) && state.date >= ballotDeadline(state)) return INDIE.writeIn;
  const st = placeInfo(state.year, code);
  const g = state.general || {};
  let s = startShare(c)
    + c.momentum * INDIE.momentum
    + (g.indieShift || 0)
    + diff(state).indieEdge
    + issueFit(state, c, st.region, 'general') * 0.4;
  if (c.home === code) s += INDIE.homeBonus;
  else if (st.region && regionOf(state.year, c.home) === st.region) s += INDIE.regionBonus;
  if (state.vp?.I?.home === code) s += 3;
  const field = (g.presence?.I?.[code] || 0) * 0.45 + (g.ads?.I?.[code] || 0) * 0.4;
  s += Math.min(INDIE.fieldCap, field);
  s += Math.min(INDIE.nationalCap, g.national?.I || 0);
  s -= Math.min(4, (g.hits?.I?.[code] || 0) * 0.4);
  s -= (c.baggage || 0);
  return clamp(s, 1, 65);
}

// How the independent's votes come out of the two parties: a liberal draws more from the Democrat.
export function indieDraws(state) {
  const c = indieOf(state);
  const d = clamp(0.5 - (c?.ideology || 0) / 200, 0.2, 0.8);
  return { D: d, R: 1 - d };
}

export function nationalIndie(state) {
  const e = getElection(state.year);
  let w = 0, sum = 0;
  for (const st of e.states) { sum += indieShare(state, st.code) * st.ev; w += st.ev; }
  return sum / (w || 1);
}

// Three-way shares in a state from the D-minus-R margin, the independent and any other third party.
export function threeWay(margin, indie, other = 0) {
  const rest = Math.max(0, 100 - indie - other);
  return { D: rest / 2 + margin / 2, R: rest / 2 - margin / 2, I: indie };
}
export const leaderOf = sh => (['D', 'R', 'I'].reduce((a, p) => ((sh[p] ?? -1) > (sh[a] ?? -1) ? p : a), 'D'));

// Weekly: your organization gets you on more ballots (smallest states first: fewer signatures),
// and on the deadline the drive closes.
export function ballotWeekInPlace(state) {
  const c = indieOf(state);
  if (!c || !c.active || state.ballotClosed) return;
  const e = getElection(state.year);
  if (state.date >= ballotDeadline(state)) {
    state.ballotClosed = true;
    const missing = e.states.filter(s => !onBallot(state, s.code));
    log(state, missing.length
      ? `Ballot deadline: ${c.name} is on the ballot in ${e.states.length - missing.length} states. Write-in only in ${missing.map(s => s.code).join(', ')}.`
      : `Ballot deadline: ${c.name} is on the ballot in every state.`);
    return;
  }
  state.ballotProgress = (state.ballotProgress || 0) + c.org * INDIE.autoPerOrg;
  const todo = e.states.filter(s => !onBallot(state, s.code)).sort((a, b) => a.ev - b.ev || a.code.localeCompare(b.code));
  while (state.ballotProgress >= 1 && todo.length) {
    const s = todo.shift();
    state.ballot[s.code] = true;
    state.ballotProgress -= 1;
  }
}

export function petition(state, c, code) {
  if (!placeInfo(state.year, code) || onBallot(state, code) || state.ballotClosed) return false;
  state.ballot[code] = true;
  log(state, `${c.name}'s petition drive puts the campaign on the ballot in ${placeInfo(state.year, code).name}.`);
  return true;
}

// The independent's running mate comes a week after the later convention.
export function indieVpDate(state) {
  const e = getElection(state.year);
  const later = [e.conventions.D, e.conventions.R].sort()[1];
  const d = new Date(later + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + INDIE.vpDaysAfter);
  return d.toISOString().slice(0, 10);
}

// Can the independent join the fall debates?
export const inDebates = state => isIndie(state) && indieOf(state)?.active && nationalIndie(state) >= INDIE.debateGate;
