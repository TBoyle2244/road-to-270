import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { needsFloor, openFloor, floorMove, FLOOR_ROUNDS } from '../js/engine/floor.js';
import { advanceWeek } from '../js/engine/turn.js';
import { rng } from '../js/engine/rng.js';

function contested() {
  const s = newGame({ year: 1976, party: 'D', playerId: 'udall', seed: 3 });
  Object.assign(s.candidates.udall, { delegates: 1100, money: 3000 });
  Object.assign(s.candidates.carter, { delegates: 1200 });
  Object.assign(s.candidates.wallace, { delegates: 400, active: false, exitReason: 'low support' });
  Object.assign(s.candidates.brown, { delegates: 300, active: true });
  s.date = '1976-07-12';
  return s;
}

test('floor opens when the player is in a contested convention', () => {
  assert.equal(needsFloor(contested(), 'D'), true);
  const s = contested(); s.candidates.udall.delegates = 1700;
  assert.equal(needsFloor(s, 'D'), false, 'clear majority goes straight to the vote');
  const t = contested(); t.candidates.carter.delegates = 2000;
  assert.equal(needsFloor(t, 'D'), false, 'rival with a big majority: no fight');
});

test('the weekly loop stops at the convention floor', () => {
  let s = contested();
  s.date = '1976-07-05';
  s.contestsDone = s.contestsDone.concat([...Array(200).keys()]);
  s = advanceWeek(s, []);
  assert.ok(s.floor, 'floor should be open');
  assert.equal(advanceWeek(s, []).week, s.week, 'blocked while floor is open');
});

test('courting a released bloc moves delegates to the player', () => {
  let got = false;
  for (let seed = 1; seed < 20 && !got; seed++) {
    const s = openFloor(contested(), 'D');
    const t = floorMove(s, 'court', 'wallace', rng(seed));
    if (t.candidates.udall.delegates > 1100) {
      got = true;
      const total = x => Object.values(x.candidates).filter(c => c.party === 'D').reduce((a, c) => a + c.delegates, 0);
      assert.equal(total(t), total(s), 'delegates are moved, never created');
    }
  }
  assert.ok(got);
});

test('offering the VP slot to a rival can win their delegates and the ticket', () => {
  let done = null;
  for (let seed = 1; seed < 30 && !done; seed++) {
    const s = openFloor(contested(), 'D');
    const t = floorMove(s, 'offerVP', 'brown', rng(seed));
    if (t.floor?.vpPromise === 'brown') done = t;
  }
  assert.ok(done, 'Brown should accept at some seed');
  assert.ok(done.candidates.udall.delegates >= 1100 + 240);
  const end = floorMove(done, 'callVote', null, rng(1));
  assert.equal(end.floor, null);
  if (end.nominees.D === 'udall') {
    assert.equal(end.vp.D.id, 'brown');
    assert.equal(end.awaitingVp, false);
  }
});

test('floor closes itself after the last round', () => {
  let s = openFloor(contested(), 'D');
  for (let i = 0; i < FLOOR_ROUNDS; i++) s = floorMove(s, 'court', 'wallace', rng(i + 1));
  assert.equal(s.floor, null);
  assert.ok(s.nominees.D);
});
