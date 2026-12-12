import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { advanceWeek } from '../js/engine/turn.js';
import { serialize, deserialize, saveGame, loadGame, clearSave } from '../js/engine/save.js';

test('round trip equal', () => {
  const s = advanceWeek(newGame({ year: 1976, party: 'D', playerId: 'udall', seed: 8 }), [{ action: 'fundraise' }]);
  assert.deepEqual(deserialize(serialize(s)), s);
});

test('bad save ignored', () => {
  assert.equal(deserialize('not json {'), null);
  assert.equal(deserialize(JSON.stringify({ version: 0 })), null);
  assert.equal(deserialize(JSON.stringify({ version: 3, year: 1888 })), null);
  assert.equal(deserialize(null), null);
});

test('save/load use storage and survive storage errors', () => {
  const mem = {};
  globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; }, removeItem: k => { delete mem[k]; } };
  const s = newGame({ year: 1976, party: 'R', playerId: 'reagan', seed: 2 });
  saveGame(s);
  assert.deepEqual(loadGame(), s);
  clearSave();
  assert.equal(loadGame(), null);
  globalThis.localStorage = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); }, removeItem() {} };
  assert.doesNotThrow(() => saveGame(s));
  assert.equal(loadGame(), null);
  delete globalThis.localStorage;
  assert.equal(loadGame(), null);
});
