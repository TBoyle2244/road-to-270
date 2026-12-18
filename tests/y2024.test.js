import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { guideScreen } from '../js/ui/guide.js';
import { newGame } from '../js/engine/state.js';
import { advanceWeek } from '../js/engine/turn.js';
import { resolveEvent } from '../js/engine/events.js';
import { handoffInPlace, HANDOFF_MOMENTUM } from '../js/engine/handoff.js';
import { debateField } from '../js/engine/debates.js';
import { aiPickVP } from '../js/engine/convention.js';

const e = getElection(2024);
const at = (s, date) => { s.date = date; return s; };

test('2024 validates, with real totals and rules', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 538);
  assert.equal(e.delegatesToWin.D, 1976);
  assert.equal(e.delegatesToWin.R, 1215);
  assert.equal(e.calendar.find(c => c.party === 'D').state, 'SC', 'South Carolina voted first for Democrats');
  assert.equal(e.rules.general.publicGrant, 123600);
});

test('the D nominee side and Trump get the same number of real events; Kennedy really ran, The Rock is a what-if', () => {
  const n = id => e.events.filter(x => x.target === id).length;
  assert.equal(n('biden24') + n('harris24'), n('trump24'));
  const [rock, rfk] = e.independent.candidates;
  assert.match(rock.title, /\(What-if\)/);
  assert.match(rfk.title, /\(ran in 2024\)/);
  assert.match(guideScreen(true, 'independent', 2024), /Robert F\. Kennedy Jr\., a .* who really ran that year/);
});

test('a computer Biden hands his campaign to Harris on July 21', () => {
  const s = newGame({ year: 2024, party: 'R', playerId: 'trump24', seed: 3 });
  const b = s.candidates.biden24;
  b.delegates = 3000; b.money = 5000;
  assert.equal(s.candidates.harris24.active, false);
  assert.equal(handoffInPlace(at(s, '2024-07-14')), false);
  assert.equal(handoffInPlace(at(s, '2024-07-21')), true);
  const h = s.candidates.harris24;
  assert.equal(h.active, true); assert.equal(b.active, false);
  assert.equal(h.delegates, 3000); assert.ok(h.money >= 5000);
  assert.ok(h.momentum >= HANDOFF_MOMENTUM);
  assert.equal(handoffInPlace(s), false, 'only once');
});

test('Harris does not enter on her own if a player Biden stays in', () => {
  let s = newGame({ year: 2024, party: 'D', playerId: 'biden24', seed: 3 });
  s.date = '2024-07-15';
  assert.equal(handoffInPlace(at(structuredClone(s), '2024-07-22')), false, 'the player decides');
  s = advanceWeek(s, []);
  assert.ok(s.pending.includes('step-aside'));
  const stay = resolveEvent(s, 'step-aside', 1);
  assert.equal(stay.playerId, 'biden24');
  assert.equal(advanceWeek(stay, []).candidates.harris24.active, false);
  const go = resolveEvent(s, 'step-aside', 0);
  assert.equal(go.playerId, 'harris24');
  assert.equal(go.candidates.biden24.active, false);
});

test('the June debate uses the likely nominees before the conventions', () => {
  const s = newGame({ year: 2024, party: 'R', playerId: 'trump24', seed: 3 });
  s.candidates.biden24.delegates = 3000; s.candidates.trump24.delegates = 2000;
  const ids = debateField(s, e.debates.find(d => d.presumptive)).map(c => c.id).sort();
  assert.deepEqual(ids, ['biden24', 'trump24']);
});

test('Harris never picks herself as running mate', () => {
  const s = newGame({ year: 2024, party: 'R', playerId: 'trump24', seed: 3 });
  assert.notEqual(aiPickVP(s, 'D', 'harris24').name, 'Kamala Harris');
  assert.equal(aiPickVP(s, 'D', 'biden24').name, 'Kamala Harris');
});

test('the guide explains stepping aside with the real bump', () => {
  const g = guideScreen(true, 'general', 2024) + guideScreen(true, 'independent', 2024) + guideScreen(true, 'primaries', 2024);
  assert.match(JSON.stringify(e.handoff), new RegExp(`\\+${HANDOFF_MOMENTUM} momentum`));
  assert.match(g, /Stepping aside/);
});
