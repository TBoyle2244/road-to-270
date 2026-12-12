import { getElection } from '../data/index.js';

export const clone = s => JSON.parse(JSON.stringify(s));

export function addDays(iso, n) {
  const d = new Date(iso + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function daysBetween(a, b) {
  return Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / 86400000);
}

const TERRITORIES = { PR: 'Puerto Rico', GU: 'Guam', VI: 'Virgin Islands' };

// Info for a state or territory code. Territories have no region or EV.
export function placeInfo(year, code) {
  const st = getElection(year).states.find(s => s.code === code);
  if (st) return st;
  return { code, name: TERRITORIES[code] || code, ev: 0, lean: 0, region: null };
}

export function regionOf(year, code) {
  return placeInfo(year, code).region;
}

export const activeIn = (state, party) =>
  Object.values(state.candidates).filter(c => c.party === party && c.active);

export function log(state, text) {
  state.log.push({ date: state.date, text });
  if (state.log.length > 300) state.log.splice(0, state.log.length - 300);
}

export const money = k => (k >= 1000 ? `$${(k / 1000).toFixed(1)}M` : `$${Math.round(k)}K`);
