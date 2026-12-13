import { SAVE_VERSION } from './state.js';
import { YEARS } from '../data/index.js';

const KEY = 'road-to-270-save';

export const serialize = state => JSON.stringify(state);

export function deserialize(str) {
  try {
    const s = JSON.parse(str);
    if (!s || s.version !== SAVE_VERSION || !YEARS.includes(s.year)) return null;
    if (!s.candidates || !s.candidates[s.playerId] || typeof s.date !== 'string' || typeof s.phase !== 'string') return null;
    for (const k of ['pending', 'log', 'contestsDone', 'debatesDone', 'eventsFired']) if (!Array.isArray(s[k])) return null;
    for (const k of ['nominees', 'vp', 'conventionsDone']) if (!s[k] || typeof s[k] !== 'object') return null;
    if (!s.general || !s.general.presence?.D || !s.general.ads?.R || typeof s.general.shift !== 'number') return null;
    for (const c of Object.values(s.candidates)) {
      if (!c || !c.ratings || typeof c.money !== 'number' || typeof c.momentum !== 'number' || !c.presence || !c.ads) return null;
    }
    return s;
  } catch {
    return null;
  }
}

export function saveGame(state) {
  try {
    const ls = globalThis.localStorage;
    const cur = ls?.getItem(KEY);
    // Keep the previous week so a player can go back once.
    if (cur) { const prev = deserialize(cur); if (prev && prev.week < state.week) ls.setItem(`${KEY}-prev`, cur); }
    ls?.setItem(KEY, serialize(state));
  } catch { /* storage unavailable */ }
}

export function loadPrevious() {
  try { return deserialize(globalThis.localStorage?.getItem(`${KEY}-prev`) ?? null); } catch { return null; }
}

export function loadGame() {
  try { return deserialize(globalThis.localStorage?.getItem(KEY) ?? null); } catch { return null; }
}

export function clearSave() {
  try { globalThis.localStorage?.removeItem(KEY); globalThis.localStorage?.removeItem(`${KEY}-prev`); } catch { /* ignore */ }
}
