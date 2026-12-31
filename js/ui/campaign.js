import { getElection } from '../data/index.js';
import { electoral } from '../engine/era.js';
import { ACTION_LABELS, COST, NEEDS_TARGET, planSlots, slotCost, budgetLeft, projectedMoney, weeklyCost } from '../engine/actions.js';
import { ACTIONS_PER_WEEK } from '../engine/state.js';
import { nationalMargin, generalMargin, thirdPartyShare, activeThirdParty } from '../engine/general.js';
import { money, placeInfo } from '../engine/util.js';
import { staffOf, ROLE_LABELS, HIRE_COST, endorserList, upgrades, stars } from '../engine/staff.js';
import { diff } from '../engine/difficulty.js';
import { LIMITS } from '../engine/limits.js';
import { finance, inGeneral } from '../engine/finance.js';
import { VERSION } from '../version.js';
import { esc, pin, colorOf, fmtDate, fmtShort, partyName, helpLink, soundButtons, soundSwitches } from './common.js';
import { board, waitingFor, viewState, indieRace, indieStateShares } from './board.js';
import { isIndie, onBallot, ballotDeadline, indieVpDate, INDIE } from '../engine/independent.js';
import { issueRanking } from '../engine/issues.js';

const HELP = {
  fundraise: 'Raise money from donors',
  hireStaff: 'Stronger organization everywhere, costs weekly',
  campaignState: 'Rallies and handshakes in one state',
  seekEndorsement: 'Chance at a big-name backer',
  runAds: 'TV time in one state',
  attackAds: 'Negative TV against a rival in one state',
  nationalAd: 'Prime-time address to the whole country',
  debatePrep: 'Get ready for the next debate',
};

const SHORT = { petition: 'Petition', nationalAd: 'Nat. TV', recruit: 'Hire', fundraise: 'Raise $', hireStaff: 'Staff', campaignState: 'Rally', seekEndorsement: 'Endorse', runAds: 'Ads', attackAds: 'Attack', debatePrep: 'Prep', giveSpeech: 'Speech', changeStance: 'Switch' };
const ISSUE_ACTIONS = new Set(['giveSpeech', 'changeStance', 'recruit', 'seekEndorsement']);

const PHASE = { invisible: 'Before the primaries', primaries: 'Primary season', convention: 'Conventions', general: 'General election', results: 'Results' };

export function renderGame(app) {
  const g = app.game;
  const me = g.candidates[g.playerId];
  const tab = app.tab;
  const left = ACTIONS_PER_WEEK - planSlots(g, me, app.queue);
  const body = tab === 'team' ? teamTab(app, left) : tab === 'polls' ? pollsTab(g) : tab === 'news' ? newsTab(g) : tab === 'issues' ? issuesTab(app) : board(app, left, planCard(app));
  return `<div class="masthead"><header class="top">
      ${pin(g, g.playerId, 'sm')}
      <div class="when"><b>${fmtDate(g.date)}</b><span>${waitingFor(g) ? `Nominee · ${partyName(waitingFor(g).party)} convention ${fmtShort(waitingFor(g).date)}` : PHASE[g.phase]} · in ${esc(placeInfo(g.year, me.location).name)}</span></div>
      <div class="cash" title="Campaign money">${money(me.money)}</div>
      <div class="top-btns">${soundSwitches(app.sound)}<button class="help" data-act="guide" aria-label="How to play">?</button></div>
    </header>
    <nav class="tabs">${[['campaign', 'Map'], ['issues', 'Issues'], ['team', 'Team'], ['polls', 'Polls'], ['news', 'News']].map(([t, l]) =>
      `<button data-act="tab" data-tab="${t}" class="${tab === t ? 'on' : ''}" aria-pressed="${tab === t}">${l}</button>`).join('')}</nav></div>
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
  const indie = me.party === 'I';
  const general = g.phase === 'general' || g.nominees[me.party] === me.id || indie;
  const need = e.delegatesToWin[me.party];

  const race = indie ? indieRace(g) : null;
  const status = indie
    ? `<p>Independent candidate. Running mate: <b>${esc(g.vp.I?.name || `you pick after the conventions (${fmtShort(indieVpDate(g))})`)}</b></p>
       <p>National race: <b>you ${race.pct.I.toFixed(0)}%</b> · D ${race.pct.D.toFixed(0)}% · R ${race.pct.R.toFixed(0)}%. You lead in states worth <b>${race.ev.I}</b> electoral votes (${electoral(game.year).toWin} to win).</p>
       <p>${race.pct.I >= INDIE.debateGate ? 'You poll high enough for the fall debates.' : `You need ${INDIE.debateGate}% nationally to get into the fall debates.`} On the ballot in ${e.states.filter(s => onBallot(g, s.code)).length} of ${e.states.length} states.</p>`
    : general
    ? `<p>${partyName(me.party)} nominee. Running mate: <b>${esc(g.vp[me.party]?.name || '—')}</b></p>
       <p>National race: <b>${natLine(viewState(g))}</b>${waitingFor(g) ? ' (against your likely opponent)' : ''}. Election Day is ${fmtDate(e.electionDay)}.</p>`
    : `<p>Delegates: <b>${me.delegates}</b> of ${need} needed${g.phase === 'invisible' ? ` · Iowa votes ${fmtShort(e.calendar[0].date)}` : ''}</p>
       <p>National poll: <b>${(g.polls?.[me.party]?.national?.[me.id] ?? 0).toFixed(0)}%</b></p>`;

  const upcoming = general ? '' : `<section class="card"><h3>Coming up</h3>${nextContests(g, me.party).map(c => {
      const poll = g.polls?.[me.party]?.states?.[c.state]?.[me.id];
      return `<div class="next"><span>${fmtShort(c.date)} · ${esc(placeInfo(g.year, c.state).name)} ${c.type}</span><span>${c.delegates} del.${poll != null ? ` · you ${poll.toFixed(0)}%` : ''}</span></div>`;
    }).join('') || '<p class="muted">No contests left. The convention decides.</p>'}</section>`;

  return `<section class="card">
      <h2>${esc(me.name)} ${helpLink('polls')}</h2>${status}
      ${statsPanel(app)}
      ${me.money < 0 ? `<p style="color:var(--rep)"><b>You're in debt.</b> You can keep spending, but if you end a week below -${money(-diff(g).debtLimit)} the campaign folds. Weekly costs alone are ${money(weeklyCost(g, me))}.</p>` : ''}
    </section>${upcoming}`;
}

// Every number as "X of Y", with a bar and one line on what it means.
function meter(label, value, max, note, { min = 0, fmt = v => Math.round(v) } = {}) {
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  const shown = min < 0 ? `${value >= 0 ? '+' : ''}${fmt(value)} of ±${max}` : `${fmt(value)} of ${fmt(max)}`;
  return `<div class="meter-row"><div class="mr-top"><span>${label}</span><b>${shown}</b></div>
    <div class="mr-track ${min < 0 ? 'mid' : ''}"><div class="mr-fill ${min < 0 && value < 0 ? 'neg' : ''}" style="${min < 0 ? `margin-left:${Math.min(pct, 50)}%;width:${Math.abs(pct - 50)}%` : `width:${pct}%`}"></div></div>${note ? `<small>${note}</small>` : ''}</div>`;
}

function statsPanel(app) {
  const g = app.game;
  const e = getElection(g.year);
  const me = g.candidates[g.playerId];
  const indie = me.party === 'I';
  const general = g.phase === 'general' || g.nominees[me.party] === me.id || indie;
  const used = planSlots(g, me, app.queue);
  const jobs = staffOf(g, me.id).length;
  const endorsers = endorserList(g).filter(x => x.party === me.party && x.candidate !== me.id);
  const won = endorsers.filter(x => g.endorsers[x.id] === me.id).length;
  const r = me.ratings;
  return `<h3 style="margin-top:.6rem">Your campaign</h3>
    ${general ? '' : meter('Delegates', me.delegates, e.delegatesToWin[me.party], 'Delegates won so far, out of the number needed to be nominated.')}
    ${meter('Actions this week', ACTIONS_PER_WEEK - used, ACTIONS_PER_WEEK, 'Actions you still have to plan before ending the week.')}
    ${(() => {
      const f = finance(g);
      if (inGeneral(g, me) && f.generalGrant && !me.noGeneralGrant) return meter('Public funds left', Math.max(0, me.money), f.generalGrant, 'Your whole general-election budget. No fundraising and no debt allowed.', { fmt: v => money(v) });
      if (indie) return meter('Ballot access', e.states.filter(s => onBallot(g, s.code)).length, e.states.length, `States where your name is on the ballot. Deadline ${fmtShort(ballotDeadline(g))}; after that, the rest are write-in only.`);
      if (!general && isFinite(f.primaryLimit)) return meter('Primary spending', me.primarySpent || 0, f.primaryLimit, `The legal limit for the primaries, counting weekly costs. ${f.matchingFrozen ? 'Federal matching is frozen right now.' : f.matchingOn ? `Federal matching adds ${Math.round(f.matchingRate * 100)}% to each fundraiser.` : `Federal matching starts ${fmtDate(e.rules?.primary?.matchingStart || e.startDate)}.`}`, { fmt: v => money(v) });
      return '';
    })()}
    ${meter('Organization', me.org, LIMITS.org, `Field offices and staff. Lifts you a little in every state; costs about ${money(me.org * 0.8)} a week.`)}
    ${meter('Momentum', me.momentum, LIMITS.momentum, 'Wins and good news push it up, losses and gaffes down. Fades toward zero each week.', { min: -LIMITS.momentum })}
    ${meter('Debate prep', me.prep, LIMITS.prep, 'Used up at your next debate. Each Debate prep adds 15.')}
    ${meter('Staff jobs', jobs, 6, 'Senior staff hired, out of six jobs.')}
    ${indie ? '' : meter('Endorsements', won, endorsers.length, 'Backers you have won, out of everyone in your party who could endorse.')}
    <h3 style="margin-top:.8rem">Your skills</h3>
    ${meter('Charisma', r.charisma, LIMITS.rating, 'Rallies, endorsement odds, one-liners, and general-election appeal.')}
    ${meter('Fundraising', r.money, LIMITS.rating, 'How much each fundraiser brings in.')}
    ${meter('Debating', r.debate, LIMITS.rating, 'Your base score in every debate.')}
    ${meter('Starting organization', r.organization, LIMITS.rating, 'Where your organization began.')}`;
}

function teamTab(app, left) {
  const g = app.game;
  const me = g.candidates[g.playerId];
  return `${campaignTab(app)}${teamCard(app, left)}<section class="card stack"><h3>Sound</h3>${soundButtons(app.sound)}</section><p class="muted pad">Difficulty: ${diff(g).label} ${helpLink('difficulty')} · Version ${VERSION}</p>${g.phase === 'general' || g.nominees[me.party] === me.id ? '' : '<div class="pad"><button data-act="withdraw-ask" style="width:100%;border-color:var(--line)">Drop out of the race</button></div>'}`;
}

function teamCard(app, left) {
  const g = app.game;
  const e = getElection(g.year);
  const me = g.candidates[g.playerId];
  const team = staffOf(g, me.id);
  const mine = endorserList(g).filter(x => g.endorsers[x.id] === me.id);
  return `<section class="card"><h3>Your team ${helpLink('staff')}</h3>
    ${team.map(p => `<div class="next"><span>${esc(p.name.replace(' (game)', ''))} <span class="stars" aria-label="${p.skill} of 5 stars">${stars(p.skill)}</span></span><span class="muted">${ROLE_LABELS[p.role]}</span></div>`).join('') || '<p class="muted">No senior staff yet.</p>'}
    ${(() => {
      const queued = new Set(app.queue.filter(q => q.action === 'recruit').map(q => q.target));
      const ups = upgrades(g, me.id).filter(u => !queued.has(u.person.id));
      if (!ups.length) return '';
      const can = left > 0 && budgetLeft(g, me, app.queue) >= HIRE_COST;
      return `<div class="upgrades"><h3>Better people available</h3>${ups.map(u => `<button class="opt" data-act="qsheet" data-action="recruit" data-target="${u.person.id}" ${can ? '' : 'disabled'}>
        Hire ${esc(u.person.name.replace(' (game)', ''))} <span class="stars">${stars(u.person.skill)}</span>
        <small>${ROLE_LABELS[u.role]}: replaces ${esc(u.current.name.replace(' (game)', ''))} (${stars(u.current.skill)}). ${money(HIRE_COST)}, 1 action.</small></button>`).join('')}</div>`;
    })()}
    <p style="margin-top:.6rem"><b>Endorsements</b> ${helpLink('endorsements')}<b>:</b> ${mine.map(x => esc(x.name)).join(', ') || 'none yet'}</p>
    <div class="actions">
      <button data-act="sheet" data-kind="hire" ${left > 0 && budgetLeft(g, me, app.queue) >= HIRE_COST ? '' : 'disabled'}>Hire someone<small>${money(HIRE_COST)} plus wages</small></button>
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

function bars(g, rows, max = 100) {
  return rows.map(({ id, value, label }) => `<div class="bar" style="--c:${colorOf(g, id)}">
    ${pin(g, id, 'sm')}<div class="track"><div class="fill" style="width:${Math.max(0, Math.min(100, (value / max) * 100))}%"></div></div>
    <span class="num">${label}</span><span class="who">${esc(g.candidates[id].name)}${g.candidates[id].active || g.candidates[id].uncommitted ? '' : ' (out)'}</span></div>`).join('');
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
  if (isIndie(g)) {
    const r = indieRace(g);
    const v = viewState(g);
    const rows = e.states.map(st => ({ st, sh: indieStateShares(g, st.code) }))
      .map(x => ({ ...x, gap: Math.max(x.sh.D, x.sh.R) - x.sh.I })).sort((a, b) => a.gap - b.gap).slice(0, 12);
    return `<section class="card"><h2>National, three ways ${helpLink('independent')}</h2>
      <div class="next"><span>${esc(g.candidates[g.playerId].name)} (you)</span><b style="color:#7a3fa8">${r.pct.I.toFixed(1)}%</b></div>
      <div class="next"><span>${esc(g.candidates[v.nominees.D]?.name || 'Democrat')}${g.nominees.D ? '' : ' (likely)'}</span><b style="color:var(--dem)">${r.pct.D.toFixed(1)}%</b></div>
      <div class="next"><span>${esc(g.candidates[v.nominees.R]?.name || 'Republican')}${g.nominees.R ? '' : ' (likely)'}</span><b style="color:var(--rep)">${r.pct.R.toFixed(1)}%</b></div>
      <p class="muted">Electoral votes if the election were today: you ${r.ev.I}, D ${r.ev.D}, R ${r.ev.R}. ${electoral(game.year).toWin} wins; if no one gets ${electoral(game.year).toWin}, the House picks.</p></section>
      <section class="card"><h2>Your best states</h2>${rows.map(({ st, sh, gap }) =>
        `<div class="next"><span>${esc(st.name)} (${st.ev})${onBallot(g, st.code) ? '' : ' · not on ballot'}</span><b style="color:${gap < 0 ? '#7a3fa8' : 'inherit'}">you ${sh.I.toFixed(0)}% · ${gap < 0 ? `lead by ${(-gap).toFixed(0)}` : `${gap.toFixed(0)} behind`}</b></div>`).join('')}</section>
      ${['D', 'R'].map(p => `<section class="card"><h2>${partyName(p)} race</h2>${bars(g, Object.entries(g.polls?.[p]?.national || {}).sort((a, b) => b[1] - a[1]).map(([id, val]) => ({ id, value: val, label: `${val.toFixed(0)}%` })), 60)}</section>`).join('')}`;
  }
  if (g.phase === 'general' || (waitingFor(g) && waitingFor(g).leader)) {
    if (waitingFor(g)) g = viewState(g);
    const close = e.states.map(st => ({ st, m: generalMargin(g, st.code) }))
      .sort((a, b) => Math.abs(a.m) - Math.abs(b.m)).slice(0, 10);
    const e2 = getElection(g.year);
    const third = activeThirdParty(g).map(t => {
      let w = 0, sum = 0;
      for (const st of e2.states) { sum += thirdPartyShare(g, st.code, t.id) * st.ev; w += st.ev; }
      return `<p class="muted">${esc(t.name)} (independent): about ${(sum / w).toFixed(1)}%</p>`;
    }).join('');
    return `<section class="card"><h2>National ${helpLink('general')}</h2><p class="big-result">${natLine(g)}</p>${third}${trendChart(g)}</section>
      <section class="card"><h2>Closest states</h2>${close.map(({ st, m }) =>
        `<div class="next"><span>${esc(st.name)} (${st.ev})</span><b style="color:${m >= 0 ? 'var(--dem)' : 'var(--rep)'}">${m >= 0 ? 'D' : 'R'}+${Math.abs(m).toFixed(1)}</b></div>`).join('')}</section>`;
  }
  return ['D', 'R'].map(p => {
    const nat = g.polls?.[p]?.national || {};
    const rows = Object.entries(nat).sort((a, b) => b[1] - a[1]).map(([id, v]) => ({ id, value: v, label: `${v.toFixed(0)}%` }));
    const dels = Object.values(g.candidates).filter(c => c.party === p && c.delegates > 0).sort((a, b) => b.delegates - a.delegates)
      .map(c => ({ id: c.id, value: c.delegates, label: String(c.delegates) }));
    return `${p === g.playerParty ? `<section class="card"><h2>Your race, week by week ${helpLink('polls')}</h2>${trendChart(g)}</section>` : ''}<section class="card"><h2>${partyName(p)} race ${helpLink('primaries')}</h2>
      <h3>National poll</h3>${bars(g, rows, Math.max(50, ...rows.map(r => r.value)))}
      ${dels.length ? `<h3 style="margin-top:1rem">Delegates (${e.delegatesToWin[p]} to win)</h3>${bars(g, dels, e.delegatesToWin[p])}` : ''}</section>`;
  }).join('');
}

const REGIONS = [['NE', 'Northeast'], ['South', 'South'], ['Midwest', 'Midwest'], ['West', 'West']];

// What each region cares about, most important first, with your position on each.
function regionCard(g) {
  const me = g.candidates[g.playerId];
  const e = getElection(g.year);
  const top = issueRanking(g.year, null).map(r => r.issue.name);
  const general = g.phase === 'general' || g.nominees[me.party] === me.id || me.party === 'I';
  return `<section class="card"><h2>What each region cares about ${helpLink('issues')}</h2>
    <p class="muted">Ranked by how much each issue moves voters there. "Helps" and "hurts" are with ${general ? 'November voters' : `your party's primary voters`}. Nationally: ${top.slice(0, 3).map(esc).join(', ')}.</p>
    <div class="regions">${REGIONS.map(([k, label]) => `<div class="region"><h3>${label}</h3><ol>${issueRanking(g.year, k).map(({ issue }) => {
      const mine = issue.options.find(o => o.id === me.stances[issue.id]);
      const fit = (general ? (mine?.appeal.general || 0) : (mine?.appeal[me.party] || 0)) + (mine?.regions?.[k] || 0);
      return `<li>${esc(issue.name)} <small class="${fit > 0.4 ? 'good' : fit < -0.4 ? 'bad' : 'muted'}">${fit > 0.4 ? 'your stand helps' : fit < -0.4 ? 'your stand hurts' : 'about even'}</small></li>`;
    }).join('')}</ol></div>`).join('')}</div>
    <p class="muted">National rankings come from polls of the time (${esc(e.issueSource || 'see How to Play')}). Differences between regions are game estimates.</p></section>`;
}

function issuesTab(app) {
  const g = app.game;
  const e = getElection(g.year);
  const me = g.candidates[g.playerId];
  const left = ACTIONS_PER_WEEK - planSlots(g, g.candidates[g.playerId], app.queue);
  const started = g.contestsDone.length > 0;
  const real = e.candidates.find(c => c.id === me.id);
  return `<section class="card"><h2>Where you stand ${helpLink('issues')}</h2>
    <p class="muted">A speech puts an issue front and center for ${3} weeks: it doubles that position's pull, good or bad.
    ${started ? 'Switching a position now costs 3 momentum: the press will call it a flip-flop.' : 'You can set positions for free until Iowa votes.'}</p></section>
    ${regionCard(g)}
    ${(e.issues || []).map(issue => {
      const mine = issue.options.find(o => o.id === me.stances[issue.id]);
      const emph = me.emphasis[issue.id];
      const realPick = real?.stances?.[issue.id] ? issue.options.find(o => o.id === real.stances[issue.id]) : null;
      return `<section class="card issue">
        <h3>${esc(issue.name)}</h3>
        <p>You: <b>${esc(mine.label)}</b>${emph ? ` <span class="tag">In your speeches: ${emph} of 3 weeks left</span>` : ''}</p>
        ${realPick && realPick.id !== mine.id ? `<p class="muted">In ${g.year}, ${esc(real.name)}: ${esc(realPick.label.toLowerCase())}.</p>` : ''}
        <div class="actions">
          <button data-act="qissue" data-action="giveSpeech" data-target="${issue.id}" ${left > 0 && budgetLeft(g, me, app.queue) >= COST.giveSpeech ? '' : 'disabled'}>Give a speech<small>${money(COST.giveSpeech)}</small></button>
          ${issue.options.filter(o => o.id !== mine.id).map(o => `<button data-act="qissue" data-action="changeStance" data-target="${issue.id}:${o.id}" ${left > 0 && !app.queue.some(q => q.action === 'changeStance' && q.target.startsWith(issue.id + ':')) ? '' : 'disabled'}>Switch: ${esc(o.label)}<small>${started ? '−3 momentum' : 'Free before Iowa'}</small></button>`).join('')}
        </div></section>`;
    }).join('')}`;
}

function newsTab(g) {
  return `<section class="card"><h2>Campaign news ${helpLink('events')}</h2><ul class="log">${[...g.log].reverse().slice(0, 80).map(l =>
    `<li><time>${fmtShort(l.date)}</time>${esc(l.text)}</li>`).join('')}</ul></section>`;
}

// The campaign manager's reasons, one per pick. They live on the queued picks, so removing a pick
// (or ending the week) removes its reason too.
function planCard(app) {
  const rows = app.queue.map((a, i) => (a.why ? `<li><span>${esc(a.why)}</span><button data-act="unqueue" data-i="${i}" aria-label="Remove this pick">✕</button></li>` : '')).join('');
  return rows ? `<section class="plan-card"><h3>Your manager's plan ${helpLink('week')}</h3><ul>${rows}</ul></section>` : '';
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
  const after = projectedMoney(g, me, app.queue);
  const limit = diff(g).debtLimit;
  const warn = after < limit ? 'danger' : after < 0 ? 'debt' : '';
  const proj = `<div class="proj ${warn}">After this week: about ${after < 0 ? '-' : ''}${money(Math.abs(after))}${after < limit ? ` (below -${money(-limit)}: your campaign would fold)` : after < 0 ? ' (in debt)' : ''}</div>`;
  const plan = planSlots(g, me, app.queue) < ACTIONS_PER_WEEK ? '<button class="plan-btn" data-act="plan-week">Plan my week</button>' : '';
  return `<div class="tray"><div class="proj-row">${proj}${plan}</div><div class="tray-inner"><div class="slots">${slots.join('')}</div>
    <button class="endturn" data-act="end-week">End<br>week</button></div></div>`;
}

export { NEEDS_TARGET };
