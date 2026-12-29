import { getElection } from '../data/index.js';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

export const D_COLORS = ['#2f5fbf', '#1f8a70', '#6a4fb3', '#0f7c99', '#3d6b2f', '#8a5a1f', '#4b6584', '#9b3d7a', '#226b8f', '#5c7a29', '#7d5ba6', '#2c8c99'];
export const R_COLORS = ['#c23b3b', '#d9711c', '#a3305b', '#b5651d'];

export const I_COLOR = '#7a3fa8';
export function colorOf(game, id) {
  if (String(id).startsWith('uncommitted')) return '#8a93a8';
  if (game.candidates[id]?.party === 'I') return I_COLOR;
  if (id === game.playerId && game.candidates[id].custom) return '#d4951a';
  const e = getElection(game.year);
  const c = game.candidates[id];
  const same = e.candidates.filter(x => x.party === c.party).map(x => x.id);
  const list = c.party === 'D' ? D_COLORS : R_COLORS;
  return list[Math.max(0, same.indexOf(id)) % list.length];
}

export const lastName = name => {
  if (name === 'Uncommitted delegates') return 'Uncomm.';
  const parts = String(name).replace(/".*?"\s*/g, '').trim().split(/\s+/);
  const last = parts[parts.length - 1];
  return /^(Jr\.?|III|II|IV)$/.test(last) && parts.length > 1 ? parts[parts.length - 2] : last;
};

// Shrink long names so they fit the campaign button.
export const pinFit = name => (name.length > 9 ? 'xlong xxlong' : name.length > 7 ? 'xlong' : name.length > 6 ? 'long' : '');

export function pin(game, id, size = '') {
  const c = game.candidates[id];
  const out = !c.active && game.phase !== 'general' && game.phase !== 'results';
  const name = lastName(c.name);
  return `<span class="pin ${size} ${pinFit(name)} ${out ? 'out' : ''}" style="--c:${colorOf(game, id)}" aria-hidden="true">${esc(name)}</span>`;
}

export const fmtDate = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export const fmtShort = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

export const partyName = p => (p === 'D' ? 'Democratic' : p === 'I' ? 'Independent' : 'Republican');

// Small ? that opens How to Play at one section.
export const helpLink = section => `<button class="qmark" data-act="guide" data-section="${section}" aria-label="How this works">?</button>`;

// Music and sound effects switches. on = { music, fx }
export const soundButtons = (on = { music: true, fx: true }) => `<div class="years diff">${[['music', 'Music'], ['fx', 'Sound effects']]
  .map(([k, l]) => `<button data-act="sound" data-which="${k}" class="${on[k] ? 'on' : ''}" aria-pressed="${on[k]}">${l} ${on[k] ? 'on' : 'off'}</button>`).join('')}</div>`;
