import { getElection } from '../data/index.js';
import { generalMargin } from '../engine/general.js';
import { colorOf, esc } from './common.js';

// Tile-grid US map: [code, row, col]
export const TILES = [
  ['AK', 0, 0], ['ME', 0, 10],
  ['WI', 1, 5], ['VT', 1, 9], ['NH', 1, 10],
  ['WA', 2, 0], ['ID', 2, 1], ['MT', 2, 2], ['ND', 2, 3], ['MN', 2, 4], ['IL', 2, 5], ['MI', 2, 6], ['NY', 2, 8], ['MA', 2, 9],
  ['OR', 3, 0], ['NV', 3, 1], ['WY', 3, 2], ['SD', 3, 3], ['IA', 3, 4], ['IN', 3, 5], ['OH', 3, 6], ['PA', 3, 7], ['NJ', 3, 8], ['CT', 3, 9], ['RI', 3, 10],
  ['CA', 4, 0], ['UT', 4, 1], ['CO', 4, 2], ['NE', 4, 3], ['MO', 4, 4], ['KY', 4, 5], ['WV', 4, 6], ['VA', 4, 7], ['MD', 4, 8], ['DE', 4, 9],
  ['AZ', 5, 1], ['NM', 5, 2], ['KS', 5, 3], ['AR', 5, 4], ['TN', 5, 5], ['NC', 5, 6], ['SC', 5, 7], ['DC', 5, 8],
  ['OK', 6, 3], ['LA', 6, 4], ['MS', 6, 5], ['AL', 6, 6], ['GA', 6, 7],
  ['HI', 7, 0], ['TX', 7, 3], ['FL', 7, 8],
];

// Shade from a Democratic margin: solid past 10 points, lighter when close.
export function marginColor(m) {
  const a = Math.min(1, 0.25 + Math.abs(m) / 13);
  const rgb = m >= 0 ? '47,95,191' : '194,59,59';
  return `rgba(${rgb},${a.toFixed(2)})`;
}

function grid(cells) {
  const byPos = {};
  for (const [code, r, c] of TILES) byPos[`${r},${c}`] = code;
  let html = '<div class="map" role="img" aria-label="Map of the United States">';
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 11; c++) {
      const code = byPos[`${r},${c}`];
      if (!code) { html += '<span></span>'; continue; }
      const cell = cells[code] || {};
      html += `<button class="tile ${cell.light ? 'light' : ''} ${cell.cls || ''}" style="background:${cell.bg || '#c9d1e2'}" data-act="tile" data-code="${code}" title="${esc(cell.title || code)}">${code}</button>`;
    }
  }
  return html + '</div>';
}

// Primary season: who won each state's contest for one party.
export function primaryMap(game, party) {
  const e = getElection(game.year);
  const cells = {};
  e.calendar.forEach((ct, i) => {
    if (ct.party !== party) return;
    const r = game.contestResults?.[i];
    if (r) cells[ct.state] = { bg: colorOf(game, r.winner), title: `${ct.state}: ${game.candidates[r.winner].name}` };
    else cells[ct.state] = { bg: '#dde3ee', light: true, title: `${ct.state}: ${ct.date}` };
  });
  return grid(cells);
}

export function generalMap(game, revealed = null, tooClose = []) {
  const e = getElection(game.year);
  const cells = {};
  for (const st of e.states) {
    if (revealed) {
      const r = revealed[st.code];
      cells[st.code] = r ? { bg: r.winner === 'D' ? '#2f5fbf' : '#c23b3b', title: st.name } : tooClose.includes(st.code) ? { bg: '#dde3ee', light: true, cls: 'close', title: `${st.name}: too close to call` } : { bg: '#dde3ee', light: true };
    } else {
      const m = generalMargin(game, st.code);
      cells[st.code] = { bg: marginColor(m), light: Math.abs(m) < 3, title: `${st.name}: ${m >= 0 ? 'D' : 'R'}+${Math.abs(m).toFixed(1)}` };
    }
  }
  return grid(cells);
}
