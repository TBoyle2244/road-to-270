import { clone, log, regionOf, placeInfo } from './util.js';
import { ACTIONS_PER_WEEK } from './state.js';
import { getElection } from '../data/index.js';
import { SPEECH_WEEKS } from './issues.js';
import { recruit, seekEndorsement, hasRole, roleFactor, HIRE_COST, staffOf, WAGE } from './staff.js';
import { diff } from './difficulty.js';
import { finance, inGeneral, canAfford, recordSpend, optedOut, primaryLimitFor } from './finance.js';
import { LIMITS } from './limits.js';

export const ACTIONS = ['nationalAd', 'fundraise', 'hireStaff', 'campaignState', 'seekEndorsement', 'runAds', 'debatePrep', 'giveSpeech', 'changeStance', 'recruit'];
export const NEEDS_TARGET = new Set(['campaignState', 'runAds', 'giveSpeech', 'changeStance', 'recruit']);
// A prime-time address on all three networks: reaches the whole country at once.
export const NATIONAL_TV = { primaryCost: 400, generalCost: 1500, momentum: 3, general: 0.8, cap: 2 };

export const COST = { nationalAd: NATIONAL_TV.primaryCost, fundraise: 0, hireStaff: 120, campaignState: 15, seekEndorsement: 10, runAds: 150, debatePrep: 0, giveSpeech: 20, changeStance: 0, recruit: HIRE_COST };

export const ACTION_LABELS = {
  nationalAd: 'National TV address',
  fundraise: 'Fundraise', hireStaff: 'Hire staff', campaignState: 'Campaign in a state',
  seekEndorsement: 'Seek endorsements', runAds: 'Run TV ads', debatePrep: 'Debate prep',
  giveSpeech: 'Give a speech', changeStance: 'Change a position', recruit: 'Hire someone',
};

export { canAfford } from './finance.js';

export function fundraiseGain(state, c) {
  const f = finance(state);
  if (inGeneral(state, c) && !f.privateGeneral) return 0; // public funding: no private fundraising
  const match = !inGeneral(state, c) && f.matchingOn && !optedOut(state, c) ? 1 + f.matchingRate : 1;
  return (60 + c.ratings.money * 3 + c.endorsements * 5) * match
    * (1 + 0.25 * roleFactor(state, c.id, 'fundraiser')) * (c.id === state.playerId ? diff(state).raise : 1);
}

// General-election TV time is priced by market size: big states cost more.
export const GENERAL_AD = { base: 100, perElector: 25 };
const isNominee = (state, c) => !!c && state.nominees?.[c.party] === c.id;
export function actionCost(state, c, action, target) {
  if (action === 'nationalAd') return isNominee(state, c) ? NATIONAL_TV.generalCost : NATIONAL_TV.primaryCost;
  if (action === 'runAds' && target && isNominee(state, c)) {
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
  const floor = general ? (f.privateGeneral && c.id === state.playerId ? diff(state).debtLimit : 0) : (c.id === state.playerId ? diff(state).debtLimit : 0);
  const byMoney = c.money - planCost(plan, state, c) - floor;
  const byLimit = general ? Infinity : primaryLimitFor(state, c) - (c.primarySpent || 0) - planCost(plan, state, c);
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
  const general = state.nominees[c.party] === c.id; // nominees campaign for November, even before the other convention
  const pres = general ? state.general.presence[c.party] : c.presence;
  const ads = general ? state.general.ads[c.party] : c.ads;
  const you = c.id === state.playerId;
  const power = you ? 1 : general ? diff(state).aiGeneralPower : diff(state).aiPower;
  if (action === 'fundraise' && fundraiseGain(state, c) === 0) return false;
  c.money -= cost;
  recordSpend(state, c, cost);
  switch (action) {
    case 'fundraise': c.money += fundraiseGain(state, c); break;
    case 'hireStaff': c.org = Math.min(LIMITS.org, c.org + 3); break;
    case 'nationalAd': {
      const f = (1 + 0.3 * roleFactor(state, c.id, 'admaker')) * power;
      if (general) {
        state.general.national = state.general.national || { D: 0, R: 0 };
        state.general.national[c.party] = (state.general.national[c.party] || 0) + NATIONAL_TV.general * f;
      } else c.momentum += NATIONAL_TV.momentum * f;
      break;
    }
    case 'campaignState': pres[target] = (pres[target] || 0) + (5 + c.ratings.charisma / 15) * (1 + 0.25 * roleFactor(state, c.id, 'organizer')) * power; break;
    case 'runAds': ads[target] = (ads[target] || 0) + 8 * (1 + 0.3 * roleFactor(state, c.id, 'admaker')) * power; break;
    case 'seekEndorsement': seekEndorsement(state, c, target, rand); break;
    case 'debatePrep': c.prep = Math.min(LIMITS.prep, c.prep + 15); break;
    case 'giveSpeech': c.emphasis[target] = SPEECH_WEEKS; break;
  }
  return true;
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
