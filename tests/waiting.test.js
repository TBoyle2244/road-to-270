import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { updatePolls } from '../js/engine/polls.js';
import { viewState, waitingFor } from '../js/ui/board.js';
import { renderGame } from '../js/ui/campaign.js';

function waiting() {
  const s = updatePolls(newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 }));
  s.date = '1976-07-19'; s.phase = 'primaries';
  s.nominees.D = 'carter'; s.conventionsDone.D = true;
  s.vp.D = { id: 'stevenson', name: 'Adlai Stevenson III', home: 'IL', ideology: -35 };
  s.candidates.ford.delegates = 1050; s.candidates.reagan.delegates = 1020;
  return s;
}

test('knows when the player is waiting on the other convention', () => {
  const w = waitingFor(waiting());
  assert.equal(w.party, 'R');
  assert.equal(w.date, '1976-08-16');
  assert.equal(w.leader, 'ford');
});

test('view treats the other party leader as the likely opponent', () => {
  const v = viewState(waiting());
  assert.equal(v.nominees.R, 'ford');
  assert.equal(waiting().nominees.R, null, 'the real game state is untouched');
});

test('screen says nominee and waiting, not primary season', () => {
  const html = renderGame({ game: waiting(), tab: 'campaign', queue: [] });
  assert.doesNotMatch(html, /Primary season/);
  assert.match(html, /Republican convention/);
  assert.match(html, /likely opponent/i);
  assert.match(html, /electors/);
});
