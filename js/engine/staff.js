import { getElection } from '../data/index.js';
import { log, regionOf } from './util.js';
import { diff } from './difficulty.js';

export const HIRE_COST = 200;
export const WAGE = 15;

export const ROLE_LABELS = {
  manager: 'Campaign manager', press: 'Press secretary', pollster: 'Pollster',
  admaker: 'Ad maker', organizer: 'Field organizer', fundraiser: 'Finance chair',
};
export const ROLE_HELP = {
  manager: 'Organization +10 when hired',
  press: 'Bad news fades faster',
  pollster: 'Your positions land 25% harder',
  admaker: 'TV ads 30% stronger',
  organizer: 'Rallies 25% stronger',
  fundraiser: 'Fundraising 25% better',
};

export function initialStaff(e, candidates) {
  const out = {};
  for (const p of e.staff || []) out[p.id] = p.with && candidates[p.with]?.active ? p.with : null;
  return out;
}

export function initialEndorsers(e) {
  return Object.fromEntries((e.endorsers || []).map(x => [x.id, null]));
}

export function hasRole(state, cid, role) {
  const e = getElection(state.year);
  return (e.staff || []).some(p => p.role === role && state.staff?.[p.id] === cid);
}

export const staffOf = (state, cid) => (getElection(state.year).staff || []).filter(p => state.staff?.[p.id] === cid);

// Mutates state. Returns true if hired.
export function recruit(state, c, staffId) {
  const p = (getElection(state.year).staff || []).find(x => x.id === staffId);
  const floor = c.id === state.playerId ? diff(state).debtLimit : 0;
  if (!p || state.staff[staffId] !== null || hasRole(state, c.id, p.role) || c.money - HIRE_COST < floor) return false;
  state.staff[staffId] = c.id;
  c.money -= HIRE_COST;
  c.spent = (c.spent || 0) + HIRE_COST;
  if (p.role === 'manager') c.org = Math.min(99, c.org + 10);
  log(state, `${c.name} hires ${p.name.replace(' (game)', '')} as ${ROLE_LABELS[p.role].toLowerCase()}.`);
  return true;
}

export function releaseStaff(state, cid) {
  for (const id in state.staff || {}) if (state.staff[id] === cid) state.staff[id] = null;
  // Endorsers are free to back someone else once their candidate is out.
  for (const id in state.endorsers || {}) if (state.endorsers[id] === cid) state.endorsers[id] = null;
  // ...and the candidate who left can now endorse someone.
  if (state.endorsers && state.candidates[cid] && cid !== state.playerId) state.endorsers[`c:${cid}`] = null;
}

// Real endorsers from the data, plus candidates who have dropped out (id "c:<candidate>").
export function endorserList(state) {
  const list = [...(getElection(state.year).endorsers || [])];
  for (const key of Object.keys(state.endorsers || {})) {
    if (!key.startsWith('c:')) continue;
    const c = state.candidates[key.slice(2)];
    if (!c) continue;
    list.push({ id: key, name: c.name, title: `Dropped out of the race · ${c.delegates} delegates`, party: c.party, home: c.home,
      weight: 2 + Math.min(4, Math.round(c.delegates / 150)), ideology: c.ideology, real: 'A former rival', candidate: c.id });
  }
  return list;
}

export function bestEndorser(state, c) {
  const list = endorserList(state).filter(x => x.party === c.party && state.endorsers[x.id] === null);
  return list.sort((a, b) => Math.abs(a.ideology - c.ideology) - Math.abs(b.ideology - c.ideology))[0] || null;
}

// Mutates state. Returns true if the endorsement was won.
export function seekEndorsement(state, c, endorserId, rand) {
  const x = endorserId ? endorserList(state).find(y => y.id === endorserId) : bestEndorser(state, c);
  if (!x || x.party !== c.party || state.endorsers[x.id] !== null) return false;
  const poll = state.polls?.[c.party]?.national?.[c.id] ?? 10;
  const chance = Math.max(0.03, Math.min(0.6,
    0.05 + c.ratings.charisma / 400 + c.momentum / 100 + poll / 200 - Math.abs(x.ideology - c.ideology) / 250));
  if (rand() >= chance) return false;
  state.endorsers[x.id] = c.id;
  c.endorsements += 1;
  c.momentum += x.weight;
  const region = regionOf(state.year, x.home);
  c.boost[region] = (c.boost[region] || 0) + x.weight;
  if (x.candidate) {
    // A former rival's endorsement brings half of their delegates along.
    const from = state.candidates[x.candidate];
    const n = Math.floor(from.delegates / 2);
    from.delegates -= n; c.delegates += n;
    log(state, `${x.name} endorses ${c.name} and urges ${n} delegates to follow.`);
    return true;
  }
  log(state, `${x.name} endorses ${c.name}.`);
  return true;
}
