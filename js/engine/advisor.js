// "Plan my week": the campaign manager fills the player's empty action slots, each with one plain reason.
// Read-only: it never changes the game and never draws a random number, so the same situation
// always gets the same plan. It is meant to be sensible but beatable: it never runs attack ads,
// switches a position, drops out or spends into debt.
import { getElection } from '../data/index.js';
import { daysBetween, money, placeInfo, regionOf } from './util.js';
import { ACTIONS_PER_WEEK } from './state.js';
import { NATIONAL_TV, actionCost, budgetLeft, planCost, planSlots, slotCost, fundraiseGain, weeklyCost } from './actions.js';
import { upcomingTargets } from './ai.js';
import { playerInDebate } from './debatePlay.js';
import { generalMargin, thirdPartyShare } from './general.js';
import { likelyNominees, indieShare, threeWay, onBallot, ballotDeadline } from './independent.js';
import { bestEndorser, endorsementChance, staffOf, ROLE_LABELS, HIRE_COST } from './staff.js';
import { issueRanking } from './issues.js';
import { LIMITS } from './limits.js';
import { inGeneral, privateGeneralFor } from './finance.js';

const SOON = 14;          // days: a debate this close is worth preparing for
const AD_WINDOW = 28;     // days: TV ads fade fast, so only buy them near a primary
const REGION = { NE: 'the Northeast', South: 'the South', Midwest: 'the Midwest', West: 'the West' };
const pct = v => `${v.toFixed(0)}%`;
const day = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

// When the manager may call a vote "soon" or a race "close".
export const SOON_VOTE = 14;   // days until a primary
export const CLOSE_POLL = 8;   // points between you and the top rival in a primary poll
export const CLOSE_FALL = 3;   // points between you and the leader in November
export const BIG_STATE = 15;   // electoral votes

// The plain words that say why a primary state is worth a visit. Every branch is true by the numbers.
export function primaryWhy({ days, mine, theirs, next, delegates }) {
  const close = Math.abs(mine - theirs) <= CLOSE_POLL, soon = days <= SOON_VOTE;
  if (soon && close) return 'it votes soon and the race is close';
  if (soon) return 'it votes soon';
  if (close) return 'the race is close';
  if (next) return "it's one of the next to vote";
  if (mine > theirs) return "you're ahead there, so hold it";
  return `it's worth ${delegates} delegates`;
}

// The same for November. gap is your lead (negative when you trail).
export function fallWhy({ gap, ev }) {
  const close = Math.abs(gap) <= CLOSE_FALL, big = ev >= BIG_STATE;
  if (big && close) return "a big state and it's close";
  if (close) return 'the race is close';
  if (big) return "it's a big state";
  if (gap > 0) return "you're ahead there, so hold it";
  return 'its electoral votes are worth a try';
}

// The other party's likely nominee, the same one the map assumes while you wait for their convention.
function view(state) {
  if (state.nominees.D && state.nominees.R) return state;
  const me = state.candidates[state.playerId];
  if (me.party === 'I') return { ...state, nominees: likelyNominees(state) };
  const p = me.party === 'D' ? 'R' : 'D';
  const lead = Object.values(state.candidates).filter(c => c.party === p && !c.uncommitted && (c.active || c.delegates > 0))
    .sort((a, b) => b.delegates - a.delegates)[0];
  return { ...state, nominees: { ...state.nominees, [p]: lead?.id } };
}

// Primary states worth a visit, best first.
function primaryStates(state, me) {
  const polls = state.polls?.[me.party]?.states || {};
  const nextDates = [...new Set(getElection(state.year).calendar
    .filter((c, i) => c.party === me.party && !state.contestsDone.includes(i) && c.date > state.date).map(c => c.date))].sort().slice(0, 2);
  return upcomingTargets(state, me.party, 12).filter(t => t.date > state.date).map(t => {
    const poll = polls[t.state] || {};
    const mine = poll[me.id] || 0;
    const [rival, theirs] = Object.entries(poll).filter(([id]) => id !== me.id).sort((a, b) => b[1] - a[1])[0] || [];
    const name = placeInfo(state.year, t.state).name;
    const who = rival && state.candidates[rival] ? `, ${state.candidates[rival].name} ${pct(theirs)}` : '';
    return {
      code: t.state, name, days: daysBetween(state.date, t.date),
      score: t.value / (1 + Math.abs((theirs || 0) - mine) / 20),
      // Judge "close" on the rounded numbers the player can see.
      facts: `${primaryWhy({ days: daysBetween(state.date, t.date), mine: Math.round(mine), theirs: Math.round(theirs || 0), next: nextDates.includes(t.date), delegates: t.delegates })}. ${day(t.date)}, you ${pct(mine)}${who}.`,
    };
  });
}

// November states worth a visit: many electoral votes and a tight race.
function novemberStates(state, me) {
  const v = view(state);
  return getElection(state.year).states.map(st => {
    let gap, facts;
    if (me.party === 'I') {
      const sh = threeWay(generalMargin(v, st.code), indieShare(v, st.code), thirdPartyShare(v, st.code));
      gap = Math.max(sh.D, sh.R) - sh.I;
      const lead = Math.round(sh.I) - Math.max(Math.round(sh.D), Math.round(sh.R));
      facts = `${fallWhy({ gap: lead, ev: st.ev })}. ${st.ev} electoral votes, you ${pct(sh.I)}, D ${pct(sh.D)}, R ${pct(sh.R)}.`;
      // A state you can't appear on the ballot in is not worth much.
      if (!onBallot(state, st.code) && state.date >= ballotDeadline(state)) return null;
    } else {
      const m = generalMargin(v, st.code) * (me.party === 'D' ? 1 : -1);
      gap = m;
      const lead = Math.abs(m).toFixed(1);
      facts = `${fallWhy({ gap: Number(m.toFixed(1)), ev: st.ev })}. ${st.ev} electoral votes, ${lead === '0.0' ? 'dead even' : m > 0 ? `you lead by ${lead}` : `you trail by ${lead}`}.`;
    }
    return { code: st.code, name: st.name, days: null, score: st.ev / (1 + Math.abs(gap) / (me.party === 'I' ? 3 : 1)), facts };
  }).filter(Boolean).sort((a, b) => b.score - a.score || a.code.localeCompare(b.code));
}

function nextDebate(state, me, nominee) {
  const e = getElection(state.year);
  return (e.debates || []).map((d, i) => ({ d, i })).filter(({ d, i }) =>
    !state.debatesDone.includes(i) && d.date > state.date && daysBetween(state.date, d.date) <= SOON
    && (d.phase === 'primary' ? !nominee && d.party === me.party : state.phase === 'general' || !!d.presumptive)
    && playerInDebate(state, d)).sort((a, b) => a.d.date.localeCompare(b.d.date))[0]?.d || null;
}

// Returns the picks to add after what the player has already queued: [{ action, target?, why }].
export function planWeek(state, queue = []) {
  const me = state.candidates[state.playerId];
  if (!me?.active || state.phase === 'results') return [];
  const e = getElection(state.year);
  const indie = me.party === 'I';
  const nominee = !indie && state.nominees[me.party] === me.id;
  const november = indie || nominee || state.phase === 'general';
  const publicFunds = inGeneral(state, me) && !privateGeneralFor(state, me);
  const gain = fundraiseGain(state, me);
  const weekly = weeklyCost(state, me);
  const weeksLeft = Math.max(1, Math.ceil(daysBetween(state.date, e.electionDay) / 7));

  const picks = [];
  const plan = () => [...queue, ...picks];
  const has = (action, target) => plan().some(p => p.action === action && (target === undefined || p.target === target));
  const room = () => ACTIONS_PER_WEEK - planSlots(state, me, plan());
  const location = () => plan().reduce((loc, p) => (p.action === 'campaignState' ? p.target : loc), me.location);
  // Money the manager is willing to spend: never more than is in the bank after this week's bills.
  const spendable = () => (me.crisis ? 0 : Math.min(budgetLeft(state, me, plan()), me.money - planCost(plan(), state, me) - weekly));
  // Public funds must last until Election Day, so big buys are paced.
  const allowance = publicFunds ? Math.max(0, me.money / weeksLeft - weekly) * 1.2 : Infinity;
  const bigBuy = (cost, cushion = 0) => cost + cushion <= spendable() && planCost(plan(), state, me) + cost <= allowance;

  // Adds a pick if it fits the slots and the money. Free actions are always affordable.
  const add = (action, target, why) => {
    const slots = slotCost(state, me, action, target, location());
    const cost = actionCost(state, me, action, target);
    if (slots > room() || (cost > 0 && cost > spendable())) return false;
    picks.push(target ? { action, target, why } : { action, why });
    return true;
  };

  const cash = `you have ${me.money < 0 ? '-' : ''}${money(Math.abs(me.money))} and weekly costs are ${money(weekly)}`;
  const broke = !!me.crisis || me.money - weekly <= 0;
  const prep = () => {
    const d = !has('debatePrep') && me.prep < LIMITS.prep && nextDebate(state, me, nominee);
    if (d) add('debatePrep', null, `Debate prep: there's a debate on ${day(d.date)} and your prep is ${Math.round(me.prep)} of ${LIMITS.prep}.`);
  };

  // Broke or in a money crisis: free actions only.
  if (broke) {
    prep();
    if (gain > 0) while (room() > 0) {
      if (!add('fundraise', null, `Raise money: ${me.crisis ? "you're in a money crisis" : cash}. It costs nothing.`)) break;
    }
    return picks.slice();
  }

  if (gain > 0 && !has('fundraise') && me.money - weekly < 250) add('fundraise', null, `Raise money: ${cash}.`);

  // Independents: get on the big ballots before the deadline.
  if (indie && !state.ballotClosed && state.date < ballotDeadline(state)) {
    const weeks = Math.ceil(daysBetween(state.date, ballotDeadline(state)) / 7);
    const missing = e.states.filter(s => !onBallot(state, s.code) && !has('petition', s.code)).sort((a, b) => b.ev - a.ev || a.code.localeCompare(b.code));
    let want = has('petition') ? 0 : weeks <= 6 ? 2 : 1;
    for (const s of missing) {
      if (!want) break;
      if (add('petition', s.code, `Petition drive in ${s.name}: you're not on the ballot there (${s.ev} electoral votes); deadline ${day(ballotDeadline(state))}.`)) want--;
    }
  }

  prep();

  // Rallies: the best state, favoring ones that don't need a travel day.
  const targets = november ? novemberStates(state, me) : primaryStates(state, me);
  const rally = () => {
    const from = location();
    const best = targets.slice(0, 10).filter(t => !has('campaignState', t.code) && slotCost(state, me, 'campaignState', t.code, from) <= room())
      .map(t => ({ ...t, value: t.score / slotCost(state, me, 'campaignState', t.code, from) }))
      .sort((a, b) => b.value - a.value)[0];
    return !!best && add('campaignState', best.code, `Rally in ${best.name}: ${best.facts}`);
  };
  // An independent's manager rests one week in three, for the same reason as below.
  if (!has('campaignState') && !(indie && state.week % 3 === 2)) rally();

  // One more thing, rotating week by week so each button gets its turn.
  const extras = [
    () => { // TV ads in a second state
      const t = targets.find(x => !has('campaignState', x.code) && !has('runAds', x.code) && (x.days === null || x.days <= AD_WINDOW));
      if (!t || has('runAds') || !bigBuy(actionCost(state, me, 'runAds', t.code), 150)) return false;
      return add('runAds', t.code, `TV ads (no travel) in ${t.name}: ${t.facts}`);
    },
    () => { // endorsements
      if (indie || has('seekEndorsement')) return false;
      const x = bestEndorser(state, me);
      const chance = x ? endorsementChance(state, me, x) : 0;
      if (chance < 0.15) return false;
      return add('seekEndorsement', x.id, `Ask ${x.name} to endorse you: about a ${Math.round(chance * 100)}% chance of a yes.`);
    },
    () => { // a speech on a stand that helps
      if (has('giveSpeech') || has('changeStance') || Object.keys(me.emphasis).length) return false;
      const t = targets[0];
      const region = t ? regionOf(state.year, t.code) : null;
      const found = issueRanking(state.year, region).find(({ issue }) => {
        const o = issue.options.find(x => x.id === me.stances[issue.id]);
        return o && (november ? o.appeal.general || 0 : o.appeal[me.party] || 0) + (o.regions?.[region] || 0) > 0.4;
      });
      if (!found) return false;
      return add('giveSpeech', found.issue.id, `Speech, "${found.issue.name}": your stand helps with voters${REGION[region] ? ` in ${REGION[region]}` : ''}.`);
    },
    () => { // organization
      if (has('hireStaff') || me.org >= 50 || !bigBuy(actionCost(state, me, 'hireStaff'), 300)) return false;
      return add('hireStaff', null, `Field offices: your organization is ${Math.round(me.org)} of ${LIMITS.org}; it lifts you a little in every state.`);
    },
    () => { // fill an empty job
      if (has('recruit') || !bigBuy(HIRE_COST, 400)) return false;
      const taken = new Set(staffOf(state, me.id).map(p => p.role));
      const p = (e.staff || []).filter(x => state.staff[x.id] === null && !taken.has(x.role))
        .sort((a, b) => (b.skill || 3) - (a.skill || 3) || a.id.localeCompare(b.id))[0];
      if (!p) return false;
      return add('recruit', p.id, `Hire ${p.name.replace(' (game)', '')}: you have no ${ROLE_LABELS[p.role].toLowerCase()}.`);
    },
    () => { // national TV in the fall
      if (!november || has('nationalAd') || !bigBuy(NATIONAL_TV.generalCost, 1000)) return false;
      return add('nationalAd', null, 'National TV address: it reaches every state at once, and you can afford it.');
    },
  ];
  for (let i = 0, added = 0; i < extras.length && !added && room() > 0; i++) {
    if (extras[(state.week + i) % extras.length]()) added = 1;
  }

  // Anything left: money if it's getting thin, otherwise another stop on the trail.
  if (room() > 0 && gain > 0 && !has('fundraise') && me.money < 1000) add('fundraise', null, `Raise money: ${cash}.`);
  // Not for independents: rallies build their momentum so fast that touring nonstop would win by itself.
  while (!indie && room() > 0 && rally()) { /* keep touring while there is time and money */ }
  if (room() > 0 && gain > 0 && !has('fundraise')) add('fundraise', null, `Raise money: it costs nothing and builds up cash for later (${cash}).`);
  return picks;
}
