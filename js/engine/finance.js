// Each election's real campaign-finance rules, in game money.
import { getElection } from '../data/index.js';
import { diff } from './difficulty.js';

export function finance(state) {
  const r = getElection(state.year).rules || {};
  const scale = r.moneyScale ?? 1;
  const p = r.primary || {}, g = r.general || {};
  const frozen = p.matchingFrozen && state.date >= p.matchingFrozen[0] && state.date < p.matchingFrozen[1];
  return {
    scale,
    matchingOn: !!p.matching && state.date >= (p.matchingStart || '0000') && !frozen,
    matchingFrozen: !!frozen,
    matchingRate: p.matchingRate || 0,
    primaryLimit: p.spendingLimit ? Math.round(p.spendingLimit * scale) : Infinity,
    generalGrant: g.publicGrant ? Math.round(g.publicGrant * scale) : 0,
    privateGeneral: g.privateFundraising !== false,
    carryOver: g.carryOver !== false,
  };
}

// Candidates who turned down federal matching money (e.g. John Connally in 1980) get no match
// and are not bound by the primary spending limit.
export const optedOut = (state, c) => !!c?.noMatching;
export const primaryLimitFor = (state, c) => (optedOut(state, c) ? Infinity : finance(state).primaryLimit);

// A nominee who turned down the general-election grant (Obama in 2008) raises private money all fall, with no cap.
export const privateGeneralFor = (state, c) => finance(state).privateGeneral || !!c?.noGeneralGrant;

// Is this candidate running a general-election campaign right now?
export const inGeneral = (state, c) => state.phase === 'general' && state.nominees[c.party] === c.id;
// Independents get no public money and no primary spending limit; they raise private money all year.
export const isIndependent = c => c?.party === 'I';

// Can the candidate spend this much? Player may go into debt in the primaries (difficulty limit);
// nominees on public money can't spend past their grant; primary spending is capped by law.
export function canAfford(state, c, amount) {
  if (amount <= 0) return true;
  const f = finance(state);
  if (isIndependent(c)) return c.money - amount >= (c.id === state.playerId ? diff(state).debtLimit : 0);
  if (inGeneral(state, c)) return c.money - amount >= (privateGeneralFor(state, c) && c.id === state.playerId ? diff(state).debtLimit : 0);
  if ((c.primarySpent || 0) + amount > primaryLimitFor(state, c)) return false;
  const floor = c.id === state.playerId ? diff(state).debtLimit : 0;
  return c.money - amount >= floor;
}

// Record spending against the primary limit (general spending is covered by the grant).
export function recordSpend(state, c, amount) {
  c.spent = (c.spent || 0) + amount;
  if (!inGeneral(state, c) && !isIndependent(c)) c.primarySpent = (c.primarySpent || 0) + amount;
}
