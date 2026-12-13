import { getElection } from '../data/index.js';
import { clone, daysBetween } from './util.js';
import { doAction, slotCost, actionCost, attackTarget } from './actions.js';
import { ACTIONS_PER_WEEK } from './state.js';
import { generalMargin } from './general.js';
import { bestSpeech } from './issues.js';
import { hasRole, bestEndorser, upgrades } from './staff.js';
import { regionOf } from './util.js';

// Upcoming contests for a party that haven't been held, with how much each is worth chasing.
export function upcomingTargets(state, party, limit = 8) {
  const e = getElection(state.year);
  const done = new Set(state.contestsDone);
  const list = e.calendar
    .map((c, i) => ({ ...c, idx: i }))
    .filter(c => c.party === party && !done.has(c.idx) && c.date >= state.date);
  const firstDates = [...new Set(list.map(c => c.date))].slice(0, 2);
  return list.slice(0, limit).map(c => {
    const weeks = Math.max(0, daysBetween(state.date, c.date) / 7);
    const early = firstDates.includes(c.date) ? 60 : 0; // early wins buy momentum
    return { ...c, weeks, value: c.delegates / (1 + weeks) + early };
  }).sort((a, b) => b.value - a.value);
}

function debateSoon(state, party) {
  const e = getElection(state.year);
  return (e.debates || []).some(d => d.phase === 'primary' && (!d.party || d.party === party)
    && d.date >= state.date && daysBetween(state.date, d.date) <= 14);
}

function primaryMove(state, c, rand) {
  if (c.money < 150) return ['fundraise'];
  if (debateSoon(state, c.party) && c.prep < 30) return ['debatePrep'];
  if (c.org < 50 && c.money > 400 && rand() < 0.3) return ['hireStaff'];
  const targets = upcomingTargets(state, c.party);
  if (!targets.length) return ['fundraise'];
  // Mostly the best target, sometimes the second.
  const t = targets[targets.length > 1 && rand() < 0.3 ? 1 : 0];
  // Go negative now and then when a rival leads you in the target state, but not twice in a row.
  if (c.money > 600 && (c.negativity || 0) < 0.5 && rand() < 0.1) {
    const rival = attackTarget(state, c, t.state);
    const poll = state.polls?.[c.party]?.states?.[t.state] || {};
    if (rival && (poll[rival.id] || 0) > (poll[c.id] || 0)) return ['attackAds', t.state];
  }
  if (c.money > 600 && rand() < 0.4) return ['runAds', t.state];
  if (c.money > 600 && rand() < 0.15) {
    const free = (getElection(state.year).staff || []).find(p => state.staff[p.id] === null && !hasRole(state, c.id, p.role));
    if (free) return ['recruit', free.id];
    const up = upgrades(state, c.id)[0];
    if (up) return ['recruit', up.person.id];
  }
  if (rand() < 0.12) return ['seekEndorsement', bestEndorser(state, c)?.id];
  if (rand() < 0.15 && !Object.keys(c.emphasis).length) {
    const issue = bestSpeech(state, c, regionOf(state.year, t.state));
    if (issue) return ['giveSpeech', issue];
  }
  return ['campaignState', t.state];
}

// Swing states for the general: close margins weighted by electoral votes.
function generalMove(state, c, rand, marginFor) {
  if (c.money < 200) return ['fundraise'];
  const e = getElection(state.year);
  const soon = (e.debates || []).some(d => d.phase === 'general' && d.date >= state.date && daysBetween(state.date, d.date) <= 14);
  if (soon && c.prep < 45) return ['debatePrep'];
  const sign = c.party === 'D' ? 1 : -1;
  const scored = e.states.map(st => {
    const m = marginFor(state, st.code) * sign;
    return { code: st.code, v: st.ev / (1 + Math.abs(m - 1)) };
  }).sort((a, b) => b.v - a.v);
  const pick = scored[Math.floor(rand() * Math.min(3, scored.length))].code;
  // Spend the grant: keep enough for the weeks left, put the rest into TV in close states.
  const weeksLeft = Math.max(1, Math.ceil(daysBetween(state.date, e.electionDay) / 7));
  const adCost = actionCost(state, c, 'runAds', pick);
  if (c.money - 1500 > weeksLeft * 600 && rand() < 0.2) return ['nationalAd'];
  if (c.money - adCost > weeksLeft * 150 && (c.negativity || 0) < 0.5 && marginFor(state, pick) * sign < 0 && rand() < 0.15) return ['attackAds', pick];
  if (c.money - adCost > weeksLeft * 150 && rand() < 0.75) return ['runAds', pick];
  return ['campaignState', pick];
}


// Mutates state in place.
export function aiTurnInPlace(state, id, rand) {
  const c = state.candidates[id];
  if (!c || !c.active) return;
  // AI plans like the player: rallies far away cost a travel action.
  let left = ACTIONS_PER_WEEK;
  for (let guard = 0; left > 0 && guard < 6; guard++) {
    let [action, target] = state.phase === 'general' || state.nominees[c.party] === c.id
      ? generalMove(state, c, rand, generalMargin)
      : primaryMove(state, c, rand);
    if (slotCost(state, c, action, target) > left) { action = 'fundraise'; target = null; }
    left -= slotCost(state, c, action, target);
    if (doAction(state, c, action, target, rand)) { if (action === 'campaignState') c.location = target; }
    else doAction(state, c, 'fundraise', null, rand);
  }
}

export function aiTurn(input, id, rand) {
  const state = clone(input);
  aiTurnInPlace(state, id, rand);
  return state;
}
