import { test } from 'node:test';
import assert from 'node:assert/strict';
import { YEARS, getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { newGame } from '../js/engine/state.js';
import { advanceWeek } from '../js/engine/turn.js';
import { doAction } from '../js/engine/actions.js';
import { decideWinner, electionNight } from '../js/engine/general.js';
import { debateField } from '../js/engine/debates.js';
import { INDIE, indieShare, nationalIndie, onBallot, petitionCost, ballotWeekInPlace, inDebates, threeWay, leaderOf } from '../js/engine/independent.js';
import { resolveEvent } from '../js/engine/events.js';
import { pickVP } from '../js/engine/convention.js';
import { simulateDebate } from '../js/engine/debatePlay.js';
import { guideScreen } from '../js/ui/guide.js';
import { rng } from '../js/engine/rng.js';

const start = (year = 1976) => {
  const e = getElection(year);
  return newGame({ year, party: 'I', playerId: e.independent.candidates[0].id, seed: 5 });
};

test('every election year has a celebrity independent, labeled as invented', () => {
  for (const y of YEARS) {
    const e = getElection(y);
    assert.ok(e.independent?.candidates?.length, `${y} has an independent`);
    assert.deepEqual(validateElection(e), [], `${y} validates`);
  }
});

test('the celebrity is only in the race when you run as them', () => {
  const s = start();
  assert.equal(s.candidates.holloway.party, 'I');
  assert.ok(s.candidates.holloway.active);
  assert.ok(!newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 }).candidates.holloway);
});

test('a celebrity starts with real support, and an unknown independent much less', () => {
  const s = start();
  assert.ok(nationalIndie(s) > 20, `celebrity ${nationalIndie(s)}`);
  const u = newGame({ year: 1976, party: 'I', custom: { name: 'Pat', home: 'OH', ideology: 0, ratings: { money: 60, charisma: 60, organization: 60, debate: 60 } }, seed: 1 });
  assert.ok(nationalIndie(u) < nationalIndie(s));
});

test('a petition drive puts you on a state ballot for its price', () => {
  const s = start();
  const me = s.candidates.holloway; me.money = 5000;
  assert.ok(!onBallot(s, 'CA'));
  assert.ok(doAction(s, me, 'petition', 'CA', rng(1)));
  assert.ok(onBallot(s, 'CA'));
  assert.equal(5000 - me.money, petitionCost(s, 'CA'));
  assert.equal(petitionCost(s, 'CA'), INDIE.petitionBase + INDIE.petitionPerElector * 45);
});

test('organization adds ballots each week, smallest first; after the deadline you are write-in only', () => {
  const s = start();
  s.candidates.holloway.org = 40;
  ballotWeekInPlace(s);
  assert.ok(onBallot(s, 'AK') || onBallot(s, 'DE') || onBallot(s, 'VT') || onBallot(s, 'WY'));
  s.date = getElection(1976).independent.ballotDeadline;
  ballotWeekInPlace(s);
  assert.ok(s.ballotClosed);
  assert.equal(indieShare(s, 'CA'), INDIE.writeIn);
});

test('three-way states go to the plurality winner; no 270 means the House decides', () => {
  assert.equal(leaderOf(threeWay(2, 36)), 'I');
  assert.equal(leaderOf(threeWay(10, 30)), 'D');
  assert.equal(decideWinner({ D: 200, R: 200, I: 138 }, 'D'), 'D');
  assert.equal(decideWinner({ D: 100, R: 160, I: 278 }, 'D'), 'I');
});

test('an independent polling high enough joins the fall debates', () => {
  const s = start();
  const e = getElection(1976);
  s.phase = 'general'; s.nominees = { D: 'carter', R: 'ford' }; s.vp = { D: e.vpShortlist.D[0], R: e.vpShortlist.R[0], I: null };
  const d = e.debates.find(x => x.phase === 'general');
  s.general.indieShift = 20;
  assert.ok(inDebates(s));
  assert.ok(debateField(s, d).some(c => c.id === 'holloway'));
  s.general.indieShift = -30;
  assert.ok(!debateField(s, d).some(c => c.id === 'holloway'));
});

test('a whole independent campaign plays to election night with three-way results', () => {
  const e = getElection(1980);
  let s = start(1980);
  for (let i = 0; i < 200 && s.phase !== 'results'; i++) {
    if (s.pending.length) { s = resolveEvent(s, s.pending[0], 0); continue; }
    if (s.pendingDebate != null) { s = simulateDebate(s, rng(i)); continue; }
    if (s.awaitingVp) { s = pickVP(s, 'I', e.independent.vpShortlist[0].id); continue; }
    if (s.floor) throw new Error('independents never face a floor fight');
    s = advanceWeek(s, [{ action: 'fundraise' }, { action: 'hireStaff' }, { action: 'campaignState', target: 'TN' }]);
  }
  assert.equal(s.phase, 'results');
  assert.ok(s.results, 'reached election night');
  assert.equal(s.results.ev.D + s.results.ev.R + s.results.ev.I, 538);
  assert.ok(s.vp.I);
  assert.ok(s.results.thirdParty.indie > 5);
});

test('guide shows the independent rules from the engine', () => {
  const html = guideScreen(true, 'independent', 1976);
  assert.ok(html.includes(`$${INDIE.petitionBase}K plus $${INDIE.petitionPerElector}K per electoral vote`));
  assert.ok(html.includes(`at least ${INDIE.debateGate}% nationally`));
  assert.ok(html.includes(`adds ${INDIE.debateWin} points`));
  assert.ok(html.includes('Buck Holloway'));
});

test('1988 offers Donald Trump as a labeled what-if, and only the independent you pick runs', () => {
  const e = getElection(1988);
  const t = e.independent.candidates.find(c => c.id === 'trump88');
  assert.ok(t && t.title.includes('(What-if)'));
  const s = newGame({ year: 1988, party: 'I', playerId: 'trump88', seed: 3 });
  assert.ok(s.candidates.trump88.active);
  assert.ok(!s.candidates.ramsey, 'the other celebrity stays out');
  const evs = e.events.filter(x => x.target === 'trump88');
  assert.equal(evs.length, 4);
  for (const ev of evs) assert.ok(ev.real?.length, `${ev.id} says what really happened`);
  assert.match(guideScreen(true, 'independent', 1988), /never actually ran/);
});

test('independents: guide numbers match the rules, and every celebrity has a real shot', async () => {
  const { guideScreen } = await import('../js/ui/guide.js');
  const { DIFFICULTY } = await import('../js/engine/difficulty.js');
  const { startShare } = await import('../js/engine/independent.js');
  const { getElection, YEARS } = await import('../js/data/index.js');
  const html = guideScreen(true, 'independent', 2020) + guideScreen(true, 'difficulty', 2020);
  assert.ok(html.includes(`up to +${INDIE.nationalCap} everywhere`));
  assert.ok(html.includes(`${Math.round((INDIE.fanRaise - 1) * 100)}% more`));
  assert.ok(html.includes(`+${INDIE.momentum} per point`));
  for (const d of Object.values(DIFFICULTY)) assert.ok(html.includes(`you get ${d.indieEdge} points of extra support`));
  assert.ok(DIFFICULTY.easy.indieEdge > DIFFICULTY.normal.indieEdge && DIFFICULTY.normal.indieEdge > DIFFICULTY.hard.indieEdge);
  for (const y of YEARS) for (const c of getElection(y).independent?.candidates || []) {
    const s = startShare(c);
    assert.ok(s >= 14 && s <= 30, `${c.name} ${y} starts at ${s}`);
  }
});
