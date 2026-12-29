import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { makeBand, parse, songBeats } from '../js/sound/kit.js';
import { SONGS, FX, ACTION_SOUND, phoneFor, nightCue } from '../js/sound/sounds.js';

// A stand-in for the browser's audio system that rejects bad numbers, so a broken note fails here and not on a phone
const param = () => new Proxy({ value: 0 }, { get: (o, k) => (k === 'value' ? o.value : (...a) => a.forEach(x => assert.ok(Number.isFinite(x), `${String(k)} got ${x}`))) });
const node = () => new Proxy({}, { get: (o, k) => (k in o ? o[k] : ['gain', 'frequency', 'detune', 'Q'].includes(k) ? (o[k] = param()) : (...a) => a.forEach(x => typeof x === 'number' && assert.ok(Number.isFinite(x) && x >= 0, `${String(k)} got ${x}`))), set: (o, k, v) => { o[k] = v; return true; } });
const ctx = { sampleRate: 100, createBuffer: (c, n) => ({ getChannelData: () => new Float32Array(n) }), createConvolver: node, createGain: node, createOscillator: node, createBiquadFilter: node, createBufferSource: node };

test('every tune can be played, and its parts line up', () => {
  for (const [name, song] of Object.entries(SONGS)) {
    const total = songBeats(song);
    for (const t of song.tracks) { const times = total / parse(t.play).beats; assert.ok(Math.abs(times - Math.round(times)) < 0.01, `${name}: ${t.inst} is out of step`); }
    makeBand(ctx, node()).tune(song, 0);
  }
});
test('every sound effect plays at any size', () => { for (const f of Object.values(FX)) for (const size of [undefined, 0, 1]) f(makeBand(ctx, node()), 0, size); });
const EV = { A: 100, B: 100, C: 100, D: 100, E: 130, S: 8 };
const step = (called, extra = {}) => ({ closing: ['X'], called, ...extra });
const cue = (prev, cur, side = 'D', won = false) => nightCue(prev, cur, { side, toWin: 270, evOf: c => EV[c], won });

test('election night picks a sound for what changed', () => {
  for (const side of ['D', 'R', 'I']) {
    const other = side === 'D' ? 'R' : 'D';
    assert.equal(cue(step({}), step({ A: side }), side).name, 'calledUs');
    assert.equal(cue(step({}), step({ A: side, B: other }), side).name, 'calledUs');
    assert.equal(cue(step({}), step({ A: other, B: 'T' }), side).name, 'calledThem');
    assert.equal(cue(step({ A: side }), step({ A: side }), side).name, 'tick');
  }
  assert.ok(cue(step({}), step({ A: 'D' })).size > cue(step({}), step({ S: 'D' })).size, 'the cheer grows with electoral votes');
});
test('election night marks the winning number and plays one ending', () => {
  const two = { A: 'I', B: 'I' }, three = { ...two, C: 'I' };
  assert.equal(cue(step(two), step(three), 'I').name, 'decided');
  assert.equal(cue(step(two), step(three), 'D').name, 'decided', 'whoever gets there');
  assert.equal(cue(step(three), step({ ...three, D: 'I' }), 'I').name, 'calledUs', 'only the first time');
  const end = c => step(c, { final: true });
  assert.equal(cue(step(three), end(three), 'I', true).name, 'cheer');
  assert.equal(cue(step(three), end(three), 'D', false).name, 'softGroan');
  assert.equal(cue(step(two), end(three), 'I', true).name, 'rollCheer');
  assert.equal(cue(step(two), end(three), 'R', false).name, 'rollGroan');
  assert.equal(cue(null, end(three), 'I', true).name, 'rollCheer', 'straight to the end');
  assert.equal(cue(step(two), end(two), 'I', false).name, 'softGroan', 'nobody reached it');
});
test('every sound picked by a function or table exists', () => {
  const end = c => step(c, { final: true });
  const all = { A: 'D', B: 'D', C: 'D' };
  const picked = [
    cue(step({}), step({ A: 'D' })), cue(step({}), step({ A: 'R' })), cue(step({}), step({})), cue(step({}), step(all)),
    ...[true, false].flatMap(won => [cue(step(all), end(all), 'D', won), cue(step({}), end(all), 'D', won)]),
  ].map(c => c.name);
  assert.equal(new Set(picked).size, 8);
  for (const n of [...picked, ...Object.values(ACTION_SOUND), phoneFor(1940), phoneFor(2024)]) assert.ok(FX[n], n);
  assert.equal(phoneFor(1980), 'phone'); assert.equal(phoneFor(1984), 'phoneNew');
});
test('election night step sounds stay under a second', () => {
  for (const n of ['calledUs', 'calledThem', 'tick']) assert.ok(FX[n](makeBand(ctx, node()), 0, 1) <= 1, n);
});
test('every sound the game asks for exists', () => {
  const src = fs.readFileSync(new URL('../js/main.js', import.meta.url), 'utf8');
  const asked = [...src.matchAll(/(?:sfx|later)\('([a-z]+)'/g)].map(m => m[1]);
  assert.ok(asked.length > 4); for (const n of asked) assert.ok(FX[n], n);
  for (const m of src.matchAll(/(?:sfx|later)\([^']*\?\s*'([a-z]+)'\s*:\s*'([a-z]+)'/g)) { assert.ok(FX[m[1]], m[1]); assert.ok(FX[m[2]], m[2]); }
});
