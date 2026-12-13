// When the player's run ends early, play the rest of the race out with the computer so the end screen can say who won.
import { clone } from './util.js';
import { advanceWeek } from './turn.js';
import { resolveEvent } from './events.js';
import { simulateDebate } from './debatePlay.js';
import { rng } from './rng.js';

export function simulateRest(input) {
  let s = clone(input);
  s.spectator = true;
  s.phase = s.nominees.D && s.nominees.R && s.phase === 'results' && s.results ? 'results' : (s.contestsDone.length ? 'primaries' : 'invisible');
  if (input.results) return { nominees: input.nominees, vp: input.vp, results: input.results };
  s.outcome = null; s.pending = []; s.pendingDebate = null; s.awaitingVp = false; s.floor = null;
  const me = s.candidates[s.playerId];
  me.active = false;
  for (let i = 0; i < 120 && s.phase !== 'results'; i++) {
    if (s.pending.length) { s = resolveEvent(s, s.pending[0], 0); continue; }
    if (s.pendingDebate != null) { s = simulateDebate(s, rng(s.seed + i)); continue; }
    s = advanceWeek(s, []);
  }
  return { nominees: s.nominees, vp: s.vp, results: s.results, winner: s.results?.winner };
}
