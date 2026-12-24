import e1940 from './elections/1940.js';
import e1944 from './elections/1944.js';
import e1948 from './elections/1948.js';
import e1952 from './elections/1952.js';
import e1956 from './elections/1956.js';
import e1960 from './elections/1960.js';
import e1964 from './elections/1964.js';
import e1968 from './elections/1968.js';
import e1972 from './elections/1972.js';
import e1976 from './elections/1976.js';
import e1980 from './elections/1980.js';
import e1984 from './elections/1984.js';
import e1988 from './elections/1988.js';
import e1992 from './elections/1992.js';
import e1996 from './elections/1996.js';
import e2000 from './elections/2000.js';
import e2004 from './elections/2004.js';
import e2008 from './elections/2008.js';
import e2012 from './elections/2012.js';
import e2016 from './elections/2016.js';
import e2020 from './elections/2020.js';
import e2024 from './elections/2024.js';

const ELECTIONS = { 1940: e1940, 1944: e1944, 1948: e1948, 1952: e1952, 1956: e1956, 1960: e1960, 1964: e1964, 1968: e1968, 1972: e1972, 1976: e1976, 1980: e1980, 1984: e1984, 1988: e1988, 1992: e1992, 1996: e1996, 2000: e2000, 2004: e2004, 2008: e2008, 2012: e2012, 2016: e2016, 2020: e2020, 2024: e2024 };

export const YEARS = Object.keys(ELECTIONS).map(Number).sort((a, b) => a - b);

export function getElection(year) {
  const e = ELECTIONS[year];
  if (!e) throw new Error(`No data for ${year}`);
  return e;
}
