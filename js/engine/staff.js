import { getElection } from '../data/index.js';
import { log, regionOf } from './util.js';
import { canAfford, recordSpend } from './finance.js';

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

// Full description of each job, for the hire screen and the guide. Numbers are for a 3-star hire; effects scale with stars.
export const ROLE_DETAIL = {
  manager: { what: 'Runs the whole operation. Organization +10 the moment they are hired (more for a better manager).',
    helps: 'A bigger organization lifts your support a little in every state, forever.',
    hurts: 'More organization also costs more to run each week (on top of the wage).' },
  press: { what: 'Handles the reporters. When your momentum is negative, it recovers faster each week.',
    helps: 'Bounce back sooner from lost primaries, flip-flops and bad news. Improves your team\'s debate advice.',
    hurts: 'Does nothing while things are going well.' },
  pollster: { what: 'Tells you what voters want. Your issue positions count 25% more.',
    helps: 'Big boost if your positions are popular. Greatly improves your team\'s debate advice.',
    hurts: 'Unpopular positions also hurt 25% more.' },
  admaker: { what: 'Makes your TV ads. Ads are 30% stronger.',
    helps: 'Best if you plan to buy lots of ads in big or far-away states.',
    hurts: 'Worthless if you don\'t run ads.' },
  organizer: { what: 'Runs your rallies on the ground. Rallies are 25% stronger.',
    helps: 'Best for candidates who travel and rally a lot.',
    hurts: 'Doesn\'t help ads, fundraising or debates.' },
  fundraiser: { what: 'Works the donors. Every fundraiser raises 25% more.',
    helps: 'Pays for itself quickly if you fundraise most weeks.',
    hurts: 'Only helps on weeks you actually fundraise.' },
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

// The person holding a job for a candidate (or undefined).
export const holder = (state, cid, role) => (getElection(state.year).staff || []).find(p => p.role === role && state.staff?.[p.id] === cid);

// How strong a job's effect is: 0 if empty, skill/3 otherwise (3 stars = the base effect).
export const roleFactor = (state, cid, role) => { const h = holder(state, cid, role); return h ? (h.skill || 3) / 3 : 0; };

export const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);

// Free people who are better than whoever holds that job now (or fill an empty job).
export function upgrades(state, cid) {
  const out = [];
  for (const role of Object.keys(ROLE_LABELS)) {
    const current = holder(state, cid, role);
    if (!current) continue;
    const best = (getElection(state.year).staff || []).filter(p => p.role === role && state.staff[p.id] === null && (p.skill || 3) > (current.skill || 3))
      .sort((a, b) => b.skill - a.skill)[0];
    if (best) out.push({ role, current, person: best });
  }
  return out;
}

export const staffOf = (state, cid) => (getElection(state.year).staff || []).filter(p => state.staff?.[p.id] === cid);

// Mutates state. Returns true if hired.
export function recruit(state, c, staffId) {
  const p = (getElection(state.year).staff || []).find(x => x.id === staffId);
  if (!p || state.staff[staffId] !== null || !canAfford(state, c, HIRE_COST)) return false;
  const current = holder(state, c.id, p.role);
  if (current && (current.skill || 3) >= (p.skill || 3)) return false; // only replace with someone better
  if (current) state.staff[current.id] = null;
  state.staff[staffId] = c.id;
  c.money -= HIRE_COST;
  recordSpend(state, c, HIRE_COST);
  if (p.role === 'manager') {
    const gain = Math.round(10 * (p.skill || 3) / 3) - (current ? Math.round(10 * (current.skill || 3) / 3) : 0);
    c.org = Math.min(100, c.org + Math.max(0, gain));
  }
  const name = p.name.replace(' (game)', '');
  log(state, current ? `${c.name} replaces ${current.name.replace(' (game)', '')} with ${name} as ${ROLE_LABELS[p.role].toLowerCase()}.`
    : `${c.name} hires ${name} as ${ROLE_LABELS[p.role].toLowerCase()}.`);
  return true;
}

export function releaseStaff(state, cid, { keepEndorsers = false } = {}) {
  for (const id in state.staff || {}) if (state.staff[id] === cid) state.staff[id] = null;
  if (keepEndorsers) return;
  // Endorsers are free to back someone else once their candidate is out.
  for (const id in state.endorsers || {}) if (state.endorsers[id] === cid) state.endorsers[id] = null;
  // ...and the candidate who left can now endorse someone.
  if (state.endorsers && state.candidates[cid] && !state.candidates[cid].uncommitted && cid !== state.playerId) state.endorsers[`c:${cid}`] = null;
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
// What an endorsement does for a candidate: momentum now, a regional lift, delegates from a former rival,
// and baggage: backers far from the center cost a little with November's swing voters nationwide.
export const ENDORSE_BAGGAGE = 0.3;
export function endorsementEffects(state, c, x) {
  const region = regionOf(state.year, x.home);
  return {
    momentum: x.weight, region, regionBoost: x.weight, generalRegion: x.weight * 0.5,
    delegates: x.candidate ? Math.floor((state.candidates[x.candidate]?.delegates || 0) / 2) : 0,
    baggage: Math.round(Math.max(0, Math.abs(x.ideology) - 50) / 50 * x.weight * ENDORSE_BAGGAGE * 10) / 10,
  };
}
export function endorsementChance(state, c, x) {
  const poll = state.polls?.[c.party]?.national?.[c.id] ?? 10;
  return Math.max(0.03, Math.min(0.6, 0.05 + c.ratings.charisma / 400 + c.momentum / 100 + poll / 200 - Math.abs(x.ideology - c.ideology) / 250));
}

export function seekEndorsement(state, c, endorserId, rand) {
  const x = endorserId ? endorserList(state).find(y => y.id === endorserId) : bestEndorser(state, c);
  if (!x || x.party !== c.party || state.endorsers[x.id] !== null) return false;
  if (rand() >= endorsementChance(state, c, x)) return false;
  state.endorsers[x.id] = c.id;
  c.endorsements += 1;
  c.momentum += x.weight;
  const region = regionOf(state.year, x.home);
  c.boost[region] = (c.boost[region] || 0) + x.weight;
  c.baggage = (c.baggage || 0) + endorsementEffects(state, c, x).baggage;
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
