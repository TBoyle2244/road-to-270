// Score against history: your electoral votes compared with what your side really won that year.
import { getElection } from '../data/index.js';

// Electoral votes a side really won (by the game's state map; independents really won none).
export function realEV(year, side) {
  const e = getElection(year);
  // The real count when faithless or unpledged electors split a state the game counts whole.
  if (e.realElectoral?.[side] != null) return e.realElectoral[side];
  return e.states.filter(s => e.realWinners?.[s.code] === side).reduce((a, s) => a + s.ev, 0);
}

export function scoreOf(game) {
  if (!game?.results?.ev) return null;
  const me = game.candidates[game.playerId];
  const side = me.party;
  const mine = game.results.ev[side] || 0;
  const real = side === 'I' ? 0 : realEV(game.year, side);
  return { mine, real, diff: mine - real, won: game.outcome?.type === 'won', side };
}

// One record per year, candidate and difficulty.
export const recordKey = game => `${game.year}|${game.playerId === 'custom' || !getElection(game.year).candidates.some(c => c.id === game.playerId) && !(getElection(game.year).independent?.candidates || []).some(c => c.id === game.playerId) ? `custom:${game.candidates[game.playerId].name}` : game.playerId}|${game.difficulty || 'normal'}`;

// Fold a finished game into a records object (pure: returns the new records and what changed).
export function addRecord(records, game) {
  const s = scoreOf(game);
  if (!s) return { records, entry: null, newBest: false };
  const key = recordKey(game);
  const old = records[key];
  const newBest = !old || s.mine > old.best;
  const entry = {
    year: game.year, name: game.candidates[game.playerId].name, party: s.side, difficulty: game.difficulty || 'normal',
    best: newBest ? s.mine : old.best, real: s.real, plays: (old?.plays || 0) + 1, wins: (old?.wins || 0) + (s.won ? 1 : 0),
  };
  return { records: { ...records, [key]: entry }, entry, newBest, prevBest: old?.best ?? null };
}
