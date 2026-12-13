import { getElection } from '../data/index.js';

// How this game's race differed from what really happened.
export function historyDiff(game) {
  const e = getElection(game.year);
  if (game.aftermath && !game.results) game = { ...game, nominees: game.aftermath.nominees, vp: game.aftermath.vp, results: game.aftermath.results };
  const nominees = {};
  for (const p of ['D', 'R']) {
    const real = e.realNominees?.[p];
    const mine = game.nominees[p] ? game.candidates[game.nominees[p]].name : null;
    nominees[p] = { real: real?.name, game: mine, changed: !!mine && mine !== real?.name, realVp: real?.vp, gameVp: game.vp?.[p]?.name || null };
  }
  const flipped = [];
  if (game.results && e.realWinners) {
    for (const st of e.states) {
      const w = game.results.results[st.code]?.winner;
      if (w && w !== e.realWinners[st.code]) flipped.push({ code: st.code, name: st.name, real: e.realWinners[st.code], game: w });
    }
  }
  return { nominees, flipped };
}
