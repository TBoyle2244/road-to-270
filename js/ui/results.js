import { getElection } from '../data/index.js';
import { esc, fmtDate, partyName, pin, helpLink, I_COLOR, soundButtons } from './common.js';

const T_COLOR = '#d98a1c'; // a third party that carries states
import { usMap } from './board.js';
import { nightSteps } from '../engine/night.js';
import { historyDiff } from '../engine/history.js';
import { loadPrevious } from '../engine/save.js';
import { scoreOf, recordKey } from '../engine/score.js';
import { electoral } from '../engine/era.js';
import { loadRecords } from './records.js';
import { ACHIEVEMENTS } from '../engine/achievements.js';
import { DIFFICULTY } from '../engine/difficulty.js';

// Your electoral votes against what your side really won.
export function scoreCard(game) {
  const s = scoreOf(game);
  if (!s) return '';
  const e = getElection(game.year);
  const realName = s.side === 'I' ? 'Independents' : e.realNominees?.[s.side]?.name || partyName(s.side);
  const vs = s.side === 'I' ? `No independent won a single electoral vote in ${game.year}.`
    : `The real ${esc(realName)} won ${s.real}.`;
  const verdict = s.diff > 0 ? `You beat history by <b>${s.diff}</b>.` : s.diff < 0 ? `You fell <b>${-s.diff}</b> short of history.` : 'You matched history exactly.';
  const rec = loadRecords()[recordKey(game)];
  const lvl = DIFFICULTY[game.difficulty || 'normal']?.label || 'Normal';
  const best = game.scored?.newBest && game.scored.prevBest != null ? `<p class="new-best">New best as ${esc(game.candidates[game.playerId].name)} on ${lvl}! Old best: ${game.scored.prevBest}.</p>`
    : rec ? `<p class="muted">Your best as ${esc(game.candidates[game.playerId].name)} on ${lvl}: ${rec.best} electoral votes · won ${rec.wins} of ${rec.plays}.</p>` : '';
  return `<section class="card score"><h3>Your score</h3>
    <p class="score-num"><b>${s.mine}</b> electoral votes</p>
    <p>${vs} ${verdict}</p>${best}</section>`;
}

export function electionNight(game, step) {
  const e = getElection(game.year);
  const steps = nightSteps(game);
  const cur = steps[Math.min(step, steps.length - 1)];
  const revealed = {}, closeNow = [];
  const indie = game.results?.ev?.I !== undefined;
  const T = game.results?.ev?.T !== undefined ? (e.thirdParty || []).find(t => t.carries) : null;
  const ev = indie ? { D: 0, R: 0, I: 0 } : T ? { D: 0, R: 0, T: 0 } : { D: 0, R: 0 };
  const closedSoFar = new Set(steps.slice(0, Math.min(step, steps.length - 1) + 1).flatMap(s => s.closing));
  for (const st of e.states) {
    if (cur.called[st.code]) { revealed[st.code] = { winner: cur.called[st.code] }; ev[cur.called[st.code]] += st.ev; }
    else if (closedSoFar.has(st.code)) closeNow.push(st.code);
  }
  const D = game.candidates[game.nominees.D], R = game.candidates[game.nominees.R];
  const done = step >= steps.length - 1;
  return `<section class="card">
    <div class="dateline">${fmtDate(e.electionDay)} · ${cur.label}</div>
    <h1>Election night ${helpLink('general')}</h1>
    <p><b style="color:var(--dem)">${esc(D.name)} ${ev.D}</b> · <b style="color:var(--rep)">${esc(R.name)} ${ev.R}</b>${indie ? ` · <b style="color:${I_COLOR}">${esc(game.candidates[game.playerId].name)} ${ev.I}</b>` : ''}${T ? ` · <b style="color:${T_COLOR}">${esc(T.name)} ${ev.T}</b>` : ''} <span class="muted">(${electoral(game.year).toWin} to win)</span></p>
    <div class="ev-bar"><div style="width:${ev.D / electoral(game.year).total * 100}%;background:var(--dem)"></div>${indie ? `<div style="width:${ev.I / electoral(game.year).total * 100}%;background:${I_COLOR}"></div>` : ''}${T ? `<div style="width:${ev.T / electoral(game.year).total * 100}%;background:${T_COLOR}"></div>` : ''}<div style="flex:1"></div><div style="width:${ev.R / electoral(game.year).total * 100}%;background:var(--rep)"></div></div>
    ${usMap(game, 'D', { cells: Object.fromEntries(e.states.map(st => [st.code, revealed[st.code]
      ? { fill: { D: '#2f5fbf', R: '#c23b3b', I: I_COLOR, T: T_COLOR }[revealed[st.code].winner], label: st.ev, dark: true, title: st.name }
      : closeNow.includes(st.code) ? { fill: 'url(#hatch)', label: st.ev, title: `${st.name}: too close to call` } : { fill: '#e3e8f0', label: '', title: st.name }])) })}
    <p class="muted">${closeNow.length ? `Too close to call: ${closeNow.join(', ')}. ` : ''}Poll-closing times are approximate.</p>
    <div class="pad"><button class="primary" style="width:100%" data-act="${done ? 'results' : 'skip-night'}">${done ? 'See the result' : 'Skip to the end'}</button></div>
  </section>`;
}

export const nightLength = game => nightSteps(game).length;

export function resultsScreen(game, sound) {
  const e = getElection(game.year);
  const me = game.candidates[game.playerId];
  const o = game.outcome || { type: 'lost', text: '' };
  const headline = { won: 'You won the presidency', lost: 'You lost the election', 'lost-nomination': 'You lost the nomination', withdrew: 'Your campaign is over' }[o.type];
  const third = game.results?.thirdParty ? Object.entries(game.results.thirdParty).filter(([id]) => id !== 'indie').map(([id, v]) => `${esc((e.thirdParty || []).find(t => t.id === id)?.name || id)} ${v.toFixed(1)}%`).join(', ') : '';
  const indieLine = game.results?.ev?.I !== undefined ? ` You (independent): <b style="color:${I_COLOR}">${game.results.ev.I}</b> electoral votes, ${(game.results.thirdParty?.indie || 0).toFixed(1)}% of the vote.` : '';
  const carrierName = (e.thirdParty || []).find(t => t.carries)?.name;
  const tLine = game.results?.ev?.T ? ` ${esc(carrierName)}: <b style="color:${T_COLOR}">${game.results.ev.T}</b> electoral votes.` : '';
  const evLine = game.results ? `<p>Electoral votes: <b style="color:var(--dem)">${game.results.ev.D}</b> to <b style="color:var(--rep)">${game.results.ev.R}</b>.${tLine}${indieLine}${third ? ` Third parties: ${third}.` : ''}</p>` : '';
  const delLine = o.type !== 'won' && o.type !== 'lost' && me.party !== 'I' ? `<p>You finished with ${me.delegates} delegates.</p>` : '';
  return `<div class="bunting"></div><section class="card stack" style="text-align:center">
    ${pin(game, game.playerId)}
    <p class="big-result">${headline}</p>
    <p>${esc(o.text)}</p>${evLine}${delLine}
    <p class="muted">${esc(e.historicalResult || '')}</p>
  </section>
  ${scoreCard(game)}
  ${(game.achieved || []).length ? `<section class="card"><h3>Achievement${game.achieved.length > 1 ? 's' : ''} unlocked</h3>${game.achieved.map(id => ACHIEVEMENTS.find(a => a.id === id)).filter(Boolean).map(a => `<p class="new-best">🏅 ${esc(a.name)}<br><span class="muted" style="font-weight:400">${esc(a.desc)}</span></p>`).join('')}</section>` : ''}
  ${historyCard(game)}
  ${game.aftermath?.results ? `<section class="card"><h3>How the race finished without you</h3>
    <p>${partyName('D')} nominee: <b>${esc(game.candidates[game.aftermath.nominees.D]?.name || '?')}</b>. ${partyName('R')} nominee: <b>${esc(game.candidates[game.aftermath.nominees.R]?.name || '?')}</b>.</p>
    <p><b>${esc(game.candidates[game.aftermath.nominees[game.aftermath.results.winner]]?.name || '')}</b> won the presidency, ${game.aftermath.results.ev[game.aftermath.results.winner]} to ${game.aftermath.results.ev[game.aftermath.results.winner === 'D' ? 'R' : 'D']}.</p></section>` : ''}
  <section class="card"><h3>How the ${game.year} race went</h3>
    <p>${partyName('D')} nominee: <b>${esc((game.nominees.D || game.aftermath?.nominees?.D) ? game.candidates[game.nominees.D || game.aftermath.nominees.D].name : 'not decided')}</b>${game.vp.D ? ` with ${esc(game.vp.D.name)}` : ''}</p>
    <p>${partyName('R')} nominee: <b>${esc((game.nominees.R || game.aftermath?.nominees?.R) ? game.candidates[game.nominees.R || game.aftermath.nominees.R].name : 'not decided')}</b>${game.vp.R ? ` with ${esc(game.vp.R.name)}` : ''}</p>
  </section>
  <div class="pad stack">
    ${loadPrevious() && game.phase === 'results' && !game.results ? '<button style="width:100%" data-act="go-back">Go back one week and try again</button>' : ''}
    <button class="primary" style="width:100%" data-act="new">Start a new campaign</button>
    <button style="width:100%" data-act="tab" data-tab="news">Read the campaign news</button>
    ${soundButtons(sound)}
  </div>`;
}

function historyCard(game) {
  const d = historyDiff(game);
  const line = p => {
    const n = d.nominees[p];
    if (!n.game) return '';
    return `<p>${partyName(p)}: you got <b>${esc(n.game)}</b>${n.gameVp ? ` and ${esc(n.gameVp)}` : ''}. In real life: ${esc(n.real)} and ${esc(n.realVp)}.</p>`;
  };
  const flips = d.flipped.length
    ? `<p>${d.flipped.length} state${d.flipped.length === 1 ? '' : 's'} went the other way: ${d.flipped.map(f => `${esc(f.name)} (${{ D: 'Dem', R: 'Rep', I: 'you' }[f.game]})`).join(', ')}.</p>`
    : (game.results ? `<p>Every state went the way it really did in ${game.year}.</p>` : '');
  const indie = game.candidates[game.playerId]?.party === 'I' ? `<p>You ran as an independent: <b>${esc(game.candidates[game.playerId].name)}</b>${game.vp?.I ? ` with ${esc(game.vp.I.name)}` : ''}. ${esc(game.candidates[game.playerId].realNote || 'No such candidate ran in real life.')}</p>` : '';
  return `<section class="card"><h3>How history changed</h3>${indie}${line('D')}${line('R')}${flips}</section>`;
}
