import { getElection, YEARS } from '../data/index.js';
import { esc, partyName, lastName, D_COLORS, R_COLORS, helpLink, pinFit, soundButtons } from './common.js';
import { DIFFICULTY } from '../engine/difficulty.js';
import { getPrefs } from './prefs.js';
import { loadRecords, loadProgress } from './records.js';
import { ACHIEVEMENTS } from '../engine/achievements.js';
import ODDS from '../data/odds.js';
import { VERSION } from '../version.js';

export const CUSTOM_POINTS = 240;
const RATING_LABELS = { money: 'Fundraising', charisma: 'Charisma', organization: 'Organization', debate: 'Debating' };

export function defaultSetup() {
  return { year: YEARS[0], party: null, pick: null, difficulty: 'normal',
    custom: { name: '', home: 'TX', ideology: 0, ratings: { money: 60, charisma: 60, organization: 60, debate: 60 } } };
}

export const pointsLeft = custom => CUSTOM_POINTS - Object.values(custom.ratings).reduce((a, b) => a + Number(b), 0);

// Goals across all your campaigns.
function achievementsCard() {
  const p = loadProgress();
  const n = Object.keys(p.unlocked).length;
  return `<details class="card achievements"><summary><h2>Achievements <span class="muted">${n} of ${ACHIEVEMENTS.length}</span></h2></summary>
    <ul class="records">${ACHIEVEMENTS.map(a => { const pr = a.progress?.(p); const got = !!p.unlocked[a.id];
      return `<li class="${got ? 'got' : ''}">${got ? '🏅' : '○'} <b>${esc(a.name)}</b> <span class="muted">${esc(a.desc)}${pr && !got ? ` (${pr.have} of ${pr.of})` : ''}</span></li>`; }).join('')}</ul></details>`;
}

// How often history repeats when the computer plays everyone.
export function oddsLine(year) {
  const o = ODDS[year];
  if (!o) return '';
  const e = getElection(year);
  const who = e.realNominees?.[o.realWinner]?.name || partyName(o.realWinner);
  return `<p class="odds">History odds: when the computer plays every candidate, ${esc(who)}'s party wins <b>${o.repeat}%</b> of the time, and both real nominees win their nominations ${o.nominees}% of the time.</p>`;
}

// Your best results on this device, newest year first.
function recordsCard() {
  const rows = Object.values(loadRecords()).sort((a, b) => b.year - a.year || b.best - a.best);
  if (!rows.length) return '';
  return `<section class="card stack"><h2>Your records</h2>
    <ul class="records">${rows.slice(0, 12).map(r => `<li><b>${r.year}</b> ${esc(r.name)} · ${esc(DIFFICULTY[r.difficulty]?.label || r.difficulty)} · best ${r.best} EV <span class="muted">(${r.best - r.real >= 0 ? '+' : ''}${r.best - r.real} vs history) · won ${r.wins} of ${r.plays}</span></li>`).join('')}</ul></section>`;
}

export function renderSetup(app, hasSave) {
  const su = app.setup;
  const e = getElection(su.year);
  const yearBtns = YEARS.map(y => `<button data-act="year" data-year="${y}" class="${y === su.year ? 'on' : ''}" aria-pressed="${y === su.year}">${y}</button>`).join('');
  const colors = { D: D_COLORS, R: R_COLORS };

  let field = '';
  if (su.party) {
    const list = su.party === 'I' ? (e.independent?.candidates || []) : e.candidates.filter(c => c.party === su.party);
    if (su.party === 'I') colors.I = ['#7a3fa8'];
    field = `<section class="card stack">
      <h2>Who are you running as? ${helpLink(su.party === 'I' ? 'independent' : 'polls')}</h2>
      ${su.party === 'I' ? '<p class="muted">No party, no primaries, no public money. You campaign for November all year, get your name on each state\'s ballot, and try to win states three ways.</p>' : ''}
      <div class="field">
        ${list.map((c, i) => `<button class="badge-pick" data-act="pick" data-id="${c.id}" aria-pressed="${su.pick === c.id}">
          <span class="pin ${pinFit(lastName(c.name))}" style="--c:${colors[su.party][i % colors[su.party].length]}">${esc(lastName(c.name))}</span>${esc(c.name)}</button>`).join('')}
        <button class="badge-pick" data-act="pick" data-id="custom" aria-pressed="${su.pick === 'custom'}">
          <span class="pin" style="--c:#d4951a">You</span>Create your own</button>
      </div>
      ${su.pick && su.pick !== 'custom' ? pickedInfo(e, su.pick, su.party) : ''}
      ${su.pick === 'custom' ? customForm(e, su.custom) : ''}
    </section>`;
  }

  const canStart = su.party && su.pick && (su.pick !== 'custom' || (su.custom.name.trim() && pointsLeft(su.custom) >= 0));
  return `<div class="bunting"></div>
  <header class="title">
    <h1>Road to 270</h1>
    <p>Run for president against the real candidates of a real election year, from the first handshake in Iowa to election night.</p>
    <div class="choice-row">${hasSave ? '<button class="primary" data-act="continue">Continue saved campaign</button>' : ''}<button data-act="guide">How to play</button></div>
  </header>
  <section class="card stack">
    <h2>Pick an election</h2>
    <div class="years">${yearBtns}</div>
    <p class="muted">Every election from ${YEARS[0]} to ${YEARS[YEARS.length - 1]}.</p>
    <p>${esc(e.blurb)}</p>
    ${oddsLine(su.year)}
  </section>
  <section class="card stack">
    <h2>Pick a party</h2>
    <div class="choice-row">
      <button class="dem ${su.party === 'D' ? 'on' : ''}" data-act="party" data-party="D" aria-pressed="${su.party === 'D'}">Democratic</button>
      <button class="rep ${su.party === 'R' ? 'on' : ''}" data-act="party" data-party="R" aria-pressed="${su.party === 'R'}">Republican</button>
      ${e.independent ? `<button class="ind ${su.party === 'I' ? 'on' : ''}" data-act="party" data-party="I" aria-pressed="${su.party === 'I'}">Independent</button>` : ''}
    </div>
  </section>
  ${field}
  ${recordsCard()}
  ${achievementsCard()}
  <section class="card stack">
    <h2>Pick a difficulty ${helpLink('difficulty')}</h2>
    <div class="years diff">${Object.entries(DIFFICULTY).map(([k, d]) => `<button data-act="difficulty" data-level="${k}" class="${su.difficulty === k ? 'on' : ''}" aria-pressed="${su.difficulty === k}">${d.label}</button>`).join('')}</div>
    <p>${esc(DIFFICULTY[su.difficulty].blurb)}</p>
  </section>
  <section class="card stack">
    <h2>Real history in events ${helpLink('events')}</h2>
    <div class="years diff">${[['before', 'Before I choose'], ['after', 'After I choose']].map(([k, l]) => `<button data-act="history-pref" data-mode="${k}" class="${getPrefs().history === k ? 'on' : ''}" aria-pressed="${getPrefs().history === k}">${l}</button>`).join('')}</div>
    <p>${getPrefs().history === 'after' ? 'You decide first, then see what the real candidate did. Better for a real test.' : 'Each event shows what the real candidate did before you pick. Better for learning the history.'}</p>
  </section>
  <section class="card stack"><h2>Sound</h2>${soundButtons(app.sound)}</section>
  <div class="pad"><button class="primary" style="width:100%" data-act="start" ${canStart ? '' : 'disabled'}>${su.party ? `Start the ${partyName(su.party)} campaign` : 'Start the campaign'}</button></div>
  <footer class="version">
    <span>Version ${VERSION}</span>
    <button data-act="check-update">Check for updates</button>
    ${app.update ? `<p class="update ${app.update.newer ? 'newer' : ''}">${esc(app.update.text)}${app.update.newer ? ' <button class="primary" data-act="do-update">Update now</button>' : ''}</p>` : ''}
  </footer>`;
}

function pickedInfo(e, id, party) {
  const c = (party === 'I' ? e.independent?.candidates || [] : e.candidates).find(x => x.id === id);
  if (!c) return '';
  const late = c.entryDate ? ` Historically entered the race on ${c.entryDate}; as the player you start now.` : '';
  return `<div><h3>${esc(c.name)}</h3><p class="muted">${esc(c.title)}.${late}</p>${c.blurb ? `<p>${esc(c.blurb)}</p>` : ''}
    ${party === 'I' ? `<p class="muted">${esc(c.strengths || 'Strengths: famous and well liked, so he starts with real support everywhere. Weaknesses: no organization, no party, no ballot access yet, and no debate experience.')}</p>` : ''}
    <div class="ratings">${Object.entries(RATING_LABELS).map(([k, l]) => `<span>${l}</span><b>${c.ratings[k]}</b>`).join('')}</div></div>`;
}

function customForm(e, cu) {
  const left = pointsLeft(cu);
  const states = [...e.states].sort((a, b) => a.name.localeCompare(b.name));
  return `<div class="stack">
    <label>Your name<input data-in="name" value="${esc(cu.name)}" maxlength="40" autocomplete="off" placeholder="e.g. Pat Morgan"></label>
    <label>Home state<select data-in="home">${states.map(s => `<option value="${s.code}" ${s.code === cu.home ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label>
    <label>Where you stand: <b>${ideologyWord(cu.ideology)}</b>
      <input type="range" min="-100" max="100" step="5" data-in="ideology" value="${cu.ideology}" aria-label="Ideology, liberal to conservative"></label>
    <p class="muted">Spread ${CUSTOM_POINTS} points across your skills (10 to 95 each). <b style="color:${left < 0 ? 'var(--rep)' : 'inherit'}">${left} left.</b></p>
    <div class="ratings">${Object.entries(RATING_LABELS).map(([k, l]) => `
      <label for="r-${k}">${l}</label><b>${cu.ratings[k]}</b>
      <input id="r-${k}" style="grid-column:1/3" type="range" min="10" max="95" step="5" data-in="rating" data-key="${k}" value="${cu.ratings[k]}">`).join('')}</div>
  </div>`;
}

export function ideologyWord(v) {
  v = Number(v);
  if (v <= -60) return 'Liberal';
  if (v <= -20) return 'Center-left';
  if (v < 20) return 'Moderate';
  if (v < 60) return 'Center-right';
  return 'Conservative';
}
