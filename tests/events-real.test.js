import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { effectParts } from '../js/engine/events.js';
import { validateElection } from '../js/data/schema.js';

test('every real event says what really happened', () => {
  const e = getElection(1976);
  for (const ev of e.events.filter(v => !v.game)) assert.ok(ev.real?.length, ev.id);
  assert.deepEqual(validateElection(e), []);
});

test('effects are described as helps and hurts', () => {
  const { helps, hurts } = effectParts({ momentum: 3, money: -50, nationalShift: -2, org: 1 });
  assert.deepEqual(helps, ['+3 momentum', '+1 organization']);
  assert.deepEqual(hurts, ['-2 in the national polls for your party', '-$50K']);
});

test('history can be hidden until after you choose', async () => {
  const store = {};
  globalThis.localStorage = { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  const { getPrefs, setPref } = await import('../js/ui/prefs.js');
  assert.equal(getPrefs().history, 'before');
  setPref('history', 'after');
  assert.equal(getPrefs().history, 'after');
});
