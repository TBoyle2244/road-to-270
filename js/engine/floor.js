// The convention floor: when the player's convention is contested, they get a few rounds
// to court delegates, offer the VP slot, or fight over the rules before the roll call.
import { getElection } from '../data/index.js';
import { clone, log } from './util.js';
import { runConventionInPlace } from './convention.js';
import { releaseStaff } from './staff.js';
import { canAfford, recordSpend } from './finance.js';

export const FLOOR_ROUNDS = 3;
export const COURT_COST = 300;

const inParty = (state, party) => Object.values(state.candidates).filter(c => c.party === party);
const total = (state, party) => inParty(state, party).reduce((a, c) => a + c.delegates, 0);

export function needs(state, party) {
  const e = getElection(state.year);
  const t = total(state, party);
  return e.nominationShare?.[party] ? Math.ceil(t * e.nominationShare[party]) : Math.min(e.delegatesToWin[party], Math.floor(t / 2) + 1);
}

// Contested: nobody has a majority, or a rival's majority is thin enough to pry loose.
export function needsFloor(state, party) {
  const me = state.candidates[state.playerId];
  if (state.spectator || party !== state.playerParty || !me.active) return false;
  const need = needs(state, party);
  const leader = inParty(state, party).reduce((a, c) => (c.delegates > a.delegates ? c : a));
  if (leader.delegates < need) return true;
  if (leader.id === me.id) return false;
  return leader.delegates - need < total(state, party) * 0.05;
}

export function openFloor(input, party) {
  const state = clone(input);
  state.floor = { party, round: 1, vpPromise: null, need: needs(state, party), notes: [] };
  log(state, `The ${getElection(state.year).parties[party]} convention opens with no clear winner. The floor fight begins.`);
  return state;
}

function move(state, from, to, n) {
  n = Math.max(0, Math.min(from.delegates, Math.round(n)));
  from.delegates -= n;
  to.delegates += n;
  return n;
}

const leaderOf = (state, party, exceptId) => inParty(state, party).filter(c => c.id !== exceptId && c.active)
  .reduce((a, c) => (!a || c.delegates > a.delegates ? c : a), null);

// One floor move by the player, then the leading rival works the floor too.
export function floorMove(input, kind, targetId, rand) {
  const state = clone(input);
  const f = state.floor;
  if (!f) return state;
  const me = state.candidates[state.playerId];
  const target = targetId ? state.candidates[targetId] : null;
  const note = t => { f.notes.push(t); log(state, t); };

  if (kind === 'court' && target && target.party === f.party && target.id !== me.id && canAfford(state, me, COURT_COST)) {
    me.money -= COURT_COST;
    recordSpend(state, me, COURT_COST);
    const closeness = 1 - Math.abs(target.ideology - me.ideology) / 200;
    const share = target.active ? 0.04 + rand() * 0.08 : 0.15 + rand() * 0.2;
    const got = rand() < 0.35 + closeness * 0.5 ? move(state, target, me, target.delegates * share) : 0;
    note(got ? `You win over ${got} of ${target.name}'s delegates.` : `${target.name}'s delegates won't budge.`);
  } else if (kind === 'offerVP' && target && !target.uncommitted && !f.vpPromise && target.party === f.party && target.id !== me.id) {
    const behind = target.delegates < me.delegates ? 0.25 : 0;
    const chance = 0.3 + behind - Math.abs(target.ideology - me.ideology) / 250;
    if (rand() < chance) {
      f.vpPromise = target.id;
      const got = move(state, target, me, target.delegates * 0.8);
      target.active = false; target.exitReason = 'joined ticket';
      releaseStaff(state, target.id);
      state.endorsers[`c:${target.id}`] = me.id; // they're on your ticket now
      note(`${target.name} accepts your offer to join the ticket and releases ${got} delegates to you.`);
    } else note(`${target.name} turns down the vice presidency.`);
  } else if (kind === 'rules') {
    const leader = leaderOf(state, f.party, me.id);
    if (leader && rand() < 0.4) note(`Your rules challenge peels ${move(state, leader, me, leader.delegates * 0.04)} delegates from ${leader.name}.`);
    else if (!leader) { note('There is no front-runner left to fight over the rules.'); return state; }
    else note(`The rules fight fails, and ${move(state, me, leader, me.delegates * 0.02)} of your delegates defect to ${leader.name}.`);
  } else if (kind === 'callVote') {
    return finish(state);
  }

  // The leading rival works the floor too: courts a released bloc.
  const rival = leaderOf(state, f.party, me.id);
  const blocs = inParty(state, f.party).filter(c => !c.active && c.delegates > 0 && c.id !== me.id);
  if (rival && blocs.length && rand() < 0.6) {
    const bloc = blocs.reduce((a, c) => (Math.abs(c.ideology - rival.ideology) < Math.abs(a.ideology - rival.ideology) ? c : a));
    const n = move(state, bloc, rival, bloc.delegates * (0.1 + rand() * 0.15));
    if (n) note(`${rival.name} picks up ${n} of ${bloc.name}'s delegates.`);
  }

  f.round += 1;
  return f.round > FLOOR_ROUNDS ? finish(state) : state;
}

function finish(state) {
  const f = state.floor;
  state.floor = null;
  runConventionInPlace(state, f.party, null);
  if (f.vpPromise && state.nominees[f.party] === state.playerId) {
    const c = state.candidates[f.vpPromise];
    state.vp[f.party] = { id: c.id, name: c.name, home: c.home, ideology: c.ideology };
    state.awaitingVp = false;
    log(state, `${c.name} joins the ticket as promised.`);
  }
  return state;
}
