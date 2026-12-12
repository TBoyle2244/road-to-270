import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { fireEventsInPlace } from '../js/engine/events.js';
import { deserialize } from '../js/engine/save.js';
import { applyAction } from '../js/engine/actions.js';
import { rng } from '../js/engine/rng.js';
import { updatePolls } from '../js/engine/polls.js';
import { renderGame } from '../js/ui/campaign.js';

test('party-wide nationalShift applies once, not once per candidate', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  s.date = '1976-08-09';
  fireEventsInPlace(s, '1976-08-02'); // "pause" targets R; Ford and Reagan both active
  assert.ok(s.eventsFired.includes('pause'));
  assert.equal(s.general.shift, 1);
});

test('Bicentennial goes to the President, not every Republican', () => {
  const s = newGame({ year: 1976, party: 'R', playerId: 'reagan', seed: 1 });
  s.date = '1976-07-05';
  fireEventsInPlace(s, '1976-06-28');
  assert.ok(!s.pending.includes('bicentennial'));
});

test('custom name is escaped in general-election views', () => {
  let s = newGame({ year: 1976, party: 'D', seed: 1,
    custom: { name: '<img src=x onerror=alert(1)>', home: 'NY', ideology: 0, ratings: { money: 60, charisma: 60, organization: 60, debate: 60 } } });
  s = updatePolls(s);
  s.phase = 'general'; s.nominees = { D: 'player', R: 'ford' };
  for (const tab of ['campaign', 'polls', 'map']) {
    assert.ok(!renderGame({ game: s, tab, queue: [] }).includes('<img'), tab);
  }
});

test('no End week button once the game is over', () => {
  const s = updatePolls(newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 }));
  s.phase = 'results';
  assert.ok(!renderGame({ game: s, tab: 'news', queue: [] }).includes('end-week'));
});

test('shallow or broken saves are rejected', () => {
  assert.equal(deserialize(JSON.stringify({ version: 1, year: 1976, playerId: 'x', candidates: { x: {} }, date: '1976-01-01' })), null);
  const good = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  const noPending = { ...good }; delete noPending.pending;
  assert.equal(deserialize(JSON.stringify(noPending)), null);
  assert.ok(deserialize(JSON.stringify(good)));
});

test('a nominee waiting on the other convention campaigns for the general', () => {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });
  s.nominees.D = 'carter';
  const t = applyAction(s, 'carter', 'campaignState', 'OH', rng(1));
  assert.ok(t.general.presence.D.OH > 0);
  assert.equal(t.candidates.carter.presence.OH, undefined);
});

test('waiting nominee screens render and can pick general-election states', async () => {
  const { targetSheet } = await import('../js/ui/event-modal.js');
  const s = updatePolls(newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 }));
  s.nominees.D = 'carter'; s.vp.D = { id: 'mondale', name: 'Walter Mondale', home: 'MN', ideology: -50 };
  for (const tab of ['campaign', 'map', 'polls']) assert.doesNotThrow(() => renderGame({ game: s, tab, queue: [] }), tab);
  assert.match(targetSheet(s, 'campaignState'), /data-code="OH"/);
});
