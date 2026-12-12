import { clone } from './util.js';

export const ACTIONS = ['fundraise', 'hireStaff', 'campaignState', 'seekEndorsement', 'runAds', 'debatePrep'];
export const NEEDS_TARGET = new Set(['campaignState', 'runAds']);
export const COST = { fundraise: 0, hireStaff: 120, campaignState: 15, seekEndorsement: 10, runAds: 150, debatePrep: 0 };

export const ACTION_LABELS = {
  fundraise: 'Fundraise', hireStaff: 'Hire staff', campaignState: 'Campaign in a state',
  seekEndorsement: 'Seek endorsements', runAds: 'Run TV ads', debatePrep: 'Debate prep',
};

// Mutates c in place. In the general election, presence/ads go to the party's general-election tallies.
export function doAction(state, c, action, target, rand) {
  if (!ACTIONS.includes(action)) return false;
  if (NEEDS_TARGET.has(action) && !target) return false;
  if (c.money < COST[action]) return false;
  const general = state.nominees[c.party] === c.id; // nominees campaign for November, even before the other convention
  const pres = general ? state.general.presence[c.party] : c.presence;
  const ads = general ? state.general.ads[c.party] : c.ads;
  c.money -= COST[action];
  switch (action) {
    case 'fundraise': c.money += 60 + c.ratings.money * 3 + c.endorsements * 5 + (general ? 150 : 0); break;
    case 'hireStaff': c.org = Math.min(99, c.org + 3); break;
    case 'campaignState': pres[target] = (pres[target] || 0) + 5 + c.ratings.charisma / 15; break;
    case 'runAds': ads[target] = (ads[target] || 0) + 8; break;
    case 'seekEndorsement':
      if (rand() < Math.max(0.05, (c.ratings.charisma + c.momentum * 2) / 200)) { c.endorsements += 1; c.momentum += 2; }
      break;
    case 'debatePrep': c.prep = Math.min(45, c.prep + 15); break;
  }
  return true;
}

export function applyAction(input, candidateId, action, target, rand) {
  const state = clone(input);
  doAction(state, state.candidates[candidateId], action, target, rand);
  return state;
}
