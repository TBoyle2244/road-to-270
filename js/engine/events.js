import { getElection } from '../data/index.js';
import { clone, log } from './util.js';
import { handoffInPlace } from './handoff.js';

// Who an event lands on right now.
export function eventTargets(state, ev) {
  const all = Object.values(state.candidates).filter(c => {
    if (!ev.after) return true;
    const made = state.eventChoices?.[ev.after.event]?.[c.id];
    return made !== undefined && (ev.after.choice === undefined || made === ev.after.choice);
  });
  if (ev.unlessPlayer && ev.unlessPlayer === state.playerId) return [];
  if (ev.requiresVp && !Object.values(state.vp).some(v => v && v.id === ev.requiresVp)) return [];
  const inPlay = c => (state.phase === 'general' ? state.nominees[c.party] === c.id || (c.party === 'I' && c.active) : c.active);
  if (ev.target === 'both') return all.filter(inPlay);
  if (ev.target === 'D' || ev.target === 'R') {
    if (ev.requiresVp) return all.filter(c => c.party === ev.target && state.nominees[c.party] === c.id);
    return all.filter(c => c.party === ev.target && inPlay(c));
  }
  const c = all.find(x => x.id === ev.target);
  return c && inPlay(c) ? [c] : [];
}

// Plain-language effects of an event choice, from the chooser's side.
export function effectParts(effects = {}) {
  const helps = [], hurts = [];
  const add = (v, txt) => (v > 0 ? helps : hurts).push(txt);
  if (effects.momentum) add(effects.momentum, `${effects.momentum > 0 ? '+' : ''}${effects.momentum} momentum`);
  if (effects.nationalShift) add(effects.nationalShift, `${effects.nationalShift > 0 ? '+' : ''}${effects.nationalShift} in the national polls for your party`);
  if (effects.money) add(effects.money, `${effects.money > 0 ? '+' : '-'}$${Math.abs(effects.money)}K`);
  if (effects.org) add(effects.org, `${effects.org > 0 ? '+' : ''}${effects.org} organization`);
  if (effects.noGeneralGrant === true) { helps.push('raise unlimited private money in the fall'); hurts.push('no public grant for the general election'); }
  if (effects.handoff) { helps.push('your running mate takes over with your delegates, money and staff, and a fresh start'); hurts.push('you leave the race'); }
  if (effects.noGeneralGrant === false) { helps.push('the full public grant in the fall'); hurts.push('no fundraising in the fall'); }
  return { helps, hurts };
}

// What the real people did. Rows for the player's own candidate come first.
export function realHistory(state, ev) {
  const rows = ev.real || [];
  const mine = rows.filter(r => r.who === state.playerId);
  return { mine: mine[0] || null, all: rows };
}

export function applyEffects(state, c, effects = {}, withShift = true) {
  if (effects.momentum) c.momentum += effects.momentum;
  if (effects.money) c.money += effects.money;
  if (effects.flag) (state.flags = state.flags || {})[effects.flag] = true;
  if (effects.org) c.org = Math.max(1, Math.min(100, c.org + effects.org));
  if (effects.noGeneralGrant != null) c.noGeneralGrant = effects.noGeneralGrant;
  if (effects.handoff) handoffInPlace(state, true);
  if (effects.nationalShift && withShift) {
    if (c.party === 'I') state.general.indieShift = (state.general.indieShift || 0) + effects.nationalShift;
    else state.general.shift += effects.nationalShift * (c.party === 'D' ? 1 : -1);
  }
}

const aiChoice = ev => ev.choices.reduce((best, ch, i) => {
  const f = ch.effects || {};
  const v = (f.momentum || 0) + (f.nationalShift || 0) * 2 + (f.money || 0) / 50 + (f.org || 0);
  return v > best.v ? { i, v } : best;
}, { i: 0, v: -Infinity }).i;

function remember(state, evId, cid, idx) {
  state.eventChoices = state.eventChoices || {};
  (state.eventChoices[evId] = state.eventChoices[evId] || {})[cid] = idx;
}

// Mutates state. Events dated in (prev, now] fire; ones aimed at the player wait in state.pending.
export function fireEventsInPlace(state, prev) {
  const e = getElection(state.year);
  const ordered = [...(e.events || [])].sort((a, b) => a.date.localeCompare(b.date));
  for (const ev of ordered) {
    if (state.eventsFired.includes(ev.id) || ev.date > state.date || ev.date <= prev) continue;
    if (ev.after && !state.eventsFired.includes(ev.after.event)) continue;
    state.eventsFired.push(ev.id);
    const targets = eventTargets(state, ev);
    if (!targets.length) continue;
    // A national shift lands once per party; if the player is targeted, their choice decides it.
    const shiftDone = new Set(targets.filter(c => c.id === state.playerId).map(c => c.party));
    for (const c of targets) {
      if (c.id === state.playerId) { state.pending.push(ev.id); continue; }
      const pick = aiChoice(ev);
      remember(state, ev.id, c.id, pick);
      applyEffects(state, c, ev.choices[pick].effects, !shiftDone.has(c.party));
      shiftDone.add(c.party);
    }
    if (!targets.some(c => c.id === state.playerId)) log(state, `${ev.title}.`);
  }
}

export function fireEvents(input, prev) {
  const state = clone(input);
  fireEventsInPlace(state, prev);
  return { state, pending: state.pending.map(id => getElection(state.year).events.find(x => x.id === id)) };
}

export function getEvent(year, id) {
  return getElection(year).events.find(x => x.id === id);
}

export function resolveEvent(input, eventId, choiceIndex) {
  const state = clone(input);
  const ev = getEvent(state.year, eventId);
  if (!ev || !state.pending.includes(eventId)) return state;
  const idx = ev.choices[choiceIndex] ? choiceIndex : 0;
  const choice = ev.choices[idx];
  remember(state, eventId, state.playerId, idx);
  applyEffects(state, state.candidates[state.playerId], choice.effects);
  state.pending = state.pending.filter(id => id !== eventId);
  log(state, `${ev.title}: you chose "${choice.label}".`);
  return state;
}
