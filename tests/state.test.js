import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rng } from '../js/engine/rng.js';
import { newGame } from '../js/engine/state.js';

test('real candidate start', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  assert.equal(s.playerId, 'carter');
  assert.equal(s.phase, 'invisible');
  assert.equal(s.date, '1975-10-06');
  assert.ok(s.candidates.carter.money > 0);
  assert.equal(s.candidates.carter.delegates, 0);
});

test('custom candidate added to field', () => {
  const base = newGame({ year: 1976, party: 'R', playerId: 'ford', seed: 1 });
  const s = newGame({ year: 1976, party: 'R', seed: 1,
    custom: { name: 'Pat Doe', home: 'TX', ideology: 30, ratings: { money: 60, charisma: 60, organization: 60, debate: 60 } } });
  assert.equal(s.playerId, 'player');
  assert.equal(s.candidates.player.party, 'R');
  assert.equal(Object.keys(s.candidates).length, Object.keys(base.candidates).length + 1);
});

test('custom ratings clamped', () => {
  const s = newGame({ year: 1976, party: 'D', seed: 1,
    custom: { name: 'X', home: 'NY', ideology: 500, ratings: { money: 0, charisma: 150, organization: -5, debate: 50 } } });
  const r = s.candidates.player.ratings;
  assert.equal(r.money, 10);
  assert.equal(r.charisma, 95);
  assert.equal(r.organization, 10);
  assert.equal(s.candidates.player.ideology, 100);
});

test('late entrants start inactive', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  assert.equal(s.candidates.brown.active, false);
  assert.equal(s.candidates.udall.active, true);
});

test('same seed same rng sequence', () => {
  const a = rng(42), b = rng(42);
  for (let i = 0; i < 5; i++) assert.equal(a(), b());
  const c = rng(43);
  assert.notEqual(rng(42)(), c());
});

test('rng state can resume', () => {
  const a = rng(7); a(); a();
  const b = rng(0, a.getState());
  assert.equal(a(), b());
});
