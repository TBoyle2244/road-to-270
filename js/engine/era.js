// Things that change with the era: how many electoral votes it takes to win, and how campaigns reached voters.
import { getElection } from '../data/index.js';

const cache = {};
// Total electoral votes, the number needed to win, and the tie line, from the year's own states.
export function electoral(year) {
  if (!cache[year]) {
    const total = getElection(year).states.reduce((a, s) => a + s.ev, 0);
    cache[year] = { total, toWin: Math.floor(total / 2) + 1, half: total / 2 };
  }
  return cache[year];
}

// How campaigns bought ads: 'tv' (from 1952), 'radio' (1924–48) or 'print' (before radio).
export const adMedium = year => getElection(year).rules?.adMedium || 'tv';

// Rewrites TV wording on screen for years before television. Longest phrases first.
const WORDS = {
  radio: [['National TV address', 'National radio address'], ['National TV', 'National radio'], ['Nat. TV', 'Nat. radio'],
    ['TV ads', 'radio ads'], ['TV time', 'radio time'], ['Negative TV', 'Negative radio ads'], ['national TV', 'national radio'], ['TV', 'radio']],
  print: [['National TV address', 'Whistle-stop tour'], ['National TV', 'Whistle-stop tour'], ['Nat. TV', 'Whistle-stop'],
    ['TV ads', 'newspaper ads'], ['TV time', 'newspaper space'], ['Negative TV', 'Negative newspaper ads'], ['national TV addresses', 'whistle-stop tours'],
    ['national TV', 'whistle-stop'], ['TV', 'newspaper']],
};
export function eraText(text, year) {
  const list = WORDS[adMedium(year)];
  if (!list || !text) return text;
  // Only touch text between tags, never attributes or markup.
  return text.replace(/>([^<]+)</g, (m, t) => '>' + list.reduce((s, [a, b]) => s.replace(new RegExp(`\\b${a.replace(/\./g, '\\.')}(?![a-z])`, 'g'), b), t) + '<');
}
