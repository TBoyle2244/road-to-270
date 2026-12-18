import { clone, log, regionOf, placeInfo } from './util.js';
import { ACTIONS_PER_WEEK } from './state.js';
import { getElection } from '../data/index.js';
import { SPEECH_WEEKS } from './issues.js';
import { recruit, seekEndorsement, hasRole, roleFactor, HIRE_COST, staffOf, WAGE } from './staff.js';
import { diff } from './difficulty.js';
import { finance, inGeneral, canAfford, recordSpend, optedOut, primaryLimitFor, isIndependent, privateGeneralFor } from './finance.js';
import { petition, petitionCost, likelyNominees, INDIE } from './independent.js';
import { LIMITS } from './limits.js';

export const ACTIONS = ['petition', 'nationalAd', 'fundraise', 'hireStaff', 'campaignState', 'seekEndorsement', 'runAds', 'attackAds', 'debatePrep', 'giveSpeech', 'changeStance', 'recruit'];
export const NEEDS_TARGET = new Set(['petition', 'campaignState', 'runAds', 'attackAds', 'giveSpeech', 'changeStance', 'recruit']);
// A prime-time address on all three networks: reaches the whole country at once.
export const NATIONAL_TV = { primaryCost: 400, generalCost: 1500, momentum: 3, general: 0.8, cap: 2 };

// Attack ads: TV time spent against a rival in one state. They knock the rival down there (in the
// primaries, the rival polling best in that state; in the general, the other nominee), but going
// negative over and over costs you momentum: each attack's backlash grows with your recent attacks.
export const ATTACK = { hit: 6, cap: 12, general: 0.4, generalCap: 4, backlash: 0.75, fade: 0.7, cool: 0.6 };

export const COST = { nationalAd: NATIONAL_TV.primaryCost, fundraise: 0, hireStaff: 120, campaignState: 15, seekEndorsement: 10, runAds: 150, attackAds: 150, debatePrep: 0, giveSpeech: 20, changeStance: 0, recruit: HIRE_COST };

export const ACTION_LABELS = {
  petition: 'Petition drive',
  nationalAd: 'National TV address',
  fundraise: 'Fundraise', hireStaff: 'Hire staff', campaignState: 'Campaign in a state',
  seekEndorsement: 'Seek endorsements', runAds: 'Run TV ads', attackAds: 'Run attack ads', debatePrep: 'Debate prep',
  giveSpeech: 'Give a speech', changeStance: 'Change a position', recruit: 'Hire someone',
};

export { canAfford } from './finance.js';

export function fundraiseGain(state, c) {
  const f = finance(state);
  if (inGeneral(state, c) && !privateGeneralFor(state, c)) return 0; // public funding: no private fundraising
  const match = !inGeneral(state, c) && !isIndependent(c) && f.matchingOn && !optedOut(state, c) ? 1 + f.matchingRate : 1;
  return (60 + c.ratings.money * 3 + c.endorsements * 5) * match
    * (1 + 0.25 * roleFactor(state, c.id, 'fundraiser')) * (c.id === state.playerId ? diff(state).raise : 1)
    * (isIndependent(c) ? INDIE.fanRaise : 1);
}

// General-election TV time is priced by market size: big states cost more.
export const GENERAL_AD = { base: 100, perElector: 25 };
// Nominees, and independents all year, campaign for November.
const isNominee = (state, c) => !!c && (state.nominees?.[c.party] === c.id || c.party === 'I');
export function actionCost(state, c, action, target) {
  if (action === 'petition') return petitionCost(state, target);
  if (action === 'nationalAd') return isNominee(state, c) ? NATIONAL_TV.generalCost : NATIONAL_TV.primaryCost;
  if ((action === 'runAds' || action === 'attackAds') && target && isNominee(state, c)) {
    const ev = placeInfo(state.year, target)?.ev || 3;
    return GENERAL_AD.base + GENERAL_AD.perElector * ev;
  }
  return COST[action] || 0;
}

// Money left to spend this week after what's already planned (can go into debt for the player).
export const planCost = (plan, state, c) => plan.reduce((a, p) => a + (state ? actionCost(state, c, p.action, p.target) : (COST[p.action] || 0)), 0);
export function budgetLeft(state, c, plan) {
  const f = finance(state);
  const general = inGeneral(state, c);
  const floor = general ? (privateGeneralFor(state, c) && c.id === state.playerId ? diff(state).debtLimit : 0) : (c.id === state.playerId ? diff(state).debtLimit : 0);
  const byMoney = c.money - planCost(plan, state, c) - (isIndependent(c) && c.id === state.playerId ? diff(state).debtLimit : floor);
  const byLimit = general || isIndependent(c) ? Infinity : primaryLimitFor(state, c) - (c.primarySpent || 0) - planCost(plan, state, c);
  return Math.min(byMoney, byLimit);
}

// Rough balance after this week: planned spending, fundraising, and weekly costs.
export const projectedMoney = (state, c, plan) =>
  c.money - planCost(plan, state, c) + plan.filter(p => p.action === 'fundraise').length * fundraiseGain(state, c) - weeklyCost(state, c);

// What a campaign pays every week for its organization and senior staff ($K).
export const weeklyCost = (state, c) => Math.round(c.org * 0.8 + staffOf(state, c.id).length * WAGE);

// Mutates c in place. In the general election, presence/ads go to the party's general-election tallies.
export function doAction(state, c, action, target, rand) {
  if (!ACTIONS.includes(action)) return false;
  if (NEEDS_TARGET.has(action) && !target) return false;
  const cost = actionCost(state, c, action, target);
  if (!canAfford(state, c, cost)) return false;
  if (action === 'giveSpeech' && !(getElection(state.year).issues || []).some(i => i.id === target)) return false;
  if (action === 'changeStance') return changeStance(state, c, target);
  if (action === 'recruit') return recruit(state, c, target);
  if (action === 'seekEndorsement' && target && state.endorsers?.[target] !== null) return false; // taken, or not (yet) able to endorse
  if (action === 'attackAds' && !attackTarget(state, c, target)) return false;
  if (action === 'petition' && (c.party !== 'I' || state.ballot?.[target] || state.ballotClosed)) return false;
  const general = isNominee(state, c); // nominees campaign for November, even before the other convention
  const pres = general ? state.general.presence[c.party] : c.presence;
  const ads = general ? state.general.ads[c.party] : c.ads;
  const you = c.id === state.playerId;
  const power = you ? 1 : general ? diff(state).aiGeneralPower : diff(state).aiPower;
  if (action === 'fundraise' && fundraiseGain(state, c) === 0) return false;
  c.money -= cost;
  recordSpend(state, c, cost);
  switch (action) {
    case 'fundraise': c.money += fundraiseGain(state, c); break;
    case 'petition': petition(state, c, target); break;
    case 'hireStaff': c.org = Math.min(LIMITS.org, c.org + 3); break;
    case 'nationalAd': {
      const f = (1 + 0.3 * roleFactor(state, c.id, 'admaker')) * power;
      if (general) {
        state.general.national = state.general.national || { D: 0, R: 0 };
        state.general.national[c.party] = (state.general.national[c.party] || 0) + NATIONAL_TV.general * f;
      } else c.momentum += NATIONAL_TV.momentum * f;
      break;
    }
    case 'campaignState': pres[target] = (pres[target] || 0) + (5 + c.ratings.charisma / 15) * (1 + 0.25 * roleFactor(state, c.id, 'organizer')) * power;
      if (c.party === 'I') c.momentum = Math.min(LIMITS.momentum, c.momentum + INDIE.rallyBuzz * c.ratings.charisma / 100);
      break;
    case 'runAds': ads[target] = (ads[target] || 0) + 8 * (1 + 0.3 * roleFactor(state, c.id, 'admaker')) * power; break;
    case 'attackAds': attack(state, c, target, (1 + 0.3 * roleFactor(state, c.id, 'admaker')) * power); break;
    case 'seekEndorsement': seekEndorsement(state, c, target, rand); break;
    case 'debatePrep': c.prep = Math.min(LIMITS.prep, c.prep + 15); break;
    case 'giveSpeech': c.emphasis[target] = SPEECH_WEEKS; break;
  }
  return true;
}

// Who an attack ad in this state would hit: the other nominee in the general, otherwise the
// rival in your party polling best in that state.
export function attackTarget(state, c, code) {
  if (!code) return null;
  if (c.party === 'I') {
    // An independent hits whichever major party usually carries the state.
    const ln = likelyNominees(state);
    return state.candidates[(placeInfo(state.year, code)?.lean ?? 0) >= 0 ? ln.D : ln.R] || null;
  }
  if (isNominee(state, c)) {
    const other = state.candidates[state.nominees[c.party === 'D' ? 'R' : 'D']];
    if (other) return other;
    // Before the other convention, aim at their likely nominee: whoever leads their race.
    const p = c.party === 'D' ? 'R' : 'D';
    return Object.values(state.candidates).filter(x => x.party === p && x.active && !x.uncommitted)
      .sort((a, b) => b.delegates - a.delegates || (state.polls?.[p]?.national?.[b.id] || 0) - (state.polls?.[p]?.national?.[a.id] || 0))[0] || null;
  }
  const poll = state.polls?.[c.party]?.states?.[code] || {};
  return Object.values(state.candidates).filter(x => x.party === c.party && x.active && x.id !== c.id && !x.uncommitted)
    .sort((a, b) => (poll[b.id] || 0) - (poll[a.id] || 0))[0] || null;
}

// Momentum an attack would cost you right now (it grows with your recent attacks; a press secretary softens it).
export const backlashOf = (state, c) => ATTACK.backlash * (c.negativity || 0) * (1 - 0.3 * roleFactor(state, c.id, 'press'));

function attack(state, c, code, f) {
  const t = attackTarget(state, c, code);
  if (isNominee(state, c)) {
    state.general.hits = state.general.hits || { D: {}, R: {} };
    const h = state.general.hits[t.party];
    h[code] = (h[code] || 0) + ATTACK.hit * f;
  } else {
    t.hits = t.hits || {};
    t.hits[code] = (t.hits[code] || 0) + ATTACK.hit * f;
  }
  const lash = backlashOf(state, c);
  c.momentum = Math.max(-LIMITS.momentum, c.momentum - lash);
  log(state, `${c.name} runs attack ads against ${t.name} in ${placeInfo(state.year, code)?.name || code}.${lash >= 0.05 ? ' Voters tire of the negativity.' : ''}`);
  c.negativity = (c.negativity || 0) + 1;
}

// Rallies happen in person: a rally outside your current region costs a travel action.
export function slotCost(state, c, action, target, from = c.location) {
  if (action !== 'campaignState' || !target || target === from) return 1;
  const a = regionOf(state.year, target), b = regionOf(state.year, from);
  return a && b && a === b ? 1 : 2;
}

export function planSlots(state, c, plan) {
  let loc = c.location, used = 0;
  for (const p of plan) {
    used += slotCost(state, c, p.action, p.target, loc);
    if (p.action === 'campaignState' && p.target) loc = p.target;
  }
  return used;
}

// Runs a week's plan for one candidate within the action budget. Mutates state.
export function runPlan(state, c, plan, rand) {
  let left = ACTIONS_PER_WEEK;
  for (const p of plan) {
    const cost = slotCost(state, c, p.action, p.target);
    if (cost > left) break;
    left -= cost;
    doAction(state, c, p.action, p.target, rand);
    if (p.action === 'campaignState' && p.target) c.location = p.target; // the trip happens even if the rally falls through
  }
}

function changeStance(state, c, target) {
  const [issueId, optionId] = String(target).split(':');
  const issue = (getElection(state.year).issues || []).find(i => i.id === issueId);
  const opt = issue && issue.options.find(o => o.id === optionId);
  if (!opt || c.stances[issueId] === optionId) return false;
  c.stances[issueId] = optionId;
  delete c.emphasis[issueId];
  if (state.contestsDone.length) {
    c.momentum -= 3;
    log(state, `${c.name} switches on ${issue.name.toLowerCase()} and gets tagged with a flip-flop.`);
  } else {
    log(state, `${c.name} settles on a position: ${opt.label.toLowerCase()}.`);
  }
  return true;
}

export function applyAction(input, candidateId, action, target, rand) {
  const state = clone(input);
  doAction(state, state.candidates[candidateId], action, target, rand);
  return state;
}
