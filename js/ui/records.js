// Your best scores, kept on this device.
import { addRecord } from '../engine/score.js';
import { checkAchievements, emptyProgress } from '../engine/achievements.js';

const KEY = 'road-to-270-records';
const AKEY = 'road-to-270-achievements';

export function loadProgress() {
  try { return { ...emptyProgress(), ...JSON.parse(globalThis.localStorage?.getItem(AKEY) || '{}') }; } catch { return emptyProgress(); }
}

// Checks achievements once per finished game (results or an early exit).
export function recordAchievements(game) {
  if (!game || game.achieved || game.phase !== 'results') return;
  const { progress, fresh } = checkAchievements(loadProgress(), game);
  try { globalThis.localStorage?.setItem(AKEY, JSON.stringify(progress)); } catch { /* storage unavailable */ }
  game.achieved = fresh.map(a => a.id);
}

export function loadRecords() {
  try { return JSON.parse(globalThis.localStorage?.getItem(KEY) || '{}') || {}; } catch { return {}; }
}

// Records a finished game once (the game remembers that it was scored).
export function recordGame(game) {
  if (!game?.results || game.scored) return;
  const { records, newBest, prevBest } = addRecord(loadRecords(), game);
  try { globalThis.localStorage?.setItem(KEY, JSON.stringify(records)); } catch { /* storage unavailable */ }
  game.scored = { newBest, prevBest };
}
