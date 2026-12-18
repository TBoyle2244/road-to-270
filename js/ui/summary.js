// "Week over" card: what changed for each contender this week.
import { getElection } from '../data/index.js';
import { money, placeInfo } from '../engine/util.js';
import { esc, pin, colorOf, partyName, helpLink } from './common.js';
import { projectedEV, indieRace, viewState } from './board.js';
import { debateRanking } from './event-modal.js';

const delta = (n, digits = 0) => {
  const v = Number(n.toFixed(digits));
  if (!v) return '';
  return `<span class="delta ${v > 0 ? 'up' : 'down'}">${v > 0 ? '+' : ''}${v.toFixed(digits)}</span>`;
};

export function summarySheet(prev, next) {
  const e = getElection(next.year);
  const general = next.phase === 'general' || (next.phase === 'results' && next.results);
  let cards = '';
  if (next.playerParty === 'I' && next.phase !== 'results') {
    const a = indieRace(prev), b = indieRace(next);
    const vp = viewState(next);
    cards = card(next, next.playerId, `${b.pct.I.toFixed(0)}%`, `national · ${b.ev.I} electors`, delta(b.pct.I - a.pct.I), next.candidates[next.playerId].spent || 0)
      + ['D', 'R'].filter(p => vp.nominees[p]).map(p => card(vp, vp.nominees[p], `${b.pct[p].toFixed(0)}%`, `national · ${b.ev[p]} electors`, delta(b.pct[p] - a.pct[p]), vp.candidates[vp.nominees[p]].spent || 0)).join('');
  } else if (general && next.nominees.D && next.nominees.R && prev.nominees.D && prev.nominees.R) {
    const a = projectedEV(prev), b = projectedEV(next);
    cards = ['D', 'R'].map(p => {
      const id = next.nominees[p], c = next.candidates[id];
      return card(next, id, b[p], 'electors', delta(b[p] - a[p]), c.spent || 0);
    }).join('');
  } else {
    const party = next.playerParty;
    const ids = Object.values(next.candidates)
      .filter(c => c.party === party && (c.active || prev.candidates[c.id].active))
      .sort((x, y) => y.delegates - x.delegates || (next.polls?.[party]?.national?.[y.id] || 0) - (next.polls?.[party]?.national?.[x.id] || 0))
      .slice(0, 3).map(c => c.id);
    if (!ids.includes(next.playerId)) ids.push(next.playerId);
    cards = ids.map(id => {
      const c = next.candidates[id];
      const poll = next.polls?.[party]?.national?.[id] ?? 0, was = prev.polls?.[party]?.national?.[id] ?? poll;
      return next.contestsDone.length
        ? card(next, id, c.delegates, 'delegates', delta(c.delegates - prev.candidates[id].delegates), c.spent || 0, `${poll.toFixed(0)}% ${delta(poll - was)}`)
        : card(next, id, `${poll.toFixed(0)}%`, 'national poll', delta(poll - was), c.spent || 0);
    }).join('');
  }
  const newResults = next.contestsDone.filter(i => !prev.contestsDone.includes(i)).map(i => {
    const ct = e.calendar[i], r = next.contestResults[i];
    return `<li>${esc(placeInfo(next.year, ct.state).name)} (${ct.party === 'D' ? 'Dem' : 'Rep'}): <b>${esc(next.candidates[r.winner].name)}</b> ${r.shares[r.winner].toFixed(0)}%</li>`;
  });
  const news = next.log.slice(prev.log.length).filter(l => !/ wins with /.test(l.text)).slice(-4)
    .map(l => `<li>${esc(l.text)}</li>`);
  return `<div class="sheet weekover" role="dialog" aria-modal="true" aria-labelledby="w-title">
    <div class="ribbon red"><b id="w-title">Week ${prev.week + 1} over</b>${helpLink('week')}</div>
    <div class="wo-cards">${cards}</div>
    ${next.lastDebate && next.lastDebate.date !== prev.lastDebate?.date ? `<h3>${esc(next.lastDebate.title.replace(' (game)', ''))}</h3>${debateRanking(next, next.lastDebate)}` : ''}
    ${newResults.length ? `<h3>Results</h3><ul class="log">${newResults.join('')}</ul>` : ''}
    ${news.length ? `<h3>Headlines</h3><ul class="log">${news.join('')}</ul>` : ''}
    <button class="primary" style="width:100%;margin-top:1rem" data-act="summary-ok">Continue</button>
  </div>`;
}

function card(game, id, big, label, d, spent, extra = '') {
  const c = game.candidates[id];
  return `<div class="wo-card" style="--c:${colorOf(game, id)}">
    ${pin(game, id, 'md')}
    <div class="wo-num"><small>${label}</small><b>${big}</b>${d}</div>
    <div class="wo-meta"><span>${esc(c.name)}${id === game.playerId ? ' (you)' : ''}</span>
    <span>Spent ${money(spent)}${extra ? ` · poll ${extra}` : ''}</span></div></div>`;
}

export { partyName };
