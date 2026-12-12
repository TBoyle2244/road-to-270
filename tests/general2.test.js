import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { generalMargin, electionNight, thirdPartyShare } from '../js/engine/general.js';
import { runDebate } from '../js/engine/debates.js';
import { advanceWeek } from '../js/engine/turn.js';
import { nightSteps } from '../js/engine/night.js';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { rng } from '../js/engine/rng.js';

function gen() {
  const s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 3 });
  s.phase = 'general'; s.nominees = { D: 'carter', R: 'ford' }; s.conventionsDone = { D: true, R: true };
  s.vp = { D: getElection(1976).vpShortlist.D[0], R: getElection(1976).vpShortlist.R[0] };
  for (const c of Object.values(s.candidates)) c.active = ['carter', 'ford'].includes(c.id);
  return s;
}

test('data still validates', () => assert.deepEqual(validateElection(getElection(1976)), []));

test('McCarthy takes a small share, mostly from the Democrat', () => {
  const s = gen();
  const share = thirdPartyShare(s, 'MN');
  assert.ok(share > 0.9 && share < 5, `MN share ${share}`);
  assert.ok(thirdPartyShare(s, 'TX') < share, 'home state is stronger');
  const noMc = JSON.parse(JSON.stringify(s)); noMc.noThirdParty = true;
  assert.ok(generalMargin(s, 'OH') < generalMargin(noMc, 'OH'));
});

test('election night reports third-party vote and every state', () => {
  const night = electionNight(gen(), rng(2));
  assert.ok(night.thirdParty.mccarthy > 0);
  assert.equal(night.ev.D + night.ev.R, 538);
});

test('the VP debate moves the race a little', () => {
  const s = gen();
  const t = runDebate(s, { date: '1976-10-15', phase: 'vp', title: 'VP debate' }, rng(4));
  assert.notEqual(t.general.shift, s.general.shift);
  assert.ok(Math.abs(t.general.shift - s.general.shift) <= 1);
});

test('poll history grows every week', () => {
  let s = newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 3 });
  s = advanceWeek(s, []);
  s.pending = [];
  s = advanceWeek(s, []);
  assert.equal(s.history.length, 2);
  assert.ok(s.history[1].p.D.carter > 0);
});

test('election night goes hour by hour and holds close states until the end', () => {
  const s = gen();
  s.results = electionNight(s, rng(2));
  const steps = nightSteps(s);
  assert.ok(steps.length >= 6);
  const hours = steps.map(x => x.hour);
  assert.deepEqual(hours, [...hours].sort((a, b) => a - b));
  const last = steps[steps.length - 1];
  assert.equal(Object.keys(last.called).length, 51);
  for (const step of steps.slice(0, -1)) {
    for (const code of Object.keys(step.called)) assert.ok(Math.abs(s.results.results[code].margin) >= 2 || step === last, code);
  }
});
