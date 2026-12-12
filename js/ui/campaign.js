import { getElection } from '../data/index.js';
import { ACTION_LABELS, COST, NEEDS_TARGET, planSlots, slotCost } from '../engine/actions.js';
import { ACTIONS_PER_WEEK } from '../engine/state.js';
import { nationalMargin, generalMargin, thirdPartyShare } from '../engine/general.js';
import { money, placeInfo } from '../engine/util.js';
import { staffOf, ROLE_LABELS, HIRE_COST } from '../engine/staff.js';
import { esc, pin, colorOf, fmtDate, fmtShort, partyName } from './common.js';
import { primaryMap, generalMap } from './map.js';

const HELP = {
  fundraise: 'Raise money from donors',
  hireStaff: 'Stronger organization everywhere, costs weekly',
  campaignState: 'Rallies and handshakes in one state',
  seekEndorsement: 'Chance at a big-name backer',
  runAds: 'TV time in one state',
  debatePrep: 'Get ready for the next debate',
};

const SHORT = { recruit: 'Hire', fundraise: 'Raise $', hireStaff: 'Staff', campaignState: 'Rally', seekEndorsement: 'Endorse', runAds: 'Ads', debatePrep: 'Prep', giveSpeech: 'Speech', changeStance: 'Switch' };
const ISSUE_ACTIONS = new Set(['giveSpeech', 'changeStance', 'recruit', 'seekEndorsement']);

const PHASE = { invisible: 'Before the primaries', primaries: 'Primary season', convention: 'Conventions', general: 'General election', results: 'Results' };

export function renderGame(app) {
  const g = app.game;
  const me = g.candidates[g.playerId];
  const tab = app.tab;
  const body = tab === 'map' ? mapTab(app) : tab === 'polls' ? pollsTab(g) : tab === 'news' ? newsTab(g) : tab === 'issues' ? issuesTab(app) : campaignTab(app);
  return `<header class="top">
      ${pin(g, g.playerId, 'sm')}
      <div class="when"><b>${fmtDate(g.date)}</b><span>${PHASE[g.phase]} · in ${esc(placeInfo(g.year, me.location).name)}</span></div>
      <div class="cash" title="Campaign money">${money(me.money)}</div>
    </header>
    <nav class="tabs">${['campaign', 'map', 'issues', 'polls', 'news'].map(t =>
      `<button data-act="tab" data-tab="${t}" class="${tab === t ? 'on' : ''}" aria-pressed="${tab === t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}</nav>
    ${body}
    ${g.phase === 'results' ? '' : tray(app)}`;
}

function nextContests(g, party, n = 5) {
  const e = getElection(g.year);
  return e.calendar.map((c, i) => ({ ...c, i })).filter(c => c.party === party && !g.contestsDone.includes(c.i) && c.date > g.date).slice(0, n);
}

function campaignTab(app) {
  const g = app.game;
  const e = getElection(g.year);
  const me = g.candidates[g.playerId];
  const general = g.phase === 'general' || g.nominees[me.party] === me.id;
  const need = e.delegatesToWin[me.party];

  const status = general
    ? `<p>${partyName(me.party)} nominee. Running mate: <b>${esc(g.vp[me.party]?.name || '—')}</b></p>
       <p>National race: <b>${natLine(g)}</b>. Election Day is ${fmtDate(e.electionDay)}.</p>`
    : `<p>Delegates: <b>${me.delegates}</b> of ${need} needed${g.phase === 'invisible' ? ` · Iowa votes ${fmtShort(e.calendar[0].date)}` : ''}</p>
       <p>National poll: <b>${(g.polls?.[me.party]?.national?.[me.id] ?? 0).toFixed(0)}%</b> · Momentum <b>${me.momentum >= 0 ? '+' : ''}${me.momentum.toFixed(0)}</b> · Staff <b>${Math.round(me.org)}</b></p>`;

  const upcoming = general ? '' : `<section class="card"><h3>Coming up</h3>${nextContests(g, me.party).map(c => {
      const poll = g.polls?.[me.party]?.states?.[c.state]?.[me.id];
      return `<div class="next"><span>${fmtShort(c.date)} · ${esc(placeInfo(g.year, c.state).name)} ${c.type}</span><span>${c.delegates} del.${poll != null ? ` · you ${poll.toFixed(0)}%` : ''}</span></div>`;
    }).join('') || '<p class="muted">No contests left. The convention decides.</p>'}</section>`;

  const debate = (e.debates || []).find(d => d.date > g.date && (general ? d.phase === 'general' : d.phase === 'primary' && d.party === me.party));
  const left = ACTIONS_PER_WEEK - planSlots(g, g.candidates[g.playerId], app.queue);
  const noTargets = !general && !nextContests(g, me.party, 1).length;
  const btns = Object.keys(ACTION_LABELS).filter(a => !ISSUE_ACTIONS.has(a)).map(a => {
    const afford = me.money >= COST[a] && !(noTargets && NEEDS_TARGET.has(a));
    return `<button data-act="action" data-action="${a}" ${left > 0 && afford ? '' : 'disabled'}>${ACTION_LABELS[a]}<small>${HELP[a]}${COST[a] ? ` · ${money(COST[a])}` : ''}</small></button>`;
  }).join('');

  return `<section class="card">
      <h2>${esc(me.name)}</h2>${status}
      ${me.money < 0 ? `<p style="color:var(--rep)"><b>You're in debt.</b> Below -$200K the campaign folds. Fundraise.</p>` : ''}
    </section>
    ${upcoming}
    ${debate ? `<section class="card"><h3>Next debate</h3><p>${fmtShort(debate.date)}: ${esc(debate.title)}. Prep level ${me.prep}.</p></section>` : ''}
    ${teamCard(app, left)}
    <section class="card"><h3>This week: ${left} action${left === 1 ? '' : 's'} left</h3><p class="muted">Tap a planned action at the bottom to take it back.</p><div class="actions">${btns}</div></section>
    ${general || g.nominees[me.party] === me.id ? '' : '<div class="pad"><button data-act="withdraw-ask" style="width:100%;border-color:var(--line)">Drop out of the race</button></div>'}`;
}

function teamCard(app, left) {
  const g = app.game;
  const e = getElection(g.year);
  const me = g.candidates[g.playerId];
  const team = staffOf(g, me.id);
  const mine = (e.endorsers || []).filter(x => g.endorsers[x.id] === me.id);
  return `<section class="card"><h3>Your team</h3>
    ${team.map(p => `<div class="next"><span>${esc(p.name.replace(' (game)', ''))}</span><span class="muted">${ROLE_LABELS[p.role]}</span></div>`).join('') || '<p class="muted">No senior staff yet.</p>'}
    <p style="margin-top:.6rem"><b>Endorsements:</b> ${mine.map(x => esc(x.name)).join(', ') || 'none yet'}</p>
    <div class="actions">
      <button data-act="sheet" data-kind="hire" ${left > 0 && me.money >= HIRE_COST ? '' : 'disabled'}>Hire someone<small>${money(HIRE_COST)} plus wages</small></button>
      <button data-act="sheet" data-kind="endorse" ${left > 0 ? '' : 'disabled'}>Ask for an endorsement<small>A chance, not a promise</small></button>
    </div></section>`;
}

function natLine(g) {
  if (!g.nominees.D || !g.nominees.R) {
    const other = g.nominees.D ? 'R' : 'D';
    return `${partyName(other)} convention ${fmtShort(getElection(g.year).conventions[other])}`;
  }
  const m = nationalMargin(g);
  const D = g.candidates[g.nominees.D], R = g.candidates[g.nominees.R];
  return Math.abs(m) < 0.5 ? 'Dead even' : `${esc((m > 0 ? D : R).name)} +${Math.abs(m).toFixed(1)}`;
}

function mapTab(app) {
  const g = app.game;
  if (g.phase === 'general') {
    const e = getElection(g.year);
    let d = 0, r = 0;
    for (const st of e.states) { if (generalMargin(g, st.code) >= 0) d += st.ev; else r += st.ev; }
    return `<section class="card"><h2>If the election were today</h2>
      <p><b style="color:var(--dem)">${esc(g.candidates[g.nominees.D].name)} ${d}</b> · <b style="color:var(--rep)">${esc(g.candidates[g.nominees.R].name)} ${r}</b></p>
      <div class="ev-bar"><div style="width:${d / 5.38}%;background:var(--dem)"></div><div style="width:${r / 5.38}%;background:var(--rep)"></div></div>
      ${generalMap(g)}
      <div class="legend"><span><i style="background:var(--dem)"></i>Democratic</span><span><i style="background:var(--rep)"></i>Republican</span><span>Lighter = closer</span></div>
      <p class="muted">Tap a state to campaign there.</p></section>`;
  }
  const party = app.mapParty || g.playerParty;
  const who = Object.values(g.candidates).filter(c => c.party === party && (c.active || c.delegates > 0));
  return `<section class="card"><h2>${partyName(party)} contests</h2>
    <div class="choice-row" style="margin-bottom:.75rem">
      <button class="dem ${party === 'D' ? 'on' : ''}" data-act="mapParty" data-party="D">Democrats</button>
      <button class="rep ${party === 'R' ? 'on' : ''}" data-act="mapParty" data-party="R">Republicans</button></div>
    ${primaryMap(g, party)}
    <div class="legend">${who.map(c => `<span><i style="background:${colorOf(g, c.id)}"></i>${esc(c.name)}</span>`).join('')}<span><i style="background:#dde3ee"></i>Not voted yet</span></div>
    <p class="muted">Tap a state to campaign there.</p></section>`;
}

function bars(g, rows, max = 100) {
  return rows.map(({ id, value, label }) => `<div class="bar" style="--c:${colorOf(g, id)}">
    ${pin(g, id, 'sm')}<div class="track"><div class="fill" style="width:${Math.max(0, Math.min(100, (value / max) * 100))}%"></div></div>
    <span class="num">${label}</span><span class="who">${esc(g.candidates[id].name)}${g.candidates[id].active ? '' : ' (out)'}</span></div>`).join('');
}

// Weekly poll trend: primary race lines, or the general-election margin.
function trendChart(g) {
  const h = (g.history || []).filter(x => (g.phase === 'general' ? x.m !== null : true));
  if (h.length < 2) return '<p class="muted">The trend chart fills in as the weeks go by.</p>';
  const W = 340, H = 150, pad = 26;
  const x = i => pad + (i / (h.length - 1)) * (W - pad - 6);
  if (g.phase === 'general') {
    const ms = h.map(p => p.m);
    const lim = Math.max(5, ...ms.map(Math.abs));
    const y = v => H / 2 - (v / lim) * (H / 2 - 10);
    const path = ms.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
    return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="National margin by week">
      <rect x="${pad}" y="0" width="${W - pad}" height="${H / 2}" fill="rgba(47,95,191,.07)"/><rect x="${pad}" y="${H / 2}" width="${W - pad}" height="${H / 2}" fill="rgba(194,59,59,.07)"/>
      <line x1="${pad}" x2="${W}" y1="${H / 2}" y2="${H / 2}" stroke="#9aa6c2"/>
      <text x="2" y="14" class="ax">D+${lim.toFixed(0)}</text><text x="2" y="${H - 4}" class="ax">R+${lim.toFixed(0)}</text>
      <path d="${path}" fill="none" stroke="var(--navy)" stroke-width="2.5"/></svg>`;
  }
  const party = g.playerParty;
  const ids = Object.entries(g.polls?.[party]?.national || {}).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id]) => id);
  if (!ids.includes(g.playerId) && g.candidates[g.playerId].active) ids.push(g.playerId);
  const max = Math.max(20, ...h.flatMap(p => ids.map(id => p.p[party]?.[id] || 0)));
  const y = v => H - 8 - (v / max) * (H - 18);
  const lines = ids.map(id => {
    const pts = h.map((p, i) => p.p[party]?.[id] != null ? `${x(i).toFixed(1)},${y(p.p[party][id]).toFixed(1)}` : null);
    const d = pts.map((pt, i) => (pt ? `${i && pts[i - 1] ? 'L' : 'M'}${pt}` : '')).join('');
    return `<path d="${d}" fill="none" stroke="${colorOf(g, id)}" stroke-width="${id === g.playerId ? 3.5 : 2}"/>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="${partyName(party)} national poll by week">
    <line x1="${pad}" x2="${W}" y1="${H - 8}" y2="${H - 8}" stroke="#9aa6c2"/><text x="2" y="14" class="ax">${max.toFixed(0)}%</text>${lines}</svg>
    <div class="legend">${ids.map(id => `<span><i style="background:${colorOf(g, id)}"></i>${esc(g.candidates[id].name)}</span>`).join('')}</div>`;
}

function pollsTab(g) {
  const e = getElection(g.year);
  if (g.phase === 'general') {
    const close = e.states.map(st => ({ st, m: generalMargin(g, st.code) }))
      .sort((a, b) => Math.abs(a.m) - Math.abs(b.m)).slice(0, 10);
    const e2 = getElection(g.year);
    const third = (e2.thirdParty || []).map(t => {
      let w = 0, sum = 0;
      for (const st of e2.states) { sum += thirdPartyShare(g, st.code, t.id) * st.ev; w += st.ev; }
      return `<p class="muted">${esc(t.name)} (independent): about ${(sum / w).toFixed(1)}%</p>`;
    }).join('');
    return `<section class="card"><h2>National</h2><p class="big-result">${natLine(g)}</p>${third}${trendChart(g)}</section>
      <section class="card"><h2>Closest states</h2>${close.map(({ st, m }) =>
        `<div class="next"><span>${esc(st.name)} (${st.ev})</span><b style="color:${m >= 0 ? 'var(--dem)' : 'var(--rep)'}">${m >= 0 ? 'D' : 'R'}+${Math.abs(m).toFixed(1)}</b></div>`).join('')}</section>`;
  }
  return ['D', 'R'].map(p => {
    const nat = g.polls?.[p]?.national || {};
    const rows = Object.entries(nat).sort((a, b) => b[1] - a[1]).map(([id, v]) => ({ id, value: v, label: `${v.toFixed(0)}%` }));
    const dels = Object.values(g.candidates).filter(c => c.party === p && c.delegates > 0).sort((a, b) => b.delegates - a.delegates)
      .map(c => ({ id: c.id, value: c.delegates, label: String(c.delegates) }));
    return `${p === g.playerParty ? `<section class="card"><h2>Your race, week by week</h2>${trendChart(g)}</section>` : ''}<section class="card"><h2>${partyName(p)} race</h2>
      <h3>National poll</h3>${bars(g, rows, Math.max(50, ...rows.map(r => r.value)))}
      ${dels.length ? `<h3 style="margin-top:1rem">Delegates (${e.delegatesToWin[p]} to win)</h3>${bars(g, dels, e.delegatesToWin[p])}` : ''}</section>`;
  }).join('');
}

function issuesTab(app) {
  const g = app.game;
  const e = getElection(g.year);
  const me = g.candidates[g.playerId];
  const left = ACTIONS_PER_WEEK - planSlots(g, g.candidates[g.playerId], app.queue);
  const started = g.contestsDone.length > 0;
  const real = e.candidates.find(c => c.id === me.id);
  return `<section class="card"><h2>Where you stand</h2>
    <p class="muted">A speech puts an issue front and center for ${3} weeks: it doubles that position's pull, good or bad.
    ${started ? 'Switching a position now costs 3 momentum: the press will call it a flip-flop.' : 'You can set positions for free until Iowa votes.'}</p></section>
    ${(e.issues || []).map(issue => {
      const mine = issue.options.find(o => o.id === me.stances[issue.id]);
      const emph = me.emphasis[issue.id];
      const realPick = real?.stances?.[issue.id] ? issue.options.find(o => o.id === real.stances[issue.id]) : null;
      return `<section class="card issue">
        <h3>${esc(issue.name)}</h3>
        <p>You: <b>${esc(mine.label)}</b>${emph ? ` <span class="tag">In your speeches, ${emph} wk</span>` : ''}</p>
        ${realPick && realPick.id !== mine.id ? `<p class="muted">In 1976, ${esc(real.name)}: ${esc(realPick.label.toLowerCase())}.</p>` : ''}
        <div class="actions">
          <button data-act="qissue" data-action="giveSpeech" data-target="${issue.id}" ${left > 0 && me.money >= COST.giveSpeech ? '' : 'disabled'}>Give a speech<small>${money(COST.giveSpeech)}</small></button>
          ${issue.options.filter(o => o.id !== mine.id).map(o => `<button data-act="qissue" data-action="changeStance" data-target="${issue.id}:${o.id}" ${left > 0 ? '' : 'disabled'}>Switch: ${esc(o.label)}<small>${started ? '−3 momentum' : 'Free before Iowa'}</small></button>`).join('')}
        </div></section>`;
    }).join('')}`;
}

function newsTab(g) {
  return `<section class="card"><h2>Campaign news</h2><ul class="log">${[...g.log].reverse().slice(0, 80).map(l =>
    `<li><time>${fmtShort(l.date)}</time>${esc(l.text)}</li>`).join('')}</ul></section>`;
}

function tray(app) {
  const g = app.game;
  const me = g.candidates[g.playerId];
  const slots = [];
  let loc = me.location;
  app.queue.forEach((a, i) => {
    if (slotCost(g, me, a.action, a.target, loc) > 1) slots.push(`<span class="slot filled travel">Travel</span>`);
    if (a.action === 'campaignState') loc = a.target;
    slots.push(`<button class="slot filled" data-act="unqueue" data-i="${i}" aria-label="Remove ${ACTION_LABELS[a.action]}">${SHORT[a.action]}${a.target && !ISSUE_ACTIONS.has(a.action) ? ` ${a.target}` : ''}</button>`);
  });
  while (slots.length < ACTIONS_PER_WEEK) slots.push('<span class="slot muted">Open</span>');
  return `<div class="tray"><div class="tray-inner"><div class="slots">${slots.join('')}</div>
    <button class="primary" data-act="end-week">End week</button></div></div>`;
}

export { NEEDS_TARGET };
