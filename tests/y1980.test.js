import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { getElection, YEARS } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { debateField, runDebateInPlace } from '../js/engine/debates.js';
import { activeThirdParty } from '../js/engine/general.js';
import { startDebate, debateOptions, answerDebate } from '../js/engine/debatePlay.js';
import { guideScreen } from '../js/ui/guide.js';
import { rng } from '../js/engine/rng.js';

const e = getElection(1980);
const dbt = t => e.debates.findIndex(d => d.title.startsWith(t));

function fall(playerId = 'reagan', party = 'R') {
  const s = newGame({ year: 1980, party, playerId, seed: 3 });
  s.date = '1980-09-15'; s.phase = 'general';
  s.nominees = { D: 'carter', R: 'reagan' }; s.conventionsDone = { D: true, R: true };
  s.vp = { D: e.vpShortlist.D[0], R: e.vpShortlist.R[0] };
  for (const c of Object.values(s.candidates)) c.active = ['carter', 'reagan'].includes(c.id);
  return s;
}

test('1980 is playable and its data validates', () => {
  assert.ok(YEARS.includes(1980));
  assert.deepEqual(validateElection(e), []);
  for (const ev of e.events) assert.ok(ev.real?.length, ev.id);
});

test('every debate trap and stage list names real candidates and debate topics', () => {
  const ids = new Set(e.candidates.map(c => c.id));
  for (const d of e.debates) {
    for (const t of d.traps || []) { assert.ok(ids.has(t.who), t.who); assert.ok(d.topics.includes(t.issue), `${d.title} ${t.issue}`); }
    for (const p of d.participants || []) assert.ok(ids.has(p) || p === 'D' || p === 'R');
  }
});

test('Anderson runs as an independent once he leaves the Republican race', () => {
  const s = fall();
  assert.deepEqual(activeThirdParty(s).map(t => t.id), ['anderson-ind']);
});

test('Reagan–Anderson: Carter is not on stage unless he agreed to a three-way debate', () => {
  const d = e.debates[dbt('Reagan–Anderson')];
  assert.deepEqual(debateField(fall(), d).map(c => c.id).sort(), ['anderson', 'reagan']);
  const s = fall('carter', 'D');
  assert.deepEqual(debateField(s, d).map(c => c.id).sort(), ['anderson', 'reagan']);
  s.flags = { join3way: true };
  assert.deepEqual(debateField(s, d).map(c => c.id).sort(), ['anderson', 'carter', 'reagan']);
});

test('an independent who loses a debate loses support', () => {
  const s = fall();
  const d = e.debates[dbt('Reagan–Anderson')];
  runDebateInPlace(s, d, rng(1), { reagan: 200, anderson: 0 });
  assert.ok(s.general.thirdBoost['anderson-ind'] < 0);
  assert.equal(s.lastDebate.winner, 'reagan');
});

test('Nashua: only Reagan and Bush, and Reagan can grab the microphone', () => {
  const s = newGame({ year: 1980, party: 'R', playerId: 'reagan', seed: 2 });
  s.date = '1980-02-23';
  const idx = dbt('Nashua');
  assert.deepEqual(debateField(s, e.debates[idx]).map(c => c.id).sort(), ['bush', 'reagan']);
  s.pendingDebate = idx;
  let t = startDebate(s, rng(1));
  const kinds = [];
  for (let i = 0; !t.liveDebate.result && i < 10; i++) { kinds.push(...debateOptions(t).map(o => o.kind)); t = answerDebate(t, 0, rng(i)); }
  assert.ok(kinds.includes('trap'));
});

test('Reagan skipped the Des Moines debate', () => {
  const s = newGame({ year: 1980, party: 'D', playerId: 'carter', seed: 2 });
  s.date = '1980-01-05';
  assert.ok(!debateField(s, e.debates[dbt('Des Moines')]).some(c => c.id === 'reagan'));
});

test('the 1980 guide uses 1980 facts', () => {
  const html = guideScreen(true, 'finance', 1980);
  assert.ok(html.includes('Money rules (the real 1980 law)'));
  assert.ok(html.includes('$14.7 million'));
  assert.ok(!guideScreen(true, null, 1980).includes('Eugene McCarthy'));
  assert.ok(guideScreen(true, null, 1980).includes('John Anderson'));
});

test('the March 1980 UN vote costs Carter momentum, and the computer Carter disavows it as he really did', async () => {
  const { fireEventsInPlace } = await import('../js/engine/events.js');
  const ev = e.events.find(x => x.id === 'un-vote');
  assert.ok(ev && ev.real[0].choice === 0);
  const s = newGame({ year: 1980, party: 'D', playerId: 'kennedy', seed: 4 });
  s.date = '1980-03-05'; s.candidates.carter.momentum = 0;
  s.eventsFired = e.events.filter(x => x.id !== 'un-vote').map(x => x.id);
  fireEventsInPlace(s, '1980-03-01');
  assert.equal(s.eventChoices['un-vote'].carter, 0);
  assert.equal(s.candidates.carter.momentum, -3);
});

test('the 1980 guide tells Kennedy players how to win', () => {
  assert.match(e.guide.whoFirst, /offering Jerry Brown the vice presidency/);
});
