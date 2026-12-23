// A candidate who steps aside and hands their campaign to someone else (Biden to Harris, July 21, 2024).
// The data says who, to whom and when: `handoff: { date, from, to, guide }`. A computer candidate always steps aside
// on the date, as in real life. If you are playing the candidate, an event lets you decide (effect `handoff: true`).
import { getElection } from '../data/index.js';
import { log } from './util.js';

export const HANDOFF_MOMENTUM = 3; // the bump a fresh nominee got in real life

export function handoffInPlace(state, force = false) {
  const h = getElection(state.year).handoff;
  if (!h || state.handoffDone || (!force && state.date < h.date)) return false;
  const from = state.candidates[h.from], to = state.candidates[h.to];
  if (!from || !to) return false;
  if (from.id === state.playerId && from.active && !force) return false; // an active player decides through an event
  state.handoffDone = true;
  if (!from.active) { // already out (1968: Johnson withdrew a month before Humphrey entered): the heir just enters
    if (to.active || to.exitReason) return false;
    to.active = true; to.entryDate = null;
    log(state, `${to.name} enters the race.`);
    return true;
  }
  to.active = true; to.exitReason = null; to.entryDate = null;
  to.delegates += from.delegates; from.delegates = 0;
  to.money += Math.max(0, from.money); from.money = Math.min(0, from.money);
  to.org = Math.max(to.org, from.org);
  to.momentum = Math.max(to.momentum, from.momentum) + HANDOFF_MOMENTUM;
  to.endorsements = (to.endorsements || 0) + (from.endorsements || 0);
  from.active = false; from.exitReason = 'withdrew';
  for (const [id, cid] of Object.entries(state.staff || {})) if (cid === from.id) state.staff[id] = to.id;
  for (const p of Object.keys(state.nominees || {})) if (state.nominees[p] === from.id) state.nominees[p] = to.id;
  if (from.id === state.playerId) state.playerId = to.id;
  log(state, `${from.name} steps aside and endorses ${to.name}, who takes over the campaign, its delegates and its money.`);
  return true;
}
