import { getElection } from '../data/index.js';
import { rng } from './rng.js';
import { defaultStances } from './issues.js';
import { initialStaff, initialEndorsers } from './staff.js';
import { DIFFICULTY } from './difficulty.js';

export const SAVE_VERSION = 3;
export const ACTIONS_PER_WEEK = 3;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(Number(v) || 0)));

function makeCandidate(c, startDate, e) {
  return {
    stances: defaultStances(e, c.ideology, c.stances), emphasis: {}, location: c.home, boost: {},
    id: c.id, name: c.name, party: c.party, home: c.home, title: c.title || '',
    ideology: c.ideology, ratings: { ...c.ratings }, incumbent: !!c.incumbent,
    entryDate: c.entryDate || null, historicalExit: c.historicalExit || null, custom: !!c.custom,
    money: c.ratings.money * 5, momentum: 0, org: c.ratings.organization,
    delegates: 0, active: !c.entryDate || c.entryDate <= startDate, exitReason: null,
    presence: {}, ads: {}, hits: {}, negativity: 0, prep: 0, endorsements: 0,
    ...(c.baseShare != null ? { baseShare: c.baseShare } : {}),
    ...(c.realNote ? { realNote: c.realNote } : {}),
    ...(c.noMatching ? { noMatching: true } : {}),
    ...(c.noGeneralGrant ? { noGeneralGrant: true } : {}),
  };
}

export function newGame({ year, party, playerId, custom, seed = Date.now() % 2147483647, difficulty = 'normal' }) {
  if (!DIFFICULTY[difficulty]) difficulty = 'normal';
  const e = getElection(year);
  const candidates = {};
  for (const c of e.candidates) candidates[c.id] = makeCandidate(c, e.startDate, e);
  // Independent candidates exist only when you run as one, and only the one you picked.
  if (party === 'I') for (const c of (e.independent?.candidates || []).filter(x => x.id === playerId)) candidates[c.id] = makeCandidate({ ...c, party: 'I' }, e.startDate, e);

  // A real independent who debates (Perot, 1992) gets a stand-in on stage. They never campaign: their support comes from thirdParty.
  for (const t of e.thirdParty || []) if (t.debater && t.playable !== playerId) {
    candidates[t.from] = { ...makeCandidate({ id: t.from, name: t.name, party: 'I', home: t.home, title: t.title, ideology: t.ideology, stances: t.debater.stances, ratings: t.debater.ratings }, e.startDate, e),
      active: false, exitReason: 'independent', standIn: true };
  }

  // Uncommitted delegates are held by a bloc that never campaigns and picks a side at the convention.
  for (const [party, ideology] of [['D', -30], ['R', 40]]) {
    candidates[`uncommitted-${party}`] = { ...makeCandidate({ id: `uncommitted-${party}`, name: 'Uncommitted delegates', party, home: e.states[0].code,
      ideology: e.uncommittedIdeology?.[party] ?? ideology, ratings: { money: 1, charisma: 1, organization: 1, debate: 1 } }, e.startDate, e), active: false, exitReason: 'uncommitted', uncommitted: true };
  }
  let pid = playerId;
  if (custom) {
    pid = 'player';
    const r = custom.ratings || {};
    candidates.player = makeCandidate({
      id: 'player', name: String(custom.name || 'You').slice(0, 40), party, home: custom.home,
      title: custom.title || 'Candidate', ideology: clamp(custom.ideology, -100, 100), custom: true,
      ratings: { money: clamp(r.money, 10, 95), charisma: clamp(r.charisma, 10, 95),
        organization: clamp(r.organization, 10, 95), debate: clamp(r.debate, 10, 95) },
    }, e.startDate, e);
  }
  if (!candidates[pid]) throw new Error(`Unknown candidate ${pid}`);
  if (candidates[pid].party !== party) throw new Error('Candidate is not in that party');
  candidates[pid].active = true;
  candidates[pid].money = Math.round(candidates[pid].money * DIFFICULTY[difficulty].startMoney);
  candidates[pid].entryDate = null;

  const r = rng(seed);
  return {
    version: SAVE_VERSION, year, seed, difficulty, rngState: r.getState(),
    date: e.startDate, week: 0, phase: 'invisible',
    playerId: pid, playerParty: party,
    candidates,
    staff: initialStaff(e, candidates), endorsers: initialEndorsers(e),
    contestsDone: [], debatesDone: [], eventsFired: [], pending: [], eventChoices: {},
    conventionsDone: { D: false, R: false }, nominees: { D: null, R: null }, vp: { D: null, R: null, I: null },
    general: { shift: 0, presence: { D: {}, R: {}, I: {} }, ads: { D: {}, R: {}, I: {} }, hits: { D: {}, R: {}, I: {} }, national: { D: 0, R: 0, I: 0 }, indieShift: 0 },
    ...(party === 'I' ? { ballot: {}, ballotProgress: 0 } : {}),
    awaitingVp: false, results: null, outcome: null,
    log: [{ date: e.startDate, text: `The ${year} campaign begins.` }],
  };
}
