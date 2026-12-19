import { getElection } from '../data/index.js';
import { clone, addDays, log } from './util.js';
import { rng } from './rng.js';
import { runPlan, ATTACK } from './actions.js';
import { finance, recordSpend } from './finance.js';
import { LIMITS } from './limits.js';
import { staffOf, roleFactor, WAGE } from './staff.js';
import { aiTurnInPlace } from './ai.js';
import { updatePolls } from './polls.js';

import { runContestInPlace, checkDropoutsInPlace, superdelegatesInPlace } from './primaries.js';
import { runDebateInPlace } from './debates.js';
import { handoffInPlace } from './handoff.js';
import { surrogateWeekInPlace } from './surrogates.js';
import { playerInDebate } from './debatePlay.js';
import { runConventionInPlace } from './convention.js';
import { needsFloor } from './floor.js';
import { fireEventsInPlace } from './events.js';
import { finishElection, nationalMargin } from './general.js';
import { isIndie, indieOf, ballotWeekInPlace, indieVpDate } from './independent.js';


function conventionStep(state, rand) {
  const e = getElection(state.year);
  for (const p of ['D', 'R'].sort((a, b) => e.conventions[a].localeCompare(e.conventions[b]))) {
    if (state.phase === 'results' || state.awaitingVp || state.floor) return;
    if (!state.conventionsDone[p] && state.date >= e.conventions[p]) {
      if (needsFloor(state, p)) {
        state.floor = { party: p, round: 1, vpPromise: null, notes: [] };
        log(state, `The ${e.parties[p]} convention opens with no clear winner. The floor fight begins.`);
        return;
      }
      runConventionInPlace(state, p, rand);
    }
  }
}

export function phaseCheck(state) {
  if (state.phase === 'results' || state.phase === 'general' || state.awaitingVp || state.floor) return;
  if (state.conventionsDone.D && state.conventionsDone.R) {
    state.phase = 'general';
    for (const c of Object.values(state.candidates)) {
      if (c.party === 'I') continue; // an independent keeps running, on private money
      if (state.nominees[c.party] === c.id) {
        const f = finance(state);
        c.active = true; c.prep = 0;
        // Public funding: the grant is the general-election budget; primary money stays behind.
        if (f.generalGrant && !c.noGeneralGrant) c.money = (f.carryOver ? c.money : 0) + f.generalGrant;
      }
      else c.active = false;
    }
    log(state, 'The general election campaign begins.');
  }
}

// Everything dated in (prev, now]: contests, debates, then dropouts.
function calendarStep(state, prev, rand) {
  const e = getElection(state.year);
  e.calendar.forEach((c, i) => {
    if (c.date > prev && c.date <= state.date && !state.contestsDone.includes(i) && !state.nominees[c.party]) {
      runContestInPlace(state, i, rand);
    }
  });
  handoffInPlace(state);
  superdelegatesInPlace(state);
  if (state.phase === 'invisible' && state.contestsDone.length) state.phase = 'primaries';
  (e.debates || []).forEach((d, i) => {
    if (d.date > prev && d.date <= state.date && !state.debatesDone.includes(i)) {
      state.debatesDone.push(i);
      const on = d.phase === 'primary' ? !state.nominees[d.party] : state.phase === 'general' || !!d.presumptive;
      if (on && playerInDebate(state, d) && state.phase !== 'results') state.pendingDebate = i; // player chooses: play or simulate
      else if (on) runDebateInPlace(state, d, rand);
    }
  });
  state.polls = updatePolls(state).polls;
  checkDropoutsInPlace(state);
}

function upkeep(state) {
  for (const c of Object.values(state.candidates)) {
    if (!c.active) continue;
    for (const k in c.presence) { c.presence[k] *= 0.85; if (c.presence[k] < 0.5) delete c.presence[k]; }
    for (const k in c.ads) { c.ads[k] *= 0.7; if (c.ads[k] < 0.5) delete c.ads[k]; }
    c.momentum = Math.max(-LIMITS.momentum, Math.min(LIMITS.momentum, c.momentum * 0.9));
    for (const k in c.emphasis) { c.emphasis[k] -= 1; if (c.emphasis[k] <= 0) delete c.emphasis[k]; }
    for (const k in c.hits || {}) { c.hits[k] *= ATTACK.fade; if (c.hits[k] < 0.5) delete c.hits[k]; }
    if (c.negativity) c.negativity = c.negativity * ATTACK.cool < 0.1 ? 0 : c.negativity * ATTACK.cool;
    const upkeep = c.org * 0.8 + staffOf(state, c.id).length * WAGE;
    c.money -= upkeep;
    if (state.phase !== 'general') c.primarySpent = (c.primarySpent || 0) + upkeep;
    if (c.momentum < 0) c.momentum *= 1 - 0.2 * roleFactor(state, c.id, 'press');
  }
  for (const p of ['D', 'R', 'I']) {
    if (!state.general.presence[p]) continue;
    for (const k in state.general.presence[p]) state.general.presence[p][k] *= 0.85;
    for (const k in state.general.ads[p]) state.general.ads[p][k] *= 0.7;
    const h = state.general.hits?.[p] || {};
    for (const k in h) { h[k] *= ATTACK.fade; if (h[k] < 0.5) delete h[k]; }
    if (state.general.national) state.general.national[p] = (state.general.national[p] || 0) * 0.7;
  }
}

function entries(state) {
  const heir = getElection(state.year).handoff?.to; // enters only when the campaign is handed over
  for (const c of Object.values(state.candidates)) {
    if (!c.active && !c.exitReason && c.entryDate && c.entryDate <= state.date && c.id !== heir) {
      c.active = true;
      log(state, `${c.name} enters the race.`);
    }
  }
}

// One week: player actions, AI actions, upkeep, then the calendar moves forward and
// whatever falls in the new week happens (contests, debates, conventions, events).
export function advanceWeek(input, playerActions = []) {
  if (input.phase === 'results' || input.pending.length || input.awaitingVp || input.floor || input.pendingDebate != null) return input;
  const state = clone(input);
  const rand = rng(state.seed, state.rngState);
  phaseCheck(state);
  const me = state.candidates[state.playerId];
  for (const c of Object.values(state.candidates)) c.spent = 0;

  if (playerActions.some(a => a.action === 'withdraw')) {
    me.active = false; me.exitReason = 'withdrew';
    checkDropoutsInPlace(state);
    state.rngState = rand.getState();
    return state;
  }
  runPlan(state, me, playerActions, rand);
  for (const c of Object.values(state.candidates)) {
    if (c.id !== state.playerId && c.active) {
      if (state.phase === 'general' && state.nominees[c.party] !== c.id) continue;
      aiTurnInPlace(state, c.id, rand);
    }
  }
  surrogateWeekInPlace(state);
  upkeep(state);

  const prev = state.date;
  state.date = addDays(state.date, 7);
  state.week += 1;
  entries(state);
  const polled = updatePolls(state);
  Object.assign(state, { polls: polled.polls });
  calendarStep(state, prev, rand);
  conventionStep(state, rand);
  phaseCheck(state);
  if (isIndie(state) && state.phase !== 'results') {
    ballotWeekInPlace(state);
    const me = indieOf(state);
    if (me.active && !state.vp.I && state.date >= indieVpDate(state)) state.awaitingVp = true;
  }
  if (state.phase !== 'results') fireEventsInPlace(state, prev);
  if (state.phase === 'general' && state.date >= getElection(state.year).electionDay) finishElection(state, rand);
  Object.assign(state, { polls: updatePolls(state).polls });
  recordHistory(state);
  state.rngState = rand.getState();
  return state;
}

function recordHistory(state) {
  state.history = state.history || [];
  const p = {};
  for (const party of ['D', 'R']) {
    p[party] = Object.fromEntries(Object.entries(state.polls?.[party]?.national || {}).map(([k, v]) => [k, Math.round(v * 10) / 10]));
  }
  const m = state.phase === 'general' || state.phase === 'results' && state.results ? Math.round(nationalMargin(state) * 10) / 10 : null;
  state.history.push({ date: state.date, p, m });
}

export { getElection };
