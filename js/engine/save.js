import { SAVE_VERSION } from './state.js';
import { YEARS } from '../data/index.js';

const KEY = 'road-to-270-save';

export const serialize = state => JSON.stringify(state);

export function deserialize(str) {
  try {
    const s = JSON.parse(str);
    if (!s || s.version !== SAVE_VERSION || !YEARS.includes(s.year)) return null;
    if (!s.candidates || !s.candidates[s.playerId] || !s.date) return null;
    return s;
  } catch {
    return null;
  }
}

export function saveGame(state) {
  try { globalThis.localStorage?.setItem(KEY, serialize(state)); } catch { /* storage unavailable */ }
}

export function loadGame() {
  try { return deserialize(globalThis.localStorage?.getItem(KEY) ?? null); } catch { return null; }
}

export function clearSave() {
  try { globalThis.localStorage?.removeItem(KEY); } catch { /* ignore */ }
}
