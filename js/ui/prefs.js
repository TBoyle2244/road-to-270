// Player settings that last across games (not part of the save).
const KEY = 'road-to-270-prefs';
const DEFAULTS = { history: 'before' }; // history: show what really happened 'before' or 'after' you choose

export function getPrefs() {
  try { return { ...DEFAULTS, ...JSON.parse(globalThis.localStorage?.getItem(KEY) || '{}') }; } catch { return { ...DEFAULTS }; }
}
export function setPref(k, v) {
  const p = { ...getPrefs(), [k]: v };
  try { globalThis.localStorage?.setItem(KEY, JSON.stringify(p)); } catch { /* storage unavailable */ }
  return p;
}
