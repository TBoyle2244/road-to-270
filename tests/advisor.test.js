import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { newGame, ACTIONS_PER_WEEK } from '../js/engine/state.js';
import { updatePolls } from '../js/engine/polls.js';
import { advanceWeek, phaseCheck } from '../js/engine/turn.js';
import { resolveEvent } from '../js/engine/events.js';
import { simulateDebate } from '../js/engine/debatePlay.js';
import { pickVP } from '../js/engine/convention.js';
import { floorMove } from '../js/engine/floor.js';
import { rng } from '../js/engine/rng.js';
import { clone } from '../js/engine/util.js';
import { doAction, planSlots } from '../js/engine/actions.js';
import { planWeek, primaryWhy, fallWhy, SOON_VOTE, CLOSE_POLL, CLOSE_FALL } from '../js/engine/advisor.js';
import { renderGame } from '../js/ui/campaign.js';

const start = (year, party, seed = 7) => {
  const e = getElection(year);
  const playerId = party === 'I' ? e.independent.candidates[0].id : e.candidates.find(c => c.party === party && !c.uncommitted).id;
  return updatePolls(newGame({ year, party, playerId, seed }));
};

// Gets past anything that blocks the week (events, debates, VP pick, floor fight).
function unblock(s) {
  for (let i = 0; i < 40; i++) {
    const r = rng(s.seed, s.rngState);
    if (s.pending.length) s = resolveEvent(s, s.pending[0], 0);
    else if (s.pendingDebate != null) s = simulateDebate(s, r);
    else if (s.floor) s = floorMove(s, 'hold', null, r);
    else if (s.awaitingVp) {
      const e = getElection(s.year);
      s = pickVP(s, s.playerParty, (s.playerParty === 'I' ? e.independent.vpShortlist : e.vpShortlist[s.playerParty])[0].id);
      phaseCheck(s);
    }
    else return s;
  }
  return s;
}

// Every pick must be accepted by the game, in order, within the week's slots.
function checkLegal(s, queue, picks, label) {
  const me = s.candidates[s.playerId];
  const plan = [...queue, ...picks];
  assert.ok(planSlots(s, me, plan) <= ACTIONS_PER_WEEK, `${label}: within 3 slots`);
  const t = clone(s), c = t.candidates[t.playerId];
  const r = rng(1);
  for (const p of plan) {
    const before = c.money;
    const ok = doAction(t, c, p.action, p.target, r);
    if (!picks.includes(p)) continue;
    assert.ok(ok, `${label}: ${p.action} ${p.target || ''} happens`);
    if (p.action === 'campaignState') c.location = p.target;
    if (c.money < before) assert.ok(c.money >= 0, `${label}: ${p.action} does not borrow`);
    assert.ok(p.why && !/undefined|NaN|null/.test(p.why), `${label}: reason "${p.why}"`);
    assert.ok(!['attackAds', 'changeStance'].includes(p.action), `${label}: no gambles`);
  }
}

for (const [year, party] of [[1940, 'D'], [1976, 'D'], [1980, 'R'], [2008, 'D'], [1968, 'I'], [1992, 'I']]) {
  test(`the manager's picks are legal all campaign: ${year} ${party}`, () => {
    let s = start(year, party);
    let sawGeneral = false;
    for (let week = 0; week < 80 && s.phase !== 'results' && s.candidates[s.playerId].active; week++) {
      s = unblock(s);
      const before = JSON.stringify(s);
      const picks = planWeek(s, []);
      assert.equal(JSON.stringify(s), before, 'planning leaves the game and its random numbers alone');
      assert.deepEqual(planWeek(s, []), picks, 'same situation, same picks');
      checkLegal(s, [], picks, `week ${s.week}`);
      if (s.phase === 'general') sawGeneral = true;
      s = advanceWeek(s, picks);
    }
    assert.ok(s.week > 5 || sawGeneral);
  });
}

test('what the player queued stays, and only empty slots are filled', () => {
  const s = start(1976, 'D');
  const queue = [{ action: 'fundraise' }, { action: 'debatePrep' }];
  const copy = clone(queue);
  const picks = planWeek(s, queue);
  assert.deepEqual(queue, copy);
  assert.ok(picks.length <= 1);
  checkLegal(s, queue, picks, 'partly planned');
  assert.deepEqual(planWeek(s, [...queue, { action: 'fundraise' }]), []);
});

test('broke or in a money crisis: free actions only', () => {
  const s = start(1976, 'D');
  s.candidates[s.playerId].money = -50;
  for (const p of planWeek(s)) assert.ok(['fundraise', 'debatePrep'].includes(p.action), p.action);
  s.candidates[s.playerId].money = 900;
  s.candidates[s.playerId].crisis = 2;
  for (const p of planWeek(s)) assert.ok(['fundraise', 'debatePrep'].includes(p.action), p.action);
});

test('at the primary spending limit nothing paid is picked', () => {
  const s = start(1976, 'D');
  s.candidates[s.playerId].money = 5000;
  s.candidates[s.playerId].primarySpent = 1e9;
  const picks = planWeek(s);
  checkLegal(s, [], picks, 'limit');
  for (const p of picks) assert.ok(['fundraise', 'debatePrep'].includes(p.action), p.action);
});

test('"close" and "soon" are only said when the numbers meet the threshold', () => {
  for (let days = 1; days <= 60; days++) for (let gap = -30; gap <= 30; gap++) for (const next of [true, false]) {
    const why = primaryWhy({ days, mine: 40 + gap, theirs: 40, next, delegates: 50 });
    assert.equal(/\bsoon\b/.test(why), days <= SOON_VOTE, `${days} days: ${why}`);
    assert.equal(/\bclose\b/.test(why), Math.abs(gap) <= CLOSE_POLL, `${gap} points: ${why}`);
  }
  for (let gap = -20; gap <= 20; gap += 0.5) for (const ev of [3, 14, 15, 47]) {
    const why = fallWhy({ gap, ev });
    assert.equal(/\bclose\b/.test(why), Math.abs(gap) <= CLOSE_FALL, `${gap} points: ${why}`);
    assert.doesNotMatch(why, /\bsoon\b/);
  }
});

test('reasons show on the campaign screen and leave with their pick', () => {
  const g = start(1976, 'D');
  const queue = planWeek(g);
  const html = () => renderGame({ game: g, tab: 'campaign', queue, sound: { fx: false, music: false } });
  assert.match(html(), /Your manager's plan/);
  queue.length = 0;
  assert.doesNotMatch(html(), /Your manager's plan/);
  assert.match(html(), /Plan my week/);
});
