import { newGame, ACTIONS_PER_WEEK } from './engine/state.js';
import { getElection } from './data/index.js';
import { advanceWeek, phaseCheck } from './engine/turn.js';
import { resolveEvent } from './engine/events.js';
import { pickVP } from './engine/convention.js';
import { floorMove } from './engine/floor.js';
import { simulateDebate, startDebate, answerDebate } from './engine/debatePlay.js';
import { rng } from './engine/rng.js';
import { updatePolls } from './engine/polls.js';
import { NEEDS_TARGET, planSlots, projectedMoney } from './engine/actions.js';
import { planWeek } from './engine/advisor.js';
import { diff } from './engine/difficulty.js';
import { simulateRest } from './engine/spectate.js';
import { getEvent } from './engine/events.js';
import { CRISIS_WEEKS } from './engine/primaries.js';
import { saveGame, loadGame, clearSave, loadPrevious } from './engine/save.js';
import { getPrefs, setPref } from './ui/prefs.js';
import { renderSetup, defaultSetup } from './ui/setup.js';
import { guideScreen } from './ui/guide.js';
import { renderGame } from './ui/campaign.js';
import { stateSheet } from './ui/board.js';
import { summarySheet } from './ui/summary.js';
import { debateSheet, floorSheet, eventSheet, vpSheet, targetSheet, withdrawSheet, hireSheet, endorseSheet, revealSheet, ballotSheet } from './ui/event-modal.js';
import { electionNight, resultsScreen, nightLength } from './ui/results.js';
import { recordGame, recordAchievements } from './ui/records.js';
import { eraText } from './engine/era.js';
import { surrogateSheet } from './ui/event-modal.js';

const app = { screen: 'setup', setup: defaultSetup(), game: null, queue: [], tab: 'campaign', mapParty: null, sheet: null, night: 0 };
const root = document.getElementById('app');
const modal = document.getElementById('modal');
let nightTimer = null;

import { VERSION } from './version.js';
import { createSound } from './sound/kit.js';
import { SONGS, FX, ACTION_SOUND, phoneFor, nightCue } from './sound/sounds.js';
import { soundButtons, soundText } from './ui/common.js';
import { nightSteps } from './engine/night.js';
import { electoral } from './engine/era.js';

const sound = createSound({ key: 'road-to-270', songs: SONGS, fx: FX });
app.sound = sound.on;
const theme = g => ((g?.year || app.setup.year) < 1960 ? 'swing' : 'trail');

// Background music for the screen you are on
function playMusic(g) {
  if (app.screen === 'guide') return;
  if (app.screen === 'night') sound.music(app.night >= nightLength(g) - 1 ? endMusic(g) : 'night');
  else if (g?.phase === 'results') sound.music(endMusic(g));
  else if (g && app.screen === 'game') sound.music(['office', theme(g)]);
  else sound.music(theme(g));
}
const endMusic = g => [g.outcome?.type === 'won' ? 'win' : 'lose', 'office'];

// Another event is waiting right after the one just answered: ring again, softly
function ringAgain() {
  const g = app.game;
  if (!app.reveal && !app.summary && g.pending.length) setTimeout(() => { if (app.game === g) sound.sfx(phoneFor(g.year), 0); }, 350);
}
const OPENS = new Set(['tab', 'state', 'sheet', 'guide', 'guide-close', 'surr-pick', 'mapParty', 'results', 'summary-ok']);
// The sound for what a tap just did: b = before, app = after
function tapSound(act, b) {
  const g = app.game;
  if (app.queue.length > b.queued) return sound.sfx(ACTION_SOUND[app.queue.at(-1).action] || 'plan', 0.4);
  if (act === 'unqueue' || (app.flash && !app.flash.ok)) return sound.sfx('undo');
  if (act === 'start') return sound.sfx('rally', 0.7);
  if (act === 'vp') return sound.sfx('rally', 0.5);
  // a floor move that ends in the running mate pick has its gavel in the 'convention' sound
  if (act === 'floor') return g.awaitingVp && !g.floor ? undefined : sound.sfx('gavel');
  if (act === 'end-week' && g !== b.game) return weekSound(b.game, g);
  if (act === 'summary-ok' && g?.pending.length) return sound.sfx(phoneFor(g.year));
  if (act === 'choose' || act === 'reveal-ok') ringAgain();
  const debate = g?.liveDebate?.result;
  if (debate && !b.debate) return sound.sfx(debate.winner === g.playerId ? 'rally' : 'applause', 0.6);
  if (act === 'choose' || act === 'debate') return sound.sfx('plan');
  sound.sfx(OPENS.has(act) ? 'open' : 'tap');
}
// The week ends; a moment later you hear how your primaries went
function weekSound(prev, next) {
  sound.sfx('week');
  const e = getElection(next.year);
  const mine = next.contestsDone.filter(i => !prev.contestsDone.includes(i) && e.calendar[i].party === next.playerParty && next.contestResults[i]);
  if (!mine.length || next.phase === 'results') return;
  const won = mine.filter(i => next.contestResults[i].winner === next.playerId).length;
  setTimeout(() => sound.sfx(won ? 'rally' : 'groan', 0.4 + 0.6 * won / mine.length), 1100);
}

const newer = (a, b) => {
  const x = a.split('.').map(Number), y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
  return false;
};

// Ask the server which version is live; tell the player if theirs is older.
async function checkUpdate(manual) {
  try {
    const res = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
    const { version } = await res.json();
    if (newer(version, VERSION)) app.update = { newer: true, latest: version, text: `Version ${version} is available. You have ${VERSION}.` };
    else if (manual) app.update = { newer: false, text: `You're on the latest version (${VERSION}).` };
  } catch {
    if (manual) app.update = { newer: false, text: "Couldn't check for updates. You may be offline." };
  }
  if (app.screen === 'setup') render();
}

// Throw away the old saved copy of the game and load the new version fresh.
async function installUpdate(latest) {
  app.update = { newer: false, text: 'Updating…' };
  render();
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) { await reg.update(); reg.waiting?.postMessage('skipWaiting'); }
    const keys = (await caches?.keys?.()) || [];
    await Promise.all(keys.filter(k => k.startsWith('road-to-270-')).map(k => caches.delete(k)));
  } catch { /* fall through to reload */ }
  location.replace(`${location.pathname}?v=${latest || Date.now()}`);
}

// Save a copy of the game on the device so it opens offline.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

function render() {
  const g = app.game;
  const yr = app.screen === 'setup' ? app.setup?.year : g?.year || app.setup?.year;
  const era = html => (yr ? eraText(html, yr) : html);
  if (app.screen === 'guide') root.innerHTML = era(guideScreen(!!g, app.guideFocus, g?.year || app.setup?.year, sound.on));
  else if (app.screen === 'setup') root.innerHTML = renderSetup(app, !!loadGame());
  else if (app.screen === 'night') {
    // The switches sit above the part that redraws, so a tap on them is never lost
    if (!document.getElementById('night-body')) root.innerHTML = `<div class="bunting"></div><div class="sound-row">${soundButtons(sound.on)}</div><div id="night-body"></div>`;
    document.getElementById('night-body').innerHTML = era(electionNight(g, app.night));
  }
  else if (app.screen === 'results' && app.tab !== 'news') root.innerHTML = era(resultsScreen(g, sound.on));
  else root.innerHTML = era(renderGame(app));

  // Modal priority: things the game is waiting on first.
  let sheet = '';
  if (g && app.screen === 'game') {
    if (app.summary) sheet = summarySheet(app.summary, g);
    else if (app.reveal) sheet = revealSheet(g, app.reveal.id, app.reveal.i);
    else if (g.pending.length) sheet = eventSheet(g, g.pending[0], getPrefs().history);
    else if (g.pendingDebate != null || g.liveDebate) sheet = debateSheet(g);
    else if (g.floor) sheet = floorSheet(g);
    else if (g.awaitingVp) sheet = vpSheet(g);
    else if (app.sheet) sheet = { state: () => stateSheet(g, app.sheet.code, queueLoc(), ACTIONS_PER_WEEK - planSlots(g, g.candidates[g.playerId], app.queue), app.queue), target: () => targetSheet(g, app.sheet.action, app.queue), hire: () => hireSheet(g, app.queue), endorse: () => endorseSheet(g, app.queue), ballot: () => ballotSheet(g, app.queue, ACTIONS_PER_WEEK - planSlots(g, g.candidates[g.playerId], app.queue)), foldwarn: () => foldSheet(g, app.sheet.after), surrogate: () => surrogateSheet(g, app.sheet.id) }[app.sheet.kind]?.() || withdrawSheet();
  }
  if (app.flash) {
    const f = typeof app.flash === 'string' ? { text: app.flash } : app.flash;
    root.insertAdjacentHTML('afterbegin', `<div class="flash ${f.ok ? 'ok' : ''}" role="status">${f.text.replace(/</g, '&lt;')}</div>`);
    app.flash = null;
  }
  playMusic(g);
  // Every sheet gets the sound switches at the bottom
  const html = sheet && (g ? eraText(sheet, g.year) : sheet).replace(/<\/div>\s*$/, `<div class="sheet-sound">${soundButtons(sound.on)}</div></div>`);
  modal.innerHTML = html;
  modal.hidden = !sheet;
  if (sheet) modal.querySelector('button')?.focus();
  conventionSound(g);
  chime(g);
}

// Gavel and crowd, once, when the floor fight or the running mate pick first appears
function conventionSound(g) {
  if (!g?.floor && !g?.awaitingVp) { app.convention = null; return; }
  const shown = app.screen === 'game' && !app.summary && !app.reveal && !g.pending.length && g.pendingDebate == null && !g.liveDebate;
  const which = g.floor ? 'floor' : 'vp';
  if (!shown || app.convention === which) return;
  app.convention = which;
  sound.sfx('convention');
}

// New achievements, once, the first time the results show. Waits for the ending cheer to finish.
function chime(g) {
  if (app.screen !== 'results' || !g?.chime) return;
  delete g.chime;
  saveGame(g);
  const wait = Math.max(1200, app.endingUntil ? app.endingUntil + 200 - performance.now() : 0);
  setTimeout(() => { if (app.game === g) sound.sfx('achieve'); }, wait);
}

// The sound for going from one step of election night to another (from = null: nothing shown yet)
const ENDINGS = { cheer: 2400, softGroan: 1200, rollCheer: 3100, rollGroan: 2100 };
function nightSound(from, to, wait = 0) {
  const g = app.game;
  const steps = nightSteps(g);
  const ev = Object.fromEntries(getElection(g.year).states.map(s => [s.code, s.ev]));
  const last = steps.length - 1;
  const cue = nightCue(from == null ? null : steps[from], steps[Math.min(to, last)], { side: g.playerParty, toWin: electoral(g.year).toWin, evOf: code => ev[code], won: g.outcome?.type === 'won' });
  if (ENDINGS[cue.name]) app.endingUntil = performance.now() + wait + ENDINGS[cue.name];
  // after the redraw, so a change of music does not undo the dip under a long sound
  setTimeout(() => { if (app.game === g && app.screen !== 'setup') sound.sfx(cue.name, cue.size); }, wait);
}

function foldSheet(g, after) {
  const me = g.candidates[g.playerId];
  const limit = diff(g).debtLimit;
  const fold = me.crisis === 1;
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="fw-title">
    <h2 id="fw-title">${fold ? 'This week will end your campaign' : 'You are about to go too deep into debt'}</h2>
    <p>Ending this week leaves you at about <b>-$${Math.round(-after)}K</b>, past your -$${-limit}K limit.</p>
    <p>${fold ? 'You are in the last week of your money crisis. If you end it this far in debt, the campaign folds.' : `That starts a money crisis: your senior staff quit, you lose momentum and organization, and you have ${CRISIS_WEEKS} weeks to get back above -$${-limit}K or the campaign folds.`}</p>
    <button class="opt primary" data-act="close">Go back and change my plans<small>Tip: Raise money costs nothing, and cutting an ad buy saves $150K</small></button>
    <button class="opt" data-act="end-week" data-confirmed="1">End the week anyway</button></div>`;
}

function afterTurn() {
  const g0 = app.game;
  if (g0.phase === 'results' && !g0.results && !g0.aftermath) {
    try { g0.aftermath = simulateRest(g0); } catch { /* the end screen still works without it */ }
  }
  if (g0.results) recordGame(g0);
  const first = !g0.achieved;
  recordAchievements(g0);
  if (first && g0.achieved?.length) g0.chime = true;
  saveGame(app.game);
  const g = app.game;
  if (g.phase === 'results') {
    if (g.results) startNight();
    else app.screen = 'results';
  }
  render();
}

function startNight() {
  app.screen = 'night';
  app.night = 0;
  clearInterval(nightTimer);
  app.endingUntil = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // straight to the end: wait for the week sound before the ending
  if (reduce) { app.night = nightLength(app.game); nightSound(null, app.night, 1100); return; }
  nightTimer = setInterval(() => {
    if (app.screen !== 'night') return; // the count waits while How to Play is open
    const before = app.night; app.night += 1;
    if (app.night >= nightLength(app.game) - 1) clearInterval(nightTimer);
    render();
    nightSound(before, app.night);
  }, 1300);
}

function queueLoc() {
  let loc = app.game.candidates[app.game.playerId].location;
  for (const q of app.queue) if (q.action === 'campaignState') loc = q.target;
  return loc;
}

function queueAction(action, target) {
  const next = [...app.queue, target ? { action, target } : { action }];
  const me = app.game.candidates[app.game.playerId];
  if (planSlots(app.game, me, next) > ACTIONS_PER_WEEK) { app.flash = 'Not enough actions left this week for that trip.'; return; }
  app.queue = next;
}

const handlers = {
  'plan-week': () => {
    if (app.screen !== 'game' || app.game.phase === 'results') return;
    const picks = planWeek(app.game, app.queue);
    if (!picks.length) { app.flash = 'Your campaign manager has nothing sensible to add this week.'; return; }
    app.queue = [...app.queue, ...picks];
    app.tab = 'campaign'; // the reasons are under the map
    scrollTo(0, 0);
    render();
    // On a short screen or with long reasons, scroll just enough to clear the tray, keeping the map.
    const card = root.querySelector('.plan-card')?.getBoundingClientRect();
    const tray = root.querySelector('.tray')?.getBoundingClientRect();
    const head = root.querySelector('.masthead')?.getBoundingClientRect();
    if (card && tray && card.bottom > tray.top) scrollBy(0, Math.min(card.bottom - tray.top + 6, card.top - (head?.bottom || 0)));
    return true;
  },
  year: d => { app.setup.year = Number(d.year); app.setup.pick = null; },
  party: d => { app.setup.party = d.party; app.setup.pick = null; },
  pick: d => { app.setup.pick = d.id; },
  difficulty: d => { app.setup.difficulty = d.level; },
  'history-pref': d => { setPref('history', d.mode); },
  'check-update': () => { checkUpdate(true); return true; },
  'do-update': () => { installUpdate(app.update?.latest); return true; },
  continue: () => {
    app.game = loadGame();
    if (!app.game) { clearSave(); return; }
    try { renderGame({ ...app, tab: 'campaign' }); } catch { clearSave(); app.game = null; return; }
    app.queue = []; app.tab = 'campaign';
    app.screen = app.game.phase === 'results' ? 'results' : 'game';
  },
  start: () => {
    const su = app.setup;
    const opts = { year: su.year, party: su.party };
    opts.difficulty = su.difficulty;
    if (su.pick === 'custom') opts.custom = { ...su.custom, ratings: { ...su.custom.ratings } };
    else opts.playerId = su.pick;
    app.game = updatePolls(newGame(opts));
    app.queue = []; app.tab = 'campaign'; app.screen = 'game';
    saveGame(app.game);
    scrollTo(0, 0);
  },
  tab: d => { app.tab = d.tab; if (app.game?.phase === 'results' && d.tab !== 'news') app.screen = 'results'; else if (app.game?.phase === 'results') app.screen = 'game'; },
  mapParty: d => { app.mapParty = d.party; },
  action: d => {
    if (NEEDS_TARGET.has(d.action)) app.sheet = { kind: 'target', action: d.action };
    else queueAction(d.action);
  },
  target: d => { queueAction(d.action, d.code); app.sheet = null; },
  qissue: d => { queueAction(d.action, d.target); },
  qsheet: d => {
    const before = app.queue.length;
    queueAction(d.action, d.target);
    if (app.queue.length > before && d.action === 'recruit') {
      const p = (getElection(app.game.year).staff || []).find(x => x.id === d.target);
      app.flash = { ok: true, text: `${p.name.replace(' (game)', '')} will join your team when you end the week.` };
    }
    app.sheet = null;
  },
  sheet: d => { app.sheet = { kind: d.kind }; },
  'surr-pick': d => { app.sheet = { kind: 'surrogate', id: d.id }; },
  'surr-set': d => { app.game.surrogates = { ...(app.game.surrogates || {}), [d.id]: d.code }; saveGame(app.game); app.sheet = null; },
  state: d => {
    if (app.screen !== 'game' || app.game.phase === 'results') return;
    app.sheet = { kind: 'state', code: d.code };
  },
  'summary-ok': () => { app.summary = null; },
  guide: d => {
    if (app.screen !== 'guide') { app.back = app.screen; app.backScroll = scrollY; }
    app.screen = 'guide'; app.guideFocus = d.section || null;
    render();
    const el = app.guideFocus && document.getElementById(`g-${app.guideFocus}`);
    if (el) el.scrollIntoView({ block: 'start' }); else scrollTo(0, 0);
    return true;
  },
  'guide-close': () => { app.screen = app.back || 'setup'; render(); scrollTo(0, app.backScroll || 0); return true; },
  unqueue: d => { app.queue.splice(Number(d.i), 1); },
  close: () => { app.sheet = null; },
  'withdraw-ask': () => { app.sheet = { kind: 'withdraw' }; },
  withdraw: () => { app.sheet = null; app.queue = []; app.game = advanceWeek(app.game, [{ action: 'withdraw' }]); afterTurn(); return true; },
  'end-week': d => {
    if (app.game.pending.length || app.game.awaitingVp || app.game.floor || app.game.pendingDebate != null || app.game.liveDebate) return;
    const me = app.game.candidates[app.game.playerId];
    const after = projectedMoney(app.game, me, app.queue);
    if (!d.confirmed && after < diff(app.game).debtLimit && !app.game.nominees[me.party]) { app.sheet = { kind: 'foldwarn', after }; return; }
    app.sheet = null;
    const prev = app.game;
    app.game = advanceWeek(app.game, app.queue);
    app.queue = [];
    if (app.game.phase !== 'results') app.summary = prev;
    afterTurn();
    return true;
  },
  choose: d => {
    const ev = getEvent(app.game.year, d.id);
    app.game = resolveEvent(app.game, d.id, Number(d.i)); saveGame(app.game);
    if (getPrefs().history === 'after' && ev && !ev.game && ev.real?.length) app.reveal = { id: d.id, i: Number(d.i) };
  },
  'reveal-ok': () => { app.reveal = null; },
  sound: d => {
    sound.toggle(d.which);
    if (d.which === 'fx') sound.sfx('plan');
    // update every switch where it is, so nothing redraws or loses its place
    for (const b of document.querySelectorAll('[data-act=sound]')) {
      const on = sound.on[b.dataset.which];
      b.setAttribute('aria-pressed', on);
      if (!b.classList.contains('snd')) { b.classList.toggle('on', on); b.textContent = soundText(b.dataset.which, on); }
    }
    return true;
  },
  'history-mode': d => { setPref('history', d.mode); },
  debate: d => {
    const r = rng(app.game.seed, app.game.rngState);
    if (d.kind === 'play') app.game = startDebate(app.game, r);
    else if (d.kind === 'answer') app.game = answerDebate(app.game, Number(d.i), r);
    else {
      const idx = app.game.pendingDebate;
      app.game = simulateDebate(app.game, r);
      app.game.liveDebate = { idx, simulated: true, result: { winner: app.game.lastDebate?.winner } };
    }
    app.game.rngState = r.getState();
    saveGame(app.game);
  },
  'debate-done': () => { app.game.liveDebate = null; saveGame(app.game); },
  floor: d => {
    const r = rng(app.game.seed, app.game.rngState);
    app.game = floorMove(app.game, d.kind, d.id || null, r);
    app.game.rngState = r.getState();
    phaseCheck(app.game);
    afterTurn();
    return true;
  },
  vp: d => { app.game = pickVP(app.game, app.game.playerParty, d.id); phaseCheck(app.game); saveGame(app.game); },
  'skip-night': () => { clearInterval(nightTimer); const from = app.night; app.night = nightLength(app.game); nightSound(from, app.night); },
  results: () => { app.screen = 'results'; app.tab = 'campaign'; scrollTo(0, 0); },
  'go-back': () => { const p = loadPrevious(); if (!p) return; app.game = p; app.queue = []; app.tab = 'campaign'; app.screen = 'game'; app.summary = null; saveGame(p); scrollTo(0, 0); },
  new: () => { clearSave(); app.game = null; app.setup = defaultSetup(); app.screen = 'setup'; app.tab = 'campaign'; scrollTo(0, 0); },
};

document.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]');
  if (!el || el.disabled) return;
  if (el === modal) return;
  const h = handlers[el.dataset.act];
  if (!h) return;
  const before = { queued: app.queue.length, game: app.game, debate: app.game?.liveDebate?.result };
  const handled = h(el.dataset);
  if (el.dataset.act !== 'sound') tapSound(el.dataset.act, before);
  if (!handled) render();
});

// Tap outside a sheet closes optional sheets (never events or the VP pick).
modal.addEventListener('click', ev => {
  if (ev.target === modal && app.sheet) { app.sheet = null; render(); }
});

document.addEventListener('input', ev => {
  const el = ev.target;
  const cu = app.setup.custom;
  if (!el.dataset.in) return;
  if (el.dataset.in === 'name') { cu.name = el.value; const b = root.querySelector('[data-act=start]'); if (b) b.disabled = !cu.name.trim(); return; }
  if (el.dataset.in === 'home') cu.home = el.value;
  if (el.dataset.in === 'ideology') cu.ideology = Number(el.value);
  if (el.dataset.in === 'rating') cu.ratings[el.dataset.key] = Number(el.value);
  const y = scrollY;
  render();
  root.querySelector(`[data-in="${el.dataset.in}"]${el.dataset.key ? `[data-key="${el.dataset.key}"]` : ''}`)?.focus();
  scrollTo(0, y);
});

document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape' && app.sheet) { app.sheet = null; render(); }
});

render();
checkUpdate(false);
