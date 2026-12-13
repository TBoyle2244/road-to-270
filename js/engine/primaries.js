import { getElection } from '../data/index.js';
import { clone, activeIn, log, placeInfo, daysBetween } from './util.js';
import { primaryShares } from './polls.js';
import { gauss } from './rng.js';
import { releaseStaff } from './staff.js';
import { diff } from './difficulty.js';

export const THRESHOLD = 15;
export const DEBT_LIMIT = -200;
export const CRISIS_WEEKS = 3; // weeks to get back above the debt limit // campaigns can run some debt before they fold

// Delegates from vote shares under one contest rule.
//   proportional: everyone over the threshold splits by vote share (largest remainder)
//   wta: statewide winner takes all
//   district: "loophole" primary, each ~3-delegate congressional district goes to its own winner
export function allocate(shares, delegates, rule, rand = Math.random, threshold = THRESHOLD) {
  const ids = Object.keys(shares);
  if (!ids.length) return {};
  if (rule === 'wta') {
    const top = ids.reduce((a, b) => (shares[b] > shares[a] ? b : a));
    return { [top]: delegates };
  }
  if (rule === 'district') {
    const districts = Math.max(1, Math.round(delegates / 3));
    const out = {};
    let given = 0;
    for (let d = 0; d < districts; d++) {
      const n = d === districts - 1 ? delegates - given : Math.floor(delegates / districts);
      given += n;
      const local = Object.fromEntries(ids.map(id => [id, Math.max(0, shares[id] + gauss(rand) * 7)]));
      const top = ids.reduce((a, b) => (local[b] > local[a] ? b : a));
      out[top] = (out[top] || 0) + n;
    }
    return out;
  }
  let eligible = ids.filter(id => shares[id] >= threshold);
  if (!eligible.length) eligible = ids;
  const total = eligible.reduce((s, id) => s + shares[id], 0) || 1;
  const raw = eligible.map(id => ({ id, q: (shares[id] / total) * delegates }));
  const out = {};
  let given = 0;
  for (const r of raw) { out[r.id] = Math.floor(r.q); given += out[r.id]; }
  raw.sort((a, b) => (b.q - Math.floor(b.q)) - (a.q - Math.floor(a.q)));
  for (let i = 0; given < delegates; i = (i + 1) % raw.length) { out[raw[i].id] += 1; given += 1; }
  for (const id in out) if (!out[id]) delete out[id];
  return out;
}

// Mutates state.
export function runContestInPlace(state, idx, rand) {
  const contest = getElection(state.year).calendar[idx];
  state.contestsDone.push(idx);
  const cands = activeIn(state, contest.party);
  if (!cands.length) return;
  const base = primaryShares(state, cands, contest.state);
  const noisy = {};
  let sum = 0;
  for (const id in base) { noisy[id] = Math.max(0.5, base[id] * (1 + gauss(rand) * 0.12)); sum += noisy[id]; }
  for (const id in noisy) noisy[id] = (noisy[id] / sum) * 100;
  const e = getElection(state.year);
  const alloc = contest.rule === 'uncommitted'
    ? { [`uncommitted-${contest.party}`]: contest.delegates }
    : allocate(noisy, contest.delegates, contest.rule, rand, e.thresholds?.[contest.party] ?? THRESHOLD);
  for (const id in alloc) if (state.candidates[id]) state.candidates[id].delegates += alloc[id];

  const order = Object.keys(noisy).sort((a, b) => noisy[b] - noisy[a]);
  const early = state.contestsDone.filter(i => getElection(state.year).calendar[i].party === contest.party).length <= 4;
  order.forEach((id, i) => {
    const c = state.candidates[id];
    c.momentum = Math.max(-10, Math.min(15, c.momentum + (i === 0 ? (early ? 6 : 3) : i === 1 ? 1 : -1)));
  });
  state.contestResults = state.contestResults || {};
  state.contestResults[idx] = { shares: noisy, alloc, winner: order[0] };
  const place = placeInfo(state.year, contest.state).name;
  log(state, `${place} ${contest.party === 'D' ? 'Democratic' : 'Republican'} ${contest.type}: ${state.candidates[order[0]].name} wins with ${noisy[order[0]].toFixed(0)}%.`);
}

// Superdelegates (party leaders and elected officials who go to the convention unpledged). An election
// can list them in its data (`superdelegates: { D: { count, date } }`). On that date they declare,
// leaning hard toward whoever leads in delegates: each candidate's share follows delegates^SUPER_PULL.
export const SUPER_PULL = 3;
export function superdelegatesInPlace(state) {
  const e = getElection(state.year);
  for (const [party, sd] of Object.entries(e.superdelegates || {})) {
    state.superDone = state.superDone || {};
    if (state.superDone[party] || state.date < sd.date || state.nominees[party]) continue;
    state.superDone[party] = true;
    const cands = activeIn(state, party).filter(c => c.delegates > 0);
    if (!cands.length) continue;
    const w = cands.map(c => c.delegates ** SUPER_PULL);
    const total = w.reduce((a, b) => a + b, 0);
    let given = 0;
    const order = cands.map((c, i) => [c, w[i]]).sort((a, b) => b[1] - a[1]);
    const got = order.map(([c, wt], i) => {
      const n = i === order.length - 1 ? sd.count - given : Math.round((sd.count * wt) / total);
      c.delegates += n; given += n;
      return `${c.name} ${n}`;
    });
    log(state, `The ${sd.count} ${e.parties[party]} superdelegates declare: ${got.join(', ')}.`);
  }
}

export function runContest(input, idx, rand) {
  const state = clone(input);
  runContestInPlace(state, idx, rand);
  return state;
}

function endRun(state, type, text) {
  state.phase = 'results';
  state.outcome = { type, text };
  log(state, text);
}

// Mutates state.
export function checkDropoutsInPlace(state) {
  const e = getElection(state.year);
  const me = state.candidates[state.playerId];
  if (state.phase === 'results') return;
  if (!state.spectator && !me.active && me.exitReason === 'withdrew') return endRun(state, 'withdrew', `${me.name} withdraws from the race.`);
  if (!state.spectator) {
    const limit = diff(state).debtLimit;
    if (me.money >= limit && me.crisis) { me.crisis = 0; log(state, `${me.name}'s campaign is out of its money crisis.`); }
    else if (me.money < limit && !me.crisis && !state.nominees[me.party]) {
      // Money crisis: staff walk out and the press smells blood, but you get a few weeks to recover.
      me.crisis = CRISIS_WEEKS;
      releaseStaff(state, me.id, { keepEndorsers: true });
      me.momentum -= 5;
      me.org = Math.max(10, me.org - 10);
      log(state, `Money crisis: ${me.name}'s senior staff quit over unpaid bills. Get back above -$${-limit}K within ${CRISIS_WEEKS} weeks or the campaign folds.`);
    } else if (me.money < limit && me.crisis === 1 && !state.nominees[me.party]) {
      me.active = false; me.exitReason = 'out of money';
      return endRun(state, 'withdrew', `${me.name} never climbed out of debt and drops out.`);
    } else if (me.money < limit && me.crisis > 1) me.crisis -= 1;
  }
  if (state.nominees.D && state.nominees.R) return;
  for (const party of ['D', 'R']) {
    if (state.nominees[party]) continue;
    const need = e.delegatesToWin[party];
    const held = e.calendar.filter((c, i) => c.party === party && state.contestsDone.includes(i)).length;
    const leader = activeIn(state, party).reduce((a, c) => (!a || c.delegates > a.delegates ? c : a), null);
    for (const c of activeIn(state, party)) {
      if (c.id === state.playerId) continue;
      const poll = state.polls?.[party]?.national?.[c.id] ?? 100;
      let reason = null;
      if (c.money < DEBT_LIMIT) reason = 'out of money';
      else if (c.entryDate && daysBetween(c.entryDate, state.date) < 42) reason = null; // late entrants get six weeks
      else if (held >= 4 && poll < 4 && c.delegates < need * 0.05) reason = 'low support';
      else if (held >= 10 && poll < 9 && c.delegates < need * 0.1) reason = 'low support';
      else if (held >= 20 && poll < 14 && c.delegates < need * 0.2) reason = 'low support';
      else if (leader && leader.id !== c.id && leader.delegates >= need && c.delegates < need * 0.2) reason = 'nomination clinched';
      if (reason) {
        c.active = false; c.exitReason = reason;
        releaseStaff(state, c.id);
        log(state, `${c.name} drops out (${reason}).`);
      }
    }
  }
}

export function checkDropouts(input) {
  const state = clone(input);
  checkDropoutsInPlace(state);
  return state;
}
