import e1976 from './elections/1976.js';
import e1980 from './elections/1980.js';

const ELECTIONS = { 1976: e1976, 1980: e1980 };

export const YEARS = Object.keys(ELECTIONS).map(Number).sort((a, b) => a - b);

export function getElection(year) {
  const e = ELECTIONS[year];
  if (!e) throw new Error(`No data for ${year}`);
  return e;
}
