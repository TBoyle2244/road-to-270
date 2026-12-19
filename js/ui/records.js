// Your best scores, kept on this device.
import { addRecord } from '../engine/score.js';

const KEY = 'road-to-270-records';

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
