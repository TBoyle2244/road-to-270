import e1976 from './elections/1976.js';

const ELECTIONS = { 1976: e1976 };

export const YEARS = Object.keys(ELECTIONS).map(Number).sort((a, b) => a - b);

export function getElection(year) {
  const e = ELECTIONS[year];
  if (!e) throw new Error(`No data for ${year}`);
  return e;
}
