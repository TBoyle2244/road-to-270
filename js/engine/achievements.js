// Achievements: goals across all your campaigns. Pure: takes a finished game and the saved progress,
// returns the new progress and what was unlocked.
import { getElection, YEARS } from '../data/index.js';
import { scoreOf } from './score.js';
import { historyDiff } from './history.js';

// Every celebrity you can run as (independents who never really ran).
export const celebrities = () => YEARS.flatMap(y => (getElection(y).independent?.candidates || [])
  .filter(c => !/\(ran in \d{4}\)/.test(c.title)).map(c => `${y}:${c.id}`));

const realSideWon = (year, side) => {
  const e = getElection(year);
  const ev = p => e.states.filter(s => e.realWinners?.[s.code] === p).reduce((a, s) => a + s.ev, 0);
  return ev(side) > ev(side === 'D' ? 'R' : 'D');
};

export const ACHIEVEMENTS = [
  { id: 'first', name: 'First term', desc: 'Win the presidency.', test: (g, s) => s?.won },
  { id: 'beat', name: 'Rewrite history', desc: 'Win more electoral votes than your side really did.', test: (g, s) => s && s.diff > 0 },
  { id: 'upset', name: 'Upset', desc: 'Win for the party that really lost that year.', test: (g, s) => s?.won && s.side !== 'I' && !realSideWon(g.year, s.side) },
  { id: 'landslide', name: 'Landslide', desc: 'Win 400 or more electoral votes.', test: (g, s) => s?.won && s.mine >= 400 },
  { id: 'forty', name: 'Coast to coast', desc: 'Carry 40 or more states.', test: g => g.results && Object.values(g.results.results).filter(r => r.winner === g.candidates[g.playerId].party).length >= 40 },
  { id: 'darkhorse', name: 'Dark horse', desc: 'Win a nomination as someone who really lost it.', test: g => {
    const me = g.candidates[g.playerId]; const real = getElection(g.year).realNominees?.[me.party];
    return me.party !== 'I' && g.nominees?.[me.party] === me.id && real && real.name !== me.name; } },
  { id: 'replay', name: 'History repeats', desc: 'Finish an election where every state goes the way it really did.', test: g => g.results && historyDiff(g).flipped.length === 0 },
  { id: 'third', name: 'Third way', desc: 'Win as an independent.', test: (g, s) => s?.won && s.side === 'I' },
  { id: 'hard', name: 'Against the odds', desc: 'Win on Hard.', test: (g, s) => s?.won && g.difficulty === 'hard' },
  { id: 'stars', name: 'Star power', desc: 'Win as every celebrity.', progress: p => ({ have: (p.celebWins || []).length, of: celebrities().length }) },
  { id: 'travel', name: 'Time traveler', desc: 'Finish a campaign in every election year.', progress: p => ({ have: (p.years || []).length, of: YEARS.length }) },
];

export const emptyProgress = () => ({ unlocked: {}, years: [], celebWins: [] });

export function checkAchievements(progress, game, date = game.date) {
  const p = { unlocked: { ...(progress?.unlocked || {}) }, years: [...(progress?.years || [])], celebWins: [...(progress?.celebWins || [])] };
  const s = scoreOf(game);
  const finished = !!game.results || !!game.outcome;
  if (finished && !p.years.includes(game.year)) p.years.push(game.year);
  const celeb = `${game.year}:${game.playerId}`;
  if (s?.won && celebrities().includes(celeb) && !p.celebWins.includes(celeb)) p.celebWins.push(celeb);
  const fresh = [];
  for (const a of ACHIEVEMENTS) {
    if (p.unlocked[a.id]) continue;
    const ok = a.progress ? (({ have, of }) => have >= of)(a.progress(p)) : !!a.test(game, s);
    if (ok) { p.unlocked[a.id] = date; fresh.push(a); }
  }
  return { progress: p, fresh };
}
