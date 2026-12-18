import { getElection } from '../data/index.js';
import { roleFactor } from './staff.js';

export const SPEECH_WEEKS = 3;

// Default stances: the option whose lean is closest to the candidate's ideology.
export function defaultStances(e, ideology, given = {}) {
  const out = {};
  for (const issue of e.issues || []) {
    const valid = issue.options.find(o => o.id === given[issue.id]);
    out[issue.id] = valid ? valid.id
      : issue.options.reduce((a, b) => (Math.abs(b.lean - ideology) < Math.abs(a.lean - ideology) ? b : a)).id;
  }
  return out;
}

export function optionFor(e, c, issueId) {
  const issue = (e.issues || []).find(i => i.id === issueId);
  return issue && issue.options.find(o => o.id === c.stances?.[issueId]);
}

// How much one issue matters to one region's voters: its national weight (from polls of the time)
// times the region's own interest (a game estimate).
export const issueWeight = (issue, region) => (issue.weight ?? 1) * ((region && issue.salience[region]) || 1);

// Issues ranked by how much they matter in a region, most important first.
export function issueRanking(year, region) {
  return [...(getElection(year).issues || [])].map(i => ({ issue: i, w: issueWeight(i, region) })).sort((a, b) => b.w - a.w);
}

// How well a candidate's stances play with one region's voters.
// mode 'primary' uses the candidate's own party electorate; 'general' uses all voters.
export function issueFit(state, c, region, mode) {
  const e = getElection(state.year);
  let fit = 0;
  for (const issue of e.issues || []) {
    const o = optionFor(e, c, issue.id);
    if (!o) continue;
    const sal = issueWeight(issue, region);
    const base = mode === 'general' ? o.appeal.general : o.appeal[c.party];
    const emph = c.emphasis?.[issue.id] ? 2 : 1;
    fit += sal * (base + ((region && o.regions[region]) || 0)) * emph;
  }
  return fit * (1 + 0.25 * roleFactor(state, c.id, 'pollster'));
}

// Best issue for a candidate to give a speech on in a region.
export function bestSpeech(state, c, region) {
  const e = getElection(state.year);
  let best = null, bestV = 0;
  for (const issue of e.issues || []) {
    const o = optionFor(e, c, issue.id);
    if (!o) continue;
    const v = issueWeight(issue, region) * (o.appeal[c.party] + ((region && o.regions[region]) || 0));
    if (v > bestV) { bestV = v; best = issue.id; }
  }
  return best;
}
