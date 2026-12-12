import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { newGame } from '../js/engine/state.js';
import { fireEventsInPlace, resolveEvent } from '../js/engine/events.js';
import { historyDiff } from '../js/engine/history.js';

const e = getElection(1976);

test('data validates with the bigger event list', () => {
  assert.deepEqual(validateElection(e), []);
  assert.ok(e.events.length >= 25, `${e.events.length} events`);
  for (const ev of e.events) assert.ok(ev.date >= e.startDate && ev.date <= e.electionDay, ev.id);
});

test('real 1976 map gives Carter 297', () => {
  const ev = { D: 0, R: 0 };
  for (const st of e.states) ev[e.realWinners[st.code]] += st.ev;
  assert.equal(ev.D, 297);
});

test('a follow-up fires only for the choice that set it up', () => {
  const play = choice => {
    let s = newGame({ year: 1976, party: 'R', playerId: 'ford', seed: 1 });
    s.date = '1975-10-20'; fireEventsInPlace(s, '1975-10-13');
    s = resolveEvent(s, 'pardon', choice);
    s.date = '1976-02-02'; fireEventsInPlace(s, '1976-01-26');
    return s;
  };
  assert.ok(play(1).pending.includes('pardon-redux'));
  assert.ok(!play(0).pending.includes('pardon-redux'));
});

test('AI choices also set up follow-ups', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  s.date = '1976-09-27'; s.phase = 'general'; s.nominees = { D: 'carter', R: 'ford' };
  fireEventsInPlace(s, '1976-09-20');
  assert.ok(s.eventChoices['ruff-probe'].ford !== undefined);
  s.date = '1976-10-14'; fireEventsInPlace(s, '1976-10-07');
  assert.ok(s.eventsFired.includes('ruff-cleared'));
});

test('historyDiff lists flipped states and nominee differences', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'udall', seed: 1 });
  s.nominees = { D: 'udall', R: 'reagan' };
  s.results = { results: Object.fromEntries(e.states.map(st => [st.code, { winner: st.code === 'OH' ? 'R' : e.realWinners[st.code] }])) };
  const d = historyDiff(s);
  assert.deepEqual(d.flipped.map(f => f.code), ['OH']);
  assert.equal(d.nominees.D.changed, true);
  assert.equal(d.nominees.R.real, 'Gerald Ford');
});
