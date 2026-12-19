import { getElection } from '../data/index.js';
import { getEvent, effectParts, realHistory } from '../engine/events.js';
import { ballotDeadline, onBallot, petitionCost } from '../engine/independent.js';
import { generalMargin } from '../engine/general.js';
import { placeInfo, money } from '../engine/util.js';
import { ACTION_LABELS, COST, slotCost, actionCost } from '../engine/actions.js';
import { staffOf, ROLE_LABELS, ROLE_DETAIL, HIRE_COST, WAGE, endorserList, stars, endorsementEffects, endorsementChance } from '../engine/staff.js';
import { budgetLeft } from '../engine/actions.js';
import { debateOptions, DEBATE_ROUNDS, advice, debateMeter, rivalFor, rivalOpening } from '../engine/debatePlay.js';
import { DEBATE_MOMENTUM, GENERAL_DEBATE_MAX, VP_DEBATE_MAX, debateField } from '../engine/debates.js';
import { viewState } from './board.js';
import { surrogatePlan } from '../engine/surrogates.js';
import { diff } from '../engine/difficulty.js';
import { esc, fmtDate, fmtShort, partyName, pin, helpLink, colorOf } from './common.js';
import { ideologyWord } from './setup.js';

function whoName(game, id) {
  if (game.candidates[id]) return game.candidates[id].name;
  const e = getElection(game.year);
  for (const p of ['D', 'R']) { const v = (e.vpShortlist?.[p] || []).find(x => x.id === id); if (v) return v.name; }
  return id;
}

function choiceButton(game, ev, c, i, real) {
  const { helps, hurts } = effectParts(c.effects);
  const later = (getElection(game.year).events || []).some(x => x.after?.event === ev.id && x.after.choice === i);
  const didIt = real.mine && real.mine.choice === i;
  return `<button class="opt${didIt ? ' real-pick' : ''}" data-act="choose" data-id="${ev.id}" data-i="${i}">
    ${didIt ? `<span class="tag">What ${esc(whoName(game, real.mine.who))} really did</span>` : ''}${esc(c.label)}
    <small class="fx">${helps.length ? `<span class="good">Helps: ${helps.join(', ')}</span>` : ''}${hurts.length ? `<span class="bad">Hurts: ${hurts.join(', ')}</span>` : ''}${!helps.length && !hurts.length ? 'No real effect either way' : ''}${later ? '<span class="later">This choice can come back later</span>' : ''}</small></button>`;
}

function realBox(game, ev, real) {
  if (ev.game) return `<p class="history-note"><b>What-if:</b> this didn't happen in real life, so no one made this call.</p>`;
  if (!real.all.length) return '';
  const rows = real.mine ? [real.mine, ...real.all.filter(r => r !== real.mine)] : real.all;
  return `<div class="history-note"><b>What really happened</b>${rows.map(r => `<p><b>${esc(whoName(game, r.who))}:</b> ${esc(r.text)}${r.choice != null && !real.mine ? ` <i>(closest choice: "${esc(ev.choices[r.choice]?.label || '')}")</i>` : ''}</p>`).join('')}</div>`;
}

const historyToggle = mode => `<p class="history-toggle">History shown ${mode === 'after' ? 'after you choose' : 'before you choose'} · <button class="linkish" data-act="history-mode" data-mode="${mode === 'after' ? 'before' : 'after'}">Show it ${mode === 'after' ? 'before' : 'after'} instead</button></p>`;

// Shown after a choice when history is set to "after you choose".
export function revealSheet(game, id, picked) {
  const ev = getEvent(game.year, id);
  const real = realHistory(game, ev);
  const same = real.mine && real.mine.choice === picked;
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="rv-title">
    <div class="dateline">${fmtDate(ev.date)} · Really happened</div>
    <h2 id="rv-title">${esc(ev.title)}</h2>
    <p>You chose: <b>${esc(ev.choices[picked]?.label || '')}</b>${real.mine ? (same ? ` <span class="tag">Same as ${esc(whoName(game, real.mine.who))}</span>` : ` <span class="tag">${esc(whoName(game, real.mine.who))} chose differently</span>`) : ''}</p>
    ${real.mine && !same && real.mine.choice != null ? `<p>${esc(whoName(game, real.mine.who))}'s choice: <b>${esc(ev.choices[real.mine.choice].label)}</b></p>` : ''}
    ${realBox(game, ev, real)}
    <button class="primary" style="width:100%;margin-top:.8rem" data-act="reveal-ok">Continue</button>
  </div>`;
}

export function eventSheet(game, id, mode = 'before') {
  const ev = getEvent(game.year, id);
  const hide = mode === 'after' && !ev.game;
  const real = hide ? { mine: null, all: [] } : realHistory(game, ev);
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="ev-title">
    <div class="dateline">${fmtDate(ev.date)}${ev.game ? ' · What-if, not history' : ' · Really happened'}</div>
    <h2 id="ev-title">${esc(ev.title.replace(' (what-if)', ''))} ${helpLink('events')}</h2>
    <p>${esc(ev.text)}</p>
    ${ev.choices.map((c, i) => choiceButton(game, ev, c, i, real)).join('')}
    ${hide ? '<p class="history-note">You will see what really happened after you choose.</p>' : realBox(game, ev, real)}
    ${ev.game ? '' : historyToggle(mode)}
  </div>`;
}

// Independents: which states you are on the ballot in, and petition drives for the rest.
export function ballotSheet(game, queue = [], left = 0) {
  const e = getElection(game.year);
  const me = game.candidates[game.playerId];
  const closed = game.date >= ballotDeadline(game);
  const missing = e.states.filter(s => !onBallot(game, s.code)).sort((a, b) => b.ev - a.ev);
  const budget = budgetLeft(game, me, queue);
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="b-title">
    <h2 id="b-title">Ballot access ${helpLink('independent')}</h2>
    <p>On the ballot in <b>${e.states.length - missing.length} of ${e.states.length}</b> states. ${closed ? 'The deadline has passed: anywhere you are missing, you only get write-in votes.' : `Deadline: <b>${fmtDate(ballotDeadline(game))}</b>. Your organization adds states every week, smallest first; a petition drive adds one right away.`}</p>
    ${closed ? '' : missing.map(s => {
      const cost = petitionCost(game, s.code);
      const asked = queue.some(q => q.action === 'petition' && q.target === s.code);
      return `<button class="opt" data-act="qsheet" data-action="petition" data-target="${s.code}" ${asked || left < 1 || budget < cost ? 'disabled' : ''}>${esc(s.name)} (${s.ev} electoral votes)<small>${money(cost)} · 1 action${asked ? ' · already planned this week' : ''}</small></button>`;
    }).join('')}
    <button class="opt" data-act="close">Close</button></div>`;
}

export function vpSheet(game) {
  const e = getElection(game.year);
  const p = game.playerParty;
  if (p === 'I') {
    return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="vp-title">
    <div class="dateline">${fmtDate(game.date)}</div>
    <h2 id="vp-title">Pick a running mate ${helpLink('independent')}</h2>
    <p>Both parties have their tickets. Now choose yours. A running mate adds support in their home state.</p>
    ${(e.independent?.vpShortlist || []).map(v => `<button class="opt" data-act="vp" data-id="${v.id}">${esc(v.name)}
      <small>${esc(placeInfo(game.year, v.home).name)} (${placeInfo(game.year, v.home).ev} electoral votes) · ${ideologyWord(v.ideology)}</small></button>`).join('')}
  </div>`;
  }
  const conv = game.convention?.[p];
  const ballots = conv ? (conv.ballots > 1 ? `after ${conv.ballots} ballots` : 'on the first ballot') : '';
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="vp-title">
    <div class="dateline">${fmtDate(e.conventions[p])}</div>
    <h2 id="vp-title">You're the ${partyName(p)} nominee ${helpLink('conventions')}</h2>
    <p>The convention nominated you ${ballots}. Now pick a running mate. Their home state leans your way, and the ticket's balance matters.</p>
    ${e.vpShortlist[p].filter(v => v.name !== game.candidates[game.playerId]?.name).map(v => `<button class="opt" data-act="vp" data-id="${v.id}">${esc(v.name)}
      <small>${esc(placeInfo(game.year, v.home).name)} (${placeInfo(game.year, v.home).ev} electoral votes) · ${ideologyWord(v.ideology)}</small></button>`).join('')}
  </div>`;
}

// State picker for actions that need a target.
export function targetSheet(game, action, queue = []) {
  game = viewState(game);
  const e = getElection(game.year);
  const me = game.candidates[game.playerId];
  let loc = me.location;
  for (const q of queue) if (q.action === 'campaignState') loc = q.target;
  let rows;
  if (game.phase === 'general' || game.nominees[game.playerParty] === game.playerId) {
    rows = e.states.map(st => ({ code: st.code, name: st.name, m: generalMargin(game, st.code), ev: st.ev }))
      .sort((a, b) => Math.abs(a.m) / a.ev - Math.abs(b.m) / b.ev)
      .map(r => ({ code: r.code, label: r.name, note: `${r.ev} EV · ${r.m >= 0 ? 'D' : 'R'}+${Math.abs(r.m).toFixed(1)}` }));
  } else {
    const p = game.playerParty;
    const seen = new Set();
    rows = [];
    e.calendar.forEach((c, i) => {
      if (c.party !== p || game.contestsDone.includes(i) || seen.has(c.state)) return;
      seen.add(c.state);
      const poll = game.polls?.[p]?.states?.[c.state]?.[game.playerId];
      rows.push({ code: c.state, label: placeInfo(game.year, c.state).name, note: `${fmtShort(c.date)} · ${c.delegates} delegates${poll != null ? ` · you ${poll.toFixed(0)}%` : ''}` });
    });
  }
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="t-title">
    <h2 id="t-title">${ACTION_LABELS[action]}: where? ${helpLink('map')}</h2>
    <p class="muted">${action === 'runAds' && game.nominees[game.playerParty] === game.playerId ? 'Price depends on the state: bigger states cost more.' : `${money(COST[action])} each time.`}${game.phase === 'general' ? ' Sorted by how much a state could swing the race.' : ' Sorted by contest date.'}</p>
    ${rows.map(r => ({ ...r, note: action === 'campaignState' && slotCost(game, game.candidates[game.playerId], action, r.code, loc) > 1 ? `${r.note} · +1 action to travel` : r.note }))
      .map(r => `<button class="opt" data-act="target" data-action="${action}" data-code="${r.code}">${esc(r.label)}<small>${esc(r.note)}${action === 'runAds' ? ` · ${money(actionCost(game, game.candidates[game.playerId], action, r.code))}` : ''}</small></button>`).join('') || '<p>No states left to contest.</p>'}
    <button class="opt" data-act="close">Cancel</button>
  </div>`;
}

export function hireSheet(game, queue = []) {
  const e = getElection(game.year);
  const me = game.candidates[game.playerId];
  const staff = e.staff || [];
  const queued = queue.filter(q => q.action === 'recruit').map(q => staff.find(p => p.id === q.target)).filter(Boolean);
  const mine = staffOf(game, me.id);
  const filled = mine.length + queued.length;
  const jobs = Object.keys(ROLE_LABELS).map(role => {
    const d = ROLE_DETAIL[role];
    const have = mine.find(p => p.role === role);
    const coming = queued.find(p => p.role === role);
    const free = staff.filter(p => p.role === role && game.staff[p.id] === null);
    const better = have ? free.filter(p => p.skill > have.skill) : [];
    const body = have ? `<p class="who">On your team: <b>${esc(have.name.replace(' (game)', ''))}</b> <span class="stars">${stars(have.skill)}</span></p>${better.map(p => `<button class="opt" data-act="qsheet" data-action="recruit" data-target="${p.id}" ${budgetLeft(game, me, queue) < HIRE_COST ? 'disabled' : ''}>Upgrade to ${esc(p.name)} <span class="stars">${stars(p.skill)}</span><small>Replaces ${esc(have.name.replace(' (game)', ''))}</small></button>`).join('')}`
      : coming ? `<p class="who">Joining this week: <b>${esc(coming.name.replace(' (game)', ''))}</b></p>`
      : free.length ? free.map(p => `<button class="opt" data-act="qsheet" data-action="recruit" data-target="${p.id}" ${budgetLeft(game, me, queue) < HIRE_COST ? 'disabled' : ''}>Hire ${esc(p.name)} <span class="stars">${stars(p.skill)}</span></button>`).join('')
      : '<p class="who muted">Nobody available right now. Staff become free when a campaign folds.</p>';
    return `<div class="job ${have || coming ? 'done' : ''}"><h3>${ROLE_LABELS[role]}</h3><p>${esc(d.what)}</p>
      <p class="helps"><b>Helps:</b> ${esc(d.helps)}</p><p class="hurts"><b>Hurts:</b> ${esc(d.hurts)}</p>${body}</div>`;
  }).join('');
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="h-title">
    <h2 id="h-title">Hire staff ${helpLink('staff')}</h2>
    <p>${filled} of 6 jobs filled. Each hire costs <b>${money(HIRE_COST)}</b> up front plus <b>${money(WAGE)} a week</b> in wages, uses 1 action, and starts work when you end the week. One person per job. Stars (1 to 5) show skill: a ★★★★★ hire is much stronger than a ★★ one, and you can replace someone with a better person.</p>
    ${jobs}
    <button class="opt" data-act="close">Done</button></div>`;
}

const REGION_NAME = { NE: 'the Northeast', South: 'the South', Midwest: 'the Midwest', West: 'the West' };
function endorseFx(game, me, x) {
  const f = endorsementEffects(game, me, x);
  const helps = [`+${f.momentum} momentum now`, f.region ? `+${f.regionBoost} with primary voters in ${REGION_NAME[f.region]}, +${f.generalRegion} there in November` : ''];
  if (f.delegates) helps.unshift(`${f.delegates} of their delegates`);
  const odds = Math.round(endorsementChance(game, me, x) * 100);
  return `<small class="fx"><span class="good">Helps: ${helps.filter(Boolean).join(', ')}</span>${f.baggage ? `<span class="bad">Hurts: -${f.baggage} nationally in November (too far from swing voters)</span>` : ''}<span>Odds they say yes this week: about ${odds}%</span></small>`;
}

export function endorseSheet(game, queue = []) {
  const e = getElection(game.year);
  const me = game.candidates[game.playerId];
  const list = endorserList(game).filter(x => x.party === me.party && x.candidate !== me.id)
    .sort((a, b) => (b.candidate ? 1 : 0) - (a.candidate ? 1 : 0));
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="e-title">
    <h2 id="e-title">Ask for an endorsement ${helpLink('endorsements')}</h2>
    <p class="muted">Better odds with momentum, charisma, good polls, and views close to theirs. Each one shows what it does for you if they say yes.</p>
    ${list.map(x => {
      const who = game.endorsers[x.id];
      const asked = queue.some(q => q.action === 'seekEndorsement' && q.target === x.id);
      return `<button class="opt" data-act="qsheet" data-action="seekEndorsement" data-target="${x.id}" ${who || asked ? 'disabled' : ''}>${esc(x.name)}
        <small>${esc(x.title)}${who ? ` · endorsed ${esc(game.candidates[who].name)}` : asked ? ' · already asking this week' : ''}${x.candidate ? '' : ` · In ${game.year}: ${esc(x.real)}`}</small>
        ${who ? '' : endorseFx(game, me, x)}</button>`;
    }).join('')}
    <button class="opt" data-act="close">Cancel</button></div>`;
}

export function floorSheet(game) {
  const f = game.floor;
  const e = getElection(game.year);
  const me = game.candidates[game.playerId];
  const people = Object.values(game.candidates).filter(c => c.party === f.party && c.delegates > 0).sort((a, b) => b.delegates - a.delegates);
  const need = Math.min(e.delegatesToWin[f.party], Math.floor(people.reduce((a, c) => a + c.delegates, 0) / 2) + 1);
  const others = people.filter(c => c.id !== me.id);
  const vpable = others.filter(c => !c.uncommitted);
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="f-title">
    <div class="dateline">${fmtDate(e.conventions[f.party])} · Round ${f.round} of 3</div>
    <h2 id="f-title">Convention floor fight ${helpLink('conventions')}</h2>
    <p>${need} delegates wins. Make your move, then the roll call begins.</p>
    ${people.map(c => `<div class="next"><span>${esc(c.name)}${c.uncommitted ? '' : c.active ? '' : ' (released)'}</span><b>${c.delegates}</b></div>`).join('')}
    ${f.notes.length ? `<p class="muted" style="margin-top:.5rem">${esc(f.notes[f.notes.length - 1])}</p>` : ''}
    <h3 style="margin-top:1rem">Court delegates (${money(300)})</h3>
    ${others.map(c => `<button class="opt" data-act="floor" data-kind="court" data-id="${c.id}" ${me.money - 300 < diff(game).debtLimit ? 'disabled' : ''}>Work ${esc(c.name)}'s delegates<small>${c.active ? 'Pledged to a rival: only a few are soft' : c.uncommitted ? 'Uncommitted and up for grabs' : 'Released and up for grabs'}</small></button>`).join('')}
    ${f.vpPromise ? '' : `<h3 style="margin-top:1rem">Offer the vice presidency</h3>
    ${vpable.map(c => `<button class="opt" data-act="floor" data-kind="offerVP" data-id="${c.id}">Offer ${esc(c.name)} the VP slot<small>If they say yes, most of their delegates come with them</small></button>`).join('')}`}
    <h3 style="margin-top:1rem">Or</h3>
    ${others.some(c => c.active) ? '' : '<!-- no front-runner -->'}<button class="opt" data-act="floor" data-kind="rules" ${others.some(c => c.active) ? '' : 'disabled'}>Start a rules fight<small>Risky: win and you pull delegates from the leader; lose and some of yours walk</small></button>
    <button class="opt primary" data-act="floor" data-kind="callVote">Call the roll</button>
  </div>`;
}

const ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
const sign = (v, d = 1) => { const n = Number(v.toFixed(d)); return n ? `<span class="delta ${n > 0 ? 'up' : 'down'}">${n > 0 ? '+' : ''}${n.toFixed(d)}</span>` : '<span class="delta">0</span>'; };

// Finishing order of a debate and how each campaign moved because of it.
export function debateRanking(game, ld) {
  if (!ld?.ranking) return '';
  const n = ld.ranking.length;
  const pollLabel = ld.phase === 'primary' ? `${partyName(ld.party)} national poll` : 'National poll (ticket)';
  return `<table class="deb-rank"><thead><tr><th>Finish</th><th>Candidate</th>${ld.phase === 'primary' ? '<th>Momentum</th>' : ''}<th>${pollLabel.replace(' national poll', ' poll')}</th></tr></thead><tbody>
    ${ld.ranking.map(r => {
      const pid = r.ticket || r.id;
      const label = r.rank === 1 ? 'Won' : r.rank === n ? (n > 2 ? 'Last' : 'Lost') : ORD[r.rank - 1];
      const me = (r.ticket || r.id) === game.playerId || r.id === game.playerId || (game.vp?.[game.playerParty]?.id === r.id);
      return `<tr class="${me ? 'me' : ''}"><td><b>${label}</b></td><td><span class="dot" style="--c:${colorOf(game, pid)}"></span>${esc(r.name || game.candidates[r.id]?.name || '')}${me ? ' (you)' : ''}</td>
        ${ld.phase === 'primary' ? `<td>${sign(r.momentum, 0)}</td>` : ''}<td>${r.pollAfter.toFixed(1)}% ${sign(r.pollAfter - r.pollBefore)}</td></tr>`;
    }).join('')}</tbody></table>
    <p class="muted">${ld.phase === 'primary' ? `Winner +${DEBATE_MOMENTUM.first} momentum, runner-up +${DEBATE_MOMENTUM.second} (with 3 or more on stage), last place ${DEBATE_MOMENTUM.last}. Poll changes come from that momentum.` : ld.phase === 'vp' ? `The VP debate moves the national race by up to ${VP_DEBATE_MAX} points.` : `The winner gains up to ${GENERAL_DEBATE_MAX} points nationwide; a close debate moves less.`}</p>`;
}

export function debateSheet(game) {
  const e = getElection(game.year);
  const me = game.candidates[game.playerId];
  const live = game.liveDebate;
  const idx = live ? live.idx : game.pendingDebate;
  const d = e.debates[idx];
  const title = esc(d.title.replace(' (game)', ''));
  if (live?.result) {
    const w = game.candidates[live.result.winner];
    const won = w?.id === me.id;
    return `<div class="sheet debate" role="dialog" aria-modal="true" aria-labelledby="d-title">
      <div class="ribbon ${won ? '' : 'red'}"><b id="d-title">${won ? 'You won the debate' : `${esc(w?.name || 'Your opponent')} won the debate`}</b></div>
      <p>${title}${live.simulated ? ' (simulated)' : ''}. ${helpLink('debates')}</p>
      ${debateRanking(game, game.lastDebate)}
      <button class="primary" style="width:100%" data-act="debate-done">Continue</button></div>`;
  }
  const stage = debateField(game, d);
  if (!live) {
    return `<div class="sheet debate" role="dialog" aria-modal="true" aria-labelledby="d-title">
      <div class="dateline">${fmtDate(d.date)}</div>
      <h2 id="d-title">${title} ${helpLink('debates')}</h2>
      ${d.note ? `<p class="muted">${esc(d.note)}</p>` : ''}
      <div class="stage">${stage.map(c => pin(game, c.id, 'md')).join('')}</div>
      <p>Your debate prep: <b>${me.prep}</b> of 45. Play it yourself and answer ${DEBATE_ROUNDS} questions, or let it play out on its own.</p>
      <p class="advice-q ${advice(game).quality}">Your team's read on this crowd: <b>${{ strong: 'Strong', mixed: 'Hit or miss', shaky: 'Shaky' }[advice(game).quality]}</b>. ${{ strong: 'Their advice should be good.', mixed: 'Their advice could go either way.', shaky: 'Their advice may steer you wrong. Prep and a pollster or press secretary would help.' }[advice(game).quality]}</p>
      <button class="opt primary" data-act="debate" data-kind="play">Play the debate<small>Answer the moderator's questions yourself</small></button>
      <button class="opt" data-act="debate" data-kind="sim">Simulate it<small>Decided by debate skill, prep and luck</small></button></div>`;
  }
  const opts = debateOptions(game);
  const issueId = live.questions[live.round];
  const meter = debateMeter(live);
  const opp = rivalFor(game, live.round);
  const opening = rivalOpening(game);
  const pts = v => `<span class="delta ${v >= 0.5 ? 'up' : v <= -0.5 ? 'down' : ''}">${v >= 0 ? '+' : ''}${v.toFixed(0)}</span>`;
  const optBtns = opts.map((o, i) => `<button class="opt ${o.advised ? 'advised' : ''}" data-act="debate" data-kind="answer" data-i="${i}">${o.advised ? '<span class="tag">Your team says: go with this</span>' : ''}${esc(o.label)}<small>${esc(o.hint)}</small></button>`).join('');
  const meterHtml = `<div class="meter" aria-label="Audience reaction"><span>Audience</span><div class="track"><div class="fill" style="width:${meter}%"></div></div></div>`;
  const head = `<div class="dateline">${title} · Question ${live.round + 1} of ${DEBATE_ROUNDS}${opp ? ` · facing ${esc(opp.name)}` : ''} ${helpLink('debates')}</div>`;
  if (live.stage === 'comeback') {
    const x = live.exchange;
    return `<div class="sheet debate" role="dialog" aria-modal="true" aria-labelledby="d-title">
    ${head}${meterHtml}
    <p class="muted">"${esc(e.debateQuestions?.[issueId] || issueId)}"</p>
    <div class="exchange">
      ${live.last.opening ? `<p class="line them"><span class="dot" style="--c:${colorOf(game, x.id)}"></span>${esc(live.last.opening)}</p>` : ''}
      <p class="line you"><b>You:</b> ${esc(live.last.answer)} ${pts(live.last.points)}<br><span class="muted">${esc(live.last.feedback)}</span></p>
      <p class="line them"><span class="dot" style="--c:${colorOf(game, x.id)}"></span>${esc(x.text)}</p>
    </div>
    <h2 id="d-title">How do you respond?</h2>
    ${optBtns}
  </div>`;
  }
  return `<div class="sheet debate" role="dialog" aria-modal="true" aria-labelledby="d-title">
    ${head}
    ${live.last ? `<div class="last"><p class="muted">Last exchange: ${esc(live.last.answer)} ${pts(live.last.points)}</p><p><b>${esc(live.last.feedback)}</b></p></div>` : ''}
    ${meterHtml}
    <h2 id="d-title">"${esc(e.debateQuestions?.[issueId] || issueId)}"</h2>
    ${opening ? `<div class="exchange"><p class="line them"><span class="dot" style="--c:${colorOf(game, opening.id)}"></span>${esc(opening.text)}</p></div>` : `<p class="muted">The moderator asks you first.</p>`}
    ${optBtns}
  </div>`;
}

export function withdrawSheet() {
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="w-title">
    <h2 id="w-title">Drop out of the race?</h2>
    <p>This ends your campaign. You can start a new one afterward.</p>
    <button class="opt" data-act="withdraw">Drop out</button>
    <button class="opt primary" data-act="close">Keep campaigning</button>
  </div>`;
}

// Send one surrogate somewhere (or back to auto).
export function surrogateSheet(game, sid) {
  const me = game.candidates[game.playerId];
  const s = surrogatePlan(game, me).find(x => x.id === sid);
  if (!s) return '';
  const e = getElection(game.year);
  const v = viewState(game);
  const fall = me.party === 'I' || game.nominees[me.party] === me.id;
  const seen = new Set();
  const rows = fall
    ? e.states.map(st => ({ code: st.code, name: st.name, m: generalMargin(v, st.code), ev: st.ev }))
      .sort((a, b) => Math.abs(a.m) / a.ev - Math.abs(b.m) / b.ev)
      .map(r => ({ code: r.code, label: r.name, note: `${r.ev} EV · ${r.m >= 0 ? 'D' : 'R'}+${Math.abs(r.m).toFixed(1)}` }))
    : e.calendar.filter((c, i) => c.party === me.party && !game.contestsDone.includes(i) && !seen.has(c.state) && seen.add(c.state))
      .map(c => ({ code: c.state, label: placeInfo(game.year, c.state).name, note: `${fmtShort(c.date)} · ${c.delegates} delegates` }));
  const home = rows.find(r => r.code === s.home);
  const list = home ? [home, ...rows.filter(r => r !== home)] : rows;
  const cur = (game.surrogates || {})[sid] || 'auto';
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="s-title">
    <h2 id="s-title">Send ${esc(s.name)} ${helpLink('actions')}</h2>
    <p class="muted">${esc(s.role)}. Campaigns for you every week for free, about ${Math.round(s.power * 10 / 11) * 10}% of one of your rallies, and double in ${esc(placeInfo(game.year, s.home)?.name || s.home)}, their home state.</p>
    <button class="opt ${cur === 'auto' ? 'primary' : ''}" data-act="surr-set" data-id="${sid}" data-code="auto">Auto<small>${fall ? 'Goes wherever the race is closest' : 'Goes to your next contest'} each week</small></button>
    ${list.map(r => `<button class="opt ${cur === r.code ? 'primary' : ''}" data-act="surr-set" data-id="${sid}" data-code="${r.code}">${esc(r.label)}<small>${esc(r.note)}${r.code === s.home ? ' · home state: counts double' : ''}</small></button>`).join('') || '<p>No states left.</p>'}
    <button class="opt" data-act="close">Cancel</button>
  </div>`;
}
