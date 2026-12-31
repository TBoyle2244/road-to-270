// The main game board: candidate chips, real-shape state map, week ribbon, round action buttons.
import { getElection } from '../data/index.js';
import { STATES } from './us-paths.js';
import { generalMargin } from '../engine/general.js';
import { money, placeInfo } from '../engine/util.js';
import { COST, budgetLeft, actionCost, attackTarget, backlashOf } from '../engine/actions.js';
import { HIRE_COST, staffOf, upgrades } from '../engine/staff.js';
import { LIMITS } from '../engine/limits.js';
import { finance, inGeneral, privateGeneralFor } from '../engine/finance.js';
import { diff } from '../engine/difficulty.js';
import { esc, pin, colorOf, fmtShort, partyName, helpLink } from './common.js';
import { marginColor } from './map.js';
import { surrogatePlan } from '../engine/surrogates.js';
import { isIndie, likelyNominees, indieShare, threeWay, leaderOf, onBallot, ballotDeadline, petitionCost, nationalIndie } from '../engine/independent.js';
import { thirdPartyShare } from '../engine/general.js';
import { issueRanking } from '../engine/issues.js';

// Running as an independent: the map always shows November, against each party's likely nominee.
export const indieView = g => ({ ...g, nominees: likelyNominees(g) });
export function indieStateShares(g, code) {
  const v = g.nominees.D && g.nominees.R ? g : indieView(g);
  return threeWay(generalMargin(v, code), indieShare(v, code), thirdPartyShare(v, code));
}
export function indieRace(g) {
  const e = getElection(g.year);
  const ev = { D: 0, R: 0, I: 0 }, pct = { D: 0, R: 0, I: 0 };
  let w = 0;
  for (const st of e.states) {
    const sh = indieStateShares(g, st.code);
    ev[leaderOf(sh)] += st.ev;
    for (const p of ['D', 'R', 'I']) pct[p] += sh[p] * st.ev;
    w += st.ev;
  }
  for (const p in pct) pct[p] /= w;
  return { ev, pct };
}

// Between your convention and the other party's: who you're waiting on and who leads that race.
export function waitingFor(game) {
  const me = game.candidates[game.playerId];
  if (game.phase === 'general' || game.phase === 'results' || game.nominees[me.party] !== me.id) return null;
  const party = me.party === 'D' ? 'R' : 'D';
  if (game.nominees[party]) return null;
  const field = Object.values(game.candidates).filter(c => c.party === party && !c.uncommitted && (c.active || c.delegates > 0))
    .sort((a, b) => b.delegates - a.delegates);
  return { party, date: getElection(game.year).conventions[party], leader: field[0]?.id, field };
}

// For drawing: while waiting, treat the other party's delegate leader as your likely opponent.
export function viewState(game) {
  if (isIndie(game) && (!game.nominees.D || !game.nominees.R)) return indieView(game);
  const w = waitingFor(game);
  if (!w || !w.leader) return game;
  return { ...game, nominees: { ...game.nominees, [w.party]: w.leader } };
}

// Small Northeast states get labels in a column on the right with leader lines.
const CALLOUTS = ['VT', 'NH', 'MA', 'RI', 'CT', 'NJ', 'DE', 'MD', 'DC'];

export function projectedEV(game) {
  if (isIndie(game)) return indieRace(game).ev;
  const e = getElection(game.year);
  const ev = { D: 0, R: 0 };
  for (const st of e.states) ev[generalMargin(game, st.code) >= 0 ? 'D' : 'R'] += st.ev;
  return ev;
}

function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}

// Fill and label for each state, by phase.
function stateCells(game, party) {
  const e = getElection(game.year);
  const cells = {};
  if (isIndie(game)) {
    const closed = game.date >= ballotDeadline(game);
    for (const st of e.states) {
      const sh = indieStateShares(game, st.code);
      const lead = leaderOf(sh);
      const sorted = [sh.D, sh.R, sh.I].sort((a, b) => b - a);
      const gap = sorted[0] - sorted[1];
      const color = lead === 'I' ? '#7a3fa8' : lead === 'D' ? '#2f5fbf' : '#c23b3b';
      const off = !onBallot(game, st.code);
      cells[st.code] = { fill: hexA(color, Math.min(0.95, 0.3 + gap / 20)), label: st.ev, dark: gap >= 6, hatch: off && !closed,
        title: `${st.name}: you ${sh.I.toFixed(0)}%, D ${sh.D.toFixed(0)}%, R ${sh.R.toFixed(0)}%${off ? (closed ? ' · not on the ballot (write-in)' : ' · not on the ballot yet') : ''}` };
    }
    return cells;
  }
  const general = game.phase === 'general' || game.phase === 'results' || !!waitingFor(game);
  game = viewState(game);
  if (general && game.nominees.D && game.nominees.R) {
    for (const st of e.states) {
      const m = generalMargin(game, st.code);
      cells[st.code] = { fill: marginColor(m), label: st.ev, dark: Math.abs(m) >= 6, title: `${st.name}: ${m >= 0 ? 'D' : 'R'}+${Math.abs(m).toFixed(1)}` };
    }
    return cells;
  }
  // Primary season: winner's color where the party has voted; current poll leader (pale) where it hasn't.
  const byState = {};
  e.calendar.forEach((c, i) => { if (c.party === party) byState[c.state] = { c, i }; });
  for (const st of e.states) {
    const hit = byState[st.code];
    if (!hit) { cells[st.code] = { fill: '#f4f6f9', label: '', title: st.name }; continue; }
    const res = game.contestResults?.[hit.i];
    if (res) {
      cells[st.code] = { fill: colorOf(game, res.winner), label: hit.c.delegates, dark: true, title: `${st.name}: won by ${game.candidates[res.winner].name}` };
    } else {
      const polls = game.polls?.[party]?.states?.[st.code] || {};
      const lead = Object.entries(polls).sort((a, b) => b[1] - a[1])[0];
      cells[st.code] = { fill: lead ? hexA(colorOf(game, lead[0]), 0.45) : '#eef1f6', label: hit.c.delegates, title: `${st.name}: votes ${fmtShort(hit.c.date)}${lead ? `, ${game.candidates[lead[0]].name} leads` : ''}` };
    }
  }
  return cells;
}

export function usMap(game, party, opts = {}) {
  const cells = opts.cells || stateCells(game, party);
  const me = game.candidates[game.playerId];
  let shapes = '', labels = '', callouts = '';
  const inYear = new Set(getElection(game.year).states.map(s => s.code));
  for (const [code, s] of Object.entries(STATES)) {
    if (!inYear.has(code)) {
      if (code !== 'DC') shapes += `<path d="${s.d}" class="st none"><title>${code}: not a state in ${game.year}</title></path>`;
      continue;
    }
    const cell = cells[code] || {};
    const here = me.location === code && !opts.cells;
    shapes += `<path d="${s.d}" fill="${cell.fill || '#eef1f6'}" class="st${cell.hatch ? ' hatch' : ''}${here ? ' here' : ''}" data-act="state" data-code="${code}"><title>${esc(cell.title || code)}</title></path>`;
    if (CALLOUTS.includes(code)) continue;
    if (cell.label !== '' && cell.label !== undefined && s.a > 700) {
      labels += `<g class="evl" pointer-events="none"><circle cx="${s.c[0]}" cy="${s.c[1]}" r="13" class="${cell.dark ? 'dk' : ''}"/><text x="${s.c[0]}" y="${s.c[1] + 4.5}">${cell.label}</text></g>`;
    }
  }
  CALLOUTS.filter(code => inYear.has(code)).forEach((code, i) => {
    const s = STATES[code], cell = cells[code] || {};
    const y = 150 + i * 34, x = 1000;
    callouts += `<line x1="${s.c[0]}" y1="${s.c[1]}" x2="${x - 16}" y2="${y}" class="lead"/>
      <g data-act="state" data-code="${code}" class="co"><rect x="${x - 16}" y="${y - 13}" width="58" height="26" rx="6" fill="${cell.fill || '#eef1f6'}"/>
      <text x="${x + 13}" y="${y + 5}" class="${cell.dark ? 'lt' : ''}">${code}${cell.label !== '' && cell.label !== undefined ? ` ${cell.label}` : ''}</text></g>`;
  });
  const pinHere = !opts.cells && STATES[me.location]
    ? `<g pointer-events="none" class="you"><circle cx="${STATES[me.location].c[0]}" cy="${STATES[me.location].c[1] - 24}" r="9" fill="${colorOf(game, me.id)}" stroke="#fff" stroke-width="3"/></g>` : '';
  return `<svg class="usmap" viewBox="0 0 1060 610" role="img" aria-label="Map of the United States. Tap a state."><defs><pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#e3e8f0"/><rect width="5" height="10" fill="#c7cfdd"/></pattern></defs>${shapes}${labels}${callouts}${pinHere}</svg>`;
}

function chip(game, id, big, sub) {
  const c = game.candidates[id];
  return `<div class="chip" style="--c:${colorOf(game, id)}">${pin(game, id, 'md')}<div class="chip-box"><b>${big}</b><span>${sub}</span></div></div>`;
}

function chips(game) {
  const e = getElection(game.year);
  const me = game.candidates[game.playerId];
  if (isIndie(game)) {
    const v = viewState(game);
    const r = indieRace(game);
    return chip(game, me.id, r.ev.I, `electors · ${r.pct.I.toFixed(0)}% · ${money(me.money)}`)
      + ['D', 'R'].filter(p => v.nominees[p]).map(p => chip(v, v.nominees[p], r.ev[p], `electors · ${r.pct[p].toFixed(0)}%${game.nominees[p] ? '' : ' · likely nominee'}`)).join('');
  }
  const w = waitingFor(game);
  if (w && w.leader) {
    const v = viewState(game);
    const ev = projectedEV(v);
    const them = w.party;
    return chip(v, me.id, ev[me.party], `electors · ${money(me.money)}`)
      + chip(v, w.leader, ev[them], 'electors · likely opponent');
  }
  if ((game.phase === 'general' || game.phase === 'results') && game.nominees.D && game.nominees.R) {
    const ev = projectedEV(game);
    return ['D', 'R'].map(p => chip(game, game.nominees[p], ev[p], `electors · ${money(game.candidates[game.nominees[p]].money)}`)).join('');
  }
  const party = game.playerParty;
  const field = Object.values(game.candidates).filter(c => c.party === party && c.active && c.id !== me.id)
    .sort((a, b) => b.delegates - a.delegates || (game.polls?.[party]?.national?.[b.id] || 0) - (game.polls?.[party]?.national?.[a.id] || 0)).slice(0, 2);
  const nat = id => (game.polls?.[party]?.national?.[id] ?? 0).toFixed(0);
  const sub = () => (game.contestsDone.length ? 'delegates' : 'national poll');
  const big = id => (game.contestsDone.length ? game.candidates[id].delegates : `${nat(id)}%`);
  return chip(game, me.id, big(me.id), `${sub()} · ${money(me.money)}`) + field.map(c => chip(game, c.id, big(c.id), sub())).join('')
    + (game.contestsDone.length ? `<div class="need">${e.delegatesToWin[party]} to win</div>` : '');
}

const ROUND = [
  { act: 'action', action: 'fundraise', label: 'Raise money', cls: 'gold', raise: true },
  { act: 'action', action: 'debatePrep', label: 'Debate prep', cls: 'gold' },
  { act: 'sheet', kind: 'endorse', label: 'Endorse­ments', cls: 'ring', parties: ['D', 'R'] },
  { act: 'sheet', kind: 'ballot', label: 'Ballot access', cls: 'ring', parties: ['I'], ballot: true },
  { act: 'sheet', kind: 'hire', label: 'Hire staff', cls: 'ring', jobs: true },
  { act: 'action', action: 'hireStaff', label: 'Field offices', sub: '+3 organization', cls: 'ring' },
  { act: 'tab', tab: 'issues', label: 'Speeches & issues', cls: 'ring' },
  { act: 'action', action: 'nationalAd', label: 'National TV', sub: 'Whole country', cls: 'ring' },
];

export function board(app, left, planCard = '') {
  const g = app.game;
  const budget = budgetLeft(g, g.candidates[g.playerId], app.queue);
  const e = getElection(g.year);
  const me = g.candidates[g.playerId];
  const indie = isIndie(g);
  const general = g.phase === 'general' || g.nominees[me.party] === me.id || indie;
  const party = app.mapParty || g.playerParty;
  const next = e.calendar.map((c, i) => ({ ...c, i })).filter(c => c.party === g.playerParty && !g.contestsDone.includes(c.i) && c.date > g.date).slice(0, 3);
  const debate = (e.debates || []).find(d => d.date > g.date && (general ? d.phase !== 'primary' : d.phase === 'primary' && d.party === me.party));
  const w = waitingFor(g);
  const onCount = indie ? e.states.filter(s => onBallot(g, s.code)).length : 0;
  const sub = indie && g.phase !== 'general'
    ? `Independent · on the ballot in ${onCount} of ${e.states.length} states (deadline ${fmtShort(ballotDeadline(g))}) · the parties pick nominees ${fmtShort([e.conventions.D, e.conventions.R].sort()[1])}`
    : w ? `You're the nominee. ${partyName(w.party)}s pick theirs ${fmtShort(w.date)}. Campaigning now counts for November.`
    : general ? `${fmtShort(e.electionDay)} is Election Day · tap a state to campaign`
    : next.length ? `Next: ${next.map(c => `${c.state} ${fmtShort(c.date)}`).join(' · ')}` : 'All contests are in. The convention decides.';
  const roundBtns = ROUND.filter(b => !b.parties || b.parties.includes(me.party)).map(b => {
    const cost = b.action ? actionCost(g, me, b.action, null) : b.kind === 'hire' ? HIRE_COST : 0;
    const jobsFilled = b.jobs ? staffOf(g, me.id).length + app.queue.filter(q => q.action === 'recruit').length : 0;
    const ups = b.jobs ? upgrades(g, me.id).length : 0;
    const fin = finance(g);
    const noRaise = b.raise && inGeneral(g, me) && !privateGeneralFor(g, me);
    const onB = b.ballot ? e.states.filter(s => onBallot(g, s.code)).length : 0;
    const sub = b.ballot ? `${onB} of ${e.states.length} states` : b.jobs ? (jobsFilled >= 6 && ups ? 'Upgrade available' : `${jobsFilled} of 6 jobs`)
      : b.raise ? (noRaise ? 'Not allowed: public funds' : !inGeneral(g, me) && fin.matchingOn ? `+${Math.round(fin.matchingRate * 100)}% federal match` : fin.matchingFrozen ? 'Matching frozen' : '') : b.sub;
    const dis = (b.act !== 'tab' && left <= 0) || budget < cost || (b.jobs && jobsFilled >= 6 && !ups) || noRaise;
    const data = Object.entries(b).filter(([k]) => !['label', 'cls', 'sub', 'jobs', 'parties', 'ballot'].includes(k)).map(([k, v]) => `data-${k}="${v}"`).join(' ');
    return `<button class="round ${b.cls}" ${data} ${dis ? 'disabled' : ''}><span>${b.label}</span>${sub ? `<small>${sub}</small>` : ''}${cost ? `<small>${money(cost)}</small>` : ''}</button>`;
  }).join('');
  return `<section class="board" style="--frame:${me.party === 'D' ? 'var(--dem)' : me.party === 'I' ? '#7a3fa8' : 'var(--rep)'}">
    <div class="chips">${chips(g)}</div>
    <div class="ribbon"><b>Week ${g.week + 1}</b><span>${esc(sub)}</span>${helpLink('map')}</div>
    ${(() => { const f = finance(g); const used = (me.primarySpent || 0) / f.primaryLimit;
      return !general && !indie && isFinite(f.primaryLimit) && used >= 0.8 ? `<p class="crisis warn">You have used ${Math.round(used * 100)}% of the legal primary spending limit (${money(f.primaryLimit)}). When it runs out, only free actions are left until your convention.</p>` : ''; })()}
    ${me.crisis ? `<p class="crisis">Money crisis: get back above -$${-diff(g).debtLimit}K within ${me.crisis} week${me.crisis === 1 ? '' : 's'} or your campaign folds. Raise money is free.</p>` : ''}
    ${w ? `<p class="other-race">${partyName(w.party)} race: ${w.field.slice(0, 3).map(c => `${esc(c.name)} ${c.delegates}`).join(' · ')} <span class="muted">(${e.delegatesToWin[w.party]} to win). The map assumes ${esc(g.candidates[w.leader]?.name || '')} is your likely opponent.</span></p>` : ''}
    ${!general ? `<div class="party-toggle"><button data-act="mapParty" data-party="D" class="${party === 'D' ? 'on' : ''}">Democrats</button><button data-act="mapParty" data-party="R" class="${party === 'R' ? 'on' : ''}">Republicans</button></div>` : ''}
    ${usMap(g, party)}
    ${planCard}
    ${debate ? `<p class="board-note">Next debate ${fmtShort(debate.date)}: ${esc(debate.title)} · your prep ${me.prep} of ${LIMITS.prep}</p>` : ''}
    <div class="rounds-head">Actions ${helpLink('actions')}</div>
    <div class="rounds">${roundBtns}</div>
    ${(() => { const sp = surrogatePlan(g, me); return sp.length ? `<div class="trail"><div class="rounds-head">On the trail for you ${helpLink('actions')}</div>
    <div class="surrogates">${sp.map(s => `<button class="opt" data-act="surr-pick" data-id="${s.id}">${esc(s.name)}<small>${esc(s.role)} · ${s.auto ? 'Auto: ' : ''}${esc(placeInfo(g.year, s.target)?.name || s.target)}${s.target === s.home ? ' (home, double)' : ''} · free</small></button>`).join('')}</div></div>` : ''; })()}
  </section>`;
}

// Sheet shown when a state is tapped.
export function stateSheet(game, code, loc, left, queue = []) {
  game = viewState(game);
  const budget = budgetLeft(game, game.candidates[game.playerId], queue);
  const e = getElection(game.year);
  const st = e.states.find(s => s.code === code);
  const me = game.candidates[game.playerId];
  const general = game.phase === 'general' || game.nominees[me.party] === me.id || isIndie(game);
  let info = '';
  if (isIndie(game)) {
    const sh = indieStateShares(game, code);
    const closed = game.date >= ballotDeadline(game);
    const on = onBallot(game, code);
    const cost = petitionCost(game, code);
    info = `<div class="next"><span>You</span><b style="color:#7a3fa8">${sh.I.toFixed(0)}%</b></div>
      <div class="next"><span>${esc(game.candidates[game.nominees.D]?.name || 'Democrat')}${game.nominees.D && !game.candidates[game.nominees.D]?.active ? '' : ''}</span><b style="color:var(--dem)">${sh.D.toFixed(0)}%</b></div>
      <div class="next"><span>${esc(game.candidates[game.nominees.R]?.name || 'Republican')}</span><b style="color:var(--rep)">${sh.R.toFixed(0)}%</b></div>
      <p>${st.ev} electoral votes. ${on ? '<b>You are on the ballot here.</b>' : closed ? '<b>Not on the ballot: write-in votes only.</b>' : `<b>Not on the ballot yet.</b> Deadline ${fmtShort(ballotDeadline(game))}.`}</p>`;
    if (!on && !closed) info += `<button class="opt" data-act="target" data-action="petition" data-code="${code}" ${left < 1 || budget < cost || queue.some(q => q.action === 'petition' && q.target === code) ? 'disabled' : ''}>Petition drive<small>${money(cost)} · 1 action · puts you on the ballot here right away</small></button>`;
  } else if (general && game.nominees.D && game.nominees.R) {
    const m = generalMargin(game, code);
    info = `<p class="big-result" style="color:${m >= 0 ? 'var(--dem)' : 'var(--rep)'}">${m >= 0 ? 'D' : 'R'}+${Math.abs(m).toFixed(1)}</p><p>${st.ev} electoral votes.</p>`;
  } else {
    const ct = e.calendar.map((c, i) => ({ ...c, i })).find(c => c.state === code && c.party === me.party);
    const polls = Object.entries(game.polls?.[me.party]?.states?.[code] || {}).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const done = ct && game.contestResults?.[ct.i];
    info = ct ? `<p>${partyName(me.party)} ${ct.type}: <b>${fmtShort(ct.date)}</b>, ${ct.delegates} delegates.${done ? ` Won by ${esc(game.candidates[done.winner].name)}.` : ''}</p><p class="muted">${esc(e.ruleNotes?.[ct.rule] || '')}${ct.rule === 'proportional' ? ` ${e.thresholds?.[me.party] ? `You need ${e.thresholds[me.party]}% to win any.` : 'No minimum share.'}` : ''}</p>` : '<p>No contest here for your party.</p>';
    if (!done) info += polls.map(([id, v]) => `<div class="next"><span>${esc(game.candidates[id].name)}</span><b>${v.toFixed(0)}%</b></div>`).join('');
  }
  const travel = code !== loc && (e.states.find(s => s.code === loc)?.region !== st.region);
  const rallyCost = travel ? 2 : 1;
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="s-title">
    <h2 id="s-title">${esc(st.name)} ${helpLink(isIndie(game) ? 'independent' : general ? 'general' : 'primaries')}</h2>${info}
    ${st.region ? `<p class="muted">Top issues here (${({ NE: 'Northeast', South: 'South', Midwest: 'Midwest', West: 'West' })[st.region]}): ${issueRanking(game.year, st.region).slice(0, 3).map((r, i) => `${i + 1}. ${esc(r.issue.name)}`).join(' · ')}</p>` : ''}
    <button class="opt" data-act="target" data-action="campaignState" data-code="${code}" ${left < rallyCost || budget < COST.campaignState ? 'disabled' : ''}>Hold a rally<small>${money(COST.campaignState)} · ${travel ? 'uses 2 actions (travel there first)' : '1 action'}</small></button>
    <button class="opt" data-act="target" data-action="runAds" data-code="${code}" ${left < 1 || budget < actionCost(game, game.candidates[game.playerId], 'runAds', code) ? 'disabled' : ''}>Run TV ads<small>${money(actionCost(game, game.candidates[game.playerId], 'runAds', code))} · 1 action, no travel needed${general ? ' · bigger states cost more' : ''}</small></button>
    ${attackButton(game, code, left, budget, queue)}
    <button class="opt" data-act="close">Close</button></div>`;
}

// Attack ads: names who gets hit and what the backlash will cost, counting attacks already planned this week.
function attackButton(game, code, left, budget, queue) {
  const me = game.candidates[game.playerId];
  const rival = attackTarget(game, me, code);
  if (!rival) return '';
  const planned = queue.filter(q => q.action === 'attackAds').length;
  const lash = backlashOf(game, { ...me, negativity: (me.negativity || 0) + planned });
  const cost = actionCost(game, me, 'attackAds', code);
  return `<button class="opt" data-act="target" data-action="attackAds" data-code="${code}" ${left < 1 || budget < cost ? 'disabled' : ''}>Run attack ads on ${esc(rival.name)}<small>${money(cost)} · 1 action · ${lash >= 0.05 ? `backlash: you lose ${lash.toFixed(1)} momentum` : 'no backlash: you have not gone negative lately'}</small></button>`;
}
