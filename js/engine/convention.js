import { getElection } from '../data/index.js';
import { clone, log, placeInfo } from './util.js';

const CENTER = { D: -30, R: 40 };

function transfer(pool, fromId, contenders, cands) {
  const n = pool[fromId];
  delete pool[fromId];
  if (!n || !contenders.length) return;
  const from = cands[fromId];
  const closest = contenders.reduce((a, b) =>
    Math.abs(cands[b].ideology - from.ideology) < Math.abs(cands[a].ideology - from.ideology) ? b : a);
  const toClosest = Math.round(n * 0.7);
  pool[closest] += toClosest;
  const rest = n - toClosest;
  const total = contenders.reduce((s, id) => s + pool[id], 0) || 1;
  let given = 0;
  contenders.forEach((id, i) => {
    const share = i === contenders.length - 1 ? rest - given : Math.round((rest * pool[id]) / total);
    pool[id] += share; given += share;
  });
}

export function aiPickVP(state, party, nomineeId) {
  const e = getElection(state.year);
  const nom = state.candidates[nomineeId];
  const score = v => {
    const st = placeInfo(state.year, v.home);
    const ticketCenter = (nom.ideology + v.ideology) / 2;
    return st.ev / (1 + Math.abs(st.lean) / 5) - Math.abs(ticketCenter - CENTER[party]) / 5 - (v.home === nom.home ? 50 : 0);
  };
  // A renominated incumbent keeps the sitting vice president (keepWith).
  const keep = e.vpShortlist[party].find(v => v.keepWith === nomineeId);
  if (keep) return keep;
  return e.vpShortlist[party].filter(v => v.name !== nom.name).sort((a, b) => score(b) - score(a))[0];
}

// Mutates state. Returns nominee id.
export function runConventionInPlace(state, party, rand) {
  const e = getElection(state.year);
  const cands = state.candidates;
  const inParty = Object.values(cands).filter(c => c.party === party);
  const pool = Object.fromEntries(inParty.map(c => [c.id, c.delegates]));
  const total = Object.values(pool).reduce((a, b) => a + b, 0);
  // Democrats needed two-thirds of the delegates until 1936 (nominationShare in the data).
  const need = e.nominationShare?.[party] ? Math.ceil(total * e.nominationShare[party]) : Math.min(e.delegatesToWin[party], Math.floor(total / 2) + 1);
  let contenders = inParty.filter(c => c.active && c.delegates > 0).map(c => c.id);
  // No one won delegates outright (1948: every Democratic delegation went uncommitted): the active candidates contend,
  // never the uncommitted bloc itself.
  if (!contenders.length) contenders = inParty.filter(c => c.active && !c.uncommitted).map(c => c.id);
  if (!contenders.length) contenders = inParty.filter(c => !c.uncommitted).sort((a, b) => b.delegates - a.delegates).slice(0, 2).map(c => c.id);

  const leader = () => contenders.reduce((a, b) =>
    pool[b] > pool[a] || (pool[b] === pool[a] && cands[b].momentum > cands[a].momentum) ? b : a);

  let ballots = 1;
  let nominee = leader();
  if (pool[nominee] < need) {
    // Ballot 2+: dropped-out candidates release their delegates, then the last-place contender each round.
    for (const c of inParty) if (!contenders.includes(c.id)) transfer(pool, c.id, contenders, cands);
    while (ballots < 10) {
      ballots += 1;
      nominee = leader();
      if (pool[nominee] >= need || contenders.length <= 2) break;
      const last = contenders.reduce((a, b) => (pool[b] < pool[a] ? b : a));
      contenders = contenders.filter(id => id !== last);
      transfer(pool, last, contenders, cands);
    }
    if (contenders.length === 2 && pool[leader()] < need) ballots = Math.max(ballots, 2);
    nominee = leader();
  }

  state.nominees[party] = nominee;
  state.conventionsDone[party] = true;
  state.convention = state.convention || {};
  state.convention[party] = { ballots, need, final: { ...pool } };
  const name = cands[nominee].name;
  log(state, `${e.parties[party]} convention: ${name} is nominated${ballots > 1 ? ` on ballot ${ballots}` : ' on the first ballot'}.`);

  if (party === state.playerParty && !state.spectator) {
    if (nominee === state.playerId) state.awaitingVp = true;
    else {
      state.phase = 'results';
      state.outcome = { type: 'lost-nomination', text: `${name} wins the ${e.parties[party]} nomination. Your campaign is over.` };
    }
  } else {
    state.vp[party] = aiPickVP(state, party, nominee);
    log(state, `${name} picks ${state.vp[party].name} as running mate.`);
  }
  return nominee;
}

export function runConvention(input, party, rand) {
  const state = clone(input);
  const nominee = runConventionInPlace(state, party, rand);
  return { state, nominee };
}

export function pickVP(input, party, vpId) {
  const state = clone(input);
  const e = getElection(state.year);
  const list = party === 'I' ? e.independent?.vpShortlist || [] : e.vpShortlist[party];
  const vp = list.find(v => v.id === vpId);
  if (!vp) return state;
  state.vp[party] = vp;
  state.awaitingVp = false;
  log(state, `${state.candidates[party === 'I' ? state.playerId : state.nominees[party]].name} picks ${vp.name} as running mate.`);
  return state;
}
