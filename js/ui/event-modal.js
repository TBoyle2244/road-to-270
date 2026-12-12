import { getElection } from '../data/index.js';
import { getEvent } from '../engine/events.js';
import { generalMargin } from '../engine/general.js';
import { placeInfo, money } from '../engine/util.js';
import { ACTION_LABELS, COST, slotCost } from '../engine/actions.js';
import { staffOf, ROLE_LABELS, ROLE_HELP, HIRE_COST } from '../engine/staff.js';
import { esc, fmtDate, fmtShort, partyName } from './common.js';
import { ideologyWord } from './setup.js';

export function eventSheet(game, id) {
  const ev = getEvent(game.year, id);
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="ev-title">
    <div class="dateline">${fmtDate(ev.date)}${ev.game ? ' · What-if, not history' : ' · Really happened'}</div>
    <h2 id="ev-title">${esc(ev.title.replace(' (what-if)', ''))}</h2>
    <p>${esc(ev.text)}</p>
    ${ev.choices.map((c, i) => `<button class="opt" data-act="choose" data-id="${ev.id}" data-i="${i}">${esc(c.label)}</button>`).join('')}
  </div>`;
}

export function vpSheet(game) {
  const e = getElection(game.year);
  const p = game.playerParty;
  const conv = game.convention?.[p];
  const ballots = conv ? (conv.ballots > 1 ? `after ${conv.ballots} ballots` : 'on the first ballot') : '';
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="vp-title">
    <div class="dateline">${fmtDate(e.conventions[p])}</div>
    <h2 id="vp-title">You're the ${partyName(p)} nominee</h2>
    <p>The convention nominated you ${ballots}. Now pick a running mate. Their home state leans your way, and the ticket's balance matters.</p>
    ${e.vpShortlist[p].map(v => `<button class="opt" data-act="vp" data-id="${v.id}">${esc(v.name)}
      <small>${esc(placeInfo(game.year, v.home).name)} (${placeInfo(game.year, v.home).ev} electoral votes) · ${ideologyWord(v.ideology)}</small></button>`).join('')}
  </div>`;
}

// State picker for actions that need a target.
export function targetSheet(game, action, queue = []) {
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
    <h2 id="t-title">${ACTION_LABELS[action]}: where?</h2>
    <p class="muted">${money(COST[action])} each time.${game.phase === 'general' ? ' Sorted by how much a state could swing the race.' : ' Sorted by contest date.'}</p>
    ${rows.map(r => ({ ...r, note: action === 'campaignState' && slotCost(game, game.candidates[game.playerId], action, r.code, loc) > 1 ? `${r.note} · +1 action to travel` : r.note }))
      .map(r => `<button class="opt" data-act="target" data-action="${action}" data-code="${r.code}">${esc(r.label)}<small>${esc(r.note)}</small></button>`).join('') || '<p>No states left to contest.</p>'}
    <button class="opt" data-act="close">Cancel</button>
  </div>`;
}

export function hireSheet(game, queue = []) {
  const e = getElection(game.year);
  const me = game.candidates[game.playerId];
  const queued = queue.filter(q => q.action === 'recruit').map(q => (e.staff || []).find(p => p.id === q.target)).filter(Boolean);
  const taken = new Set([...staffOf(game, me.id), ...queued].map(p => p.role));
  const free = (e.staff || []).filter(p => game.staff[p.id] === null && !taken.has(p.role));
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="h-title">
    <h2 id="h-title">Hire someone</h2>
    <p class="muted">${money(HIRE_COST)} to hire, then wages every week. One person per job. Staff from campaigns that fold become free.</p>
    ${free.map(p => `<button class="opt" data-act="qsheet" data-action="recruit" data-target="${p.id}">${esc(p.name)}<small>${ROLE_LABELS[p.role]}: ${ROLE_HELP[p.role]}</small></button>`).join('') || '<p>Nobody is available right now.</p>'}
    <button class="opt" data-act="close">Cancel</button></div>`;
}

export function endorseSheet(game, queue = []) {
  const e = getElection(game.year);
  const me = game.candidates[game.playerId];
  const list = (e.endorsers || []).filter(x => x.party === me.party);
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="e-title">
    <h2 id="e-title">Ask for an endorsement</h2>
    <p class="muted">Better odds with momentum, charisma, good polls, and views close to theirs. A win boosts you in their part of the country.</p>
    ${list.map(x => {
      const who = game.endorsers[x.id];
      const asked = queue.some(q => q.action === 'seekEndorsement' && q.target === x.id);
      return `<button class="opt" data-act="qsheet" data-action="seekEndorsement" data-target="${x.id}" ${who || asked ? 'disabled' : ''}>${esc(x.name)}
        <small>${esc(x.title)}${who ? ` · endorsed ${esc(game.candidates[who].name)}` : asked ? ' · already asking this week' : ''} · In 1976: ${esc(x.real)}</small></button>`;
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
  return `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="f-title">
    <div class="dateline">${fmtDate(e.conventions[f.party])} · Round ${f.round} of 3</div>
    <h2 id="f-title">Convention floor fight</h2>
    <p>${need} delegates wins. Make your move, then the roll call begins.</p>
    ${people.map(c => `<div class="next"><span>${esc(c.name)}${c.active ? '' : ' (released)'}</span><b>${c.delegates}</b></div>`).join('')}
    ${f.notes.length ? `<p class="muted" style="margin-top:.5rem">${esc(f.notes[f.notes.length - 1])}</p>` : ''}
    <h3 style="margin-top:1rem">Court delegates (${money(300)})</h3>
    ${others.map(c => `<button class="opt" data-act="floor" data-kind="court" data-id="${c.id}" ${me.money < 300 ? 'disabled' : ''}>Work ${esc(c.name)}'s delegates<small>${c.active ? 'Pledged to a rival: only a few are soft' : 'Released and up for grabs'}</small></button>`).join('')}
    ${f.vpPromise ? '' : `<h3 style="margin-top:1rem">Offer the vice presidency</h3>
    ${others.map(c => `<button class="opt" data-act="floor" data-kind="offerVP" data-id="${c.id}">Offer ${esc(c.name)} the VP slot<small>If they say yes, most of their delegates come with them</small></button>`).join('')}`}
    <h3 style="margin-top:1rem">Or</h3>
    ${others.some(c => c.active) ? '' : '<!-- no front-runner -->'}<button class="opt" data-act="floor" data-kind="rules" ${others.some(c => c.active) ? '' : 'disabled'}>Start a rules fight<small>Risky: win and you pull delegates from the leader; lose and some of yours walk</small></button>
    <button class="opt primary" data-act="floor" data-kind="callVote">Call the roll</button>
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
