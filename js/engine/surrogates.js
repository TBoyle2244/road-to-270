// Surrogates: your running mate and your biggest endorsers campaign for you every week, for free.
// Each one adds rally-style presence in one state. Leave them on "auto" and they go where the race is closest
// (in the primaries: the next contest); or send each one where you want. A surrogate in their own home state counts double.
import { getElection } from '../data/index.js';
import { endorserList } from './staff.js';
import { generalMargin } from './general.js';
import { likelyNominees, indieShare, threeWay } from './independent.js';
import { isIndependent } from './finance.js';

export const SURROGATE = {
  vp: 4,          // presence per week from a running mate (a rally adds about 10)
  endorser: 1,    // presence per week per point of an endorser's weight (weights run 2 to 5)
  home: 2,        // multiplier in the surrogate's own home state
  endorsers: 2,   // how many endorsers hit the trail for you (your biggest)
};

const campaignsForNovember = (state, c) => isIndependent(c) || state.nominees?.[c.party] === c.id;

export function surrogatesOf(state, c) {
  if (!c) return [];
  const out = [];
  const vp = state.vp?.[c.party];
  if (vp && campaignsForNovember(state, c)) out.push({ id: 'vp', name: vp.name, home: vp.home, power: SURROGATE.vp, role: 'Running mate' });
  endorserList(state).filter(x => state.endorsers?.[x.id] === c.id && x.candidate !== c.id)
    .sort((a, b) => b.weight - a.weight).slice(0, SURROGATE.endorsers)
    .forEach(x => out.push({ id: x.id, name: x.name, home: x.home, power: x.weight * SURROGATE.endorser, role: 'Endorser' }));
  return out;
}

// Where "auto" sends a surrogate: the closest state that matters (November), or the next contest (primaries).
export function autoTarget(state, c, s, taken = new Set()) {
  const e = getElection(state.year);
  if (campaignsForNovember(state, c)) {
    const v = isIndependent(c) ? { ...state, nominees: likelyNominees(state) } : state;
    const gap = code => {
      const m = generalMargin(v, code);
      if (!isIndependent(c)) return Math.abs(m);
      const sh = threeWay(m, indieShare(v, code));
      return Math.max(0, Math.max(sh.D, sh.R) - sh.I);
    };
    const rows = e.states.filter(st => !taken.has(st.code))
      .map(st => ({ code: st.code, score: (gap(st.code) + 2) / st.ev / (st.code === s.home ? SURROGATE.home : 1) }));
    return rows.sort((a, b) => a.score - b.score)[0]?.code || s.home;
  }
  const next = e.calendar.find((x, i) => x.party === c.party && !state.contestsDone.includes(i) && x.date > state.date && !taken.has(x.state));
  return next?.state || s.home;
}

// Effective target for each surrogate this week.
export function surrogatePlan(state, c) {
  const picks = c.id === state.playerId ? state.surrogates || {} : {};
  const taken = new Set();
  return surrogatesOf(state, c).map(s => {
    const chosen = picks[s.id];
    const code = chosen && chosen !== 'auto' ? chosen : autoTarget(state, c, s, taken);
    taken.add(code);
    return { ...s, target: code, auto: !chosen || chosen === 'auto' };
  });
}

export function surrogateWeekInPlace(state) {
  for (const c of Object.values(state.candidates)) {
    if (!c.active) continue;
    if (state.phase === 'general' && !campaignsForNovember(state, c)) continue;
    const pool = campaignsForNovember(state, c) ? state.general.presence[c.party] : c.presence;
    if (!pool) continue;
    for (const s of surrogatePlan(state, c)) {
      pool[s.target] = (pool[s.target] || 0) + s.power * (s.target === s.home ? SURROGATE.home : 1);
    }
  }
}
