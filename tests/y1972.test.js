import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { guideScreen } from '../js/ui/guide.js';
import { realEV } from '../js/engine/score.js';
import { newGame } from '../js/engine/state.js';
import { finance } from '../js/engine/finance.js';

const e = getElection(1972);

test('1972 validates with real totals', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 538);
  assert.equal(realEV(1972, 'D'), 17, 'McGovern carried only Massachusetts and DC');
  assert.equal(e.delegatesToWin.D, 1509);
  assert.equal(e.calendar.filter(c => c.party === 'R').reduce((a, c) => a + c.delegates, 0), 1348);
  assert.equal(e.calendar.find(c => c.state === 'CA' && c.party === 'D').rule, 'wta');
});

test('1972 has no public money: private fundraising all year, no limit', () => {
  const s = newGame({ year: 1972, party: 'D', playerId: 'mcgovern', seed: 1 });
  const f = finance(s);
  assert.equal(f.matchingOn, false); assert.equal(f.generalGrant, 0);
  assert.equal(f.primaryLimit, Infinity); assert.equal(f.privateGeneral, true);
  const g = guideScreen(true, 'finance', 1972) + guideScreen(true, 'general', 1972);
  assert.match(g, /no federal matching money, public grant or spending limit in 1972/);
  assert.match(g, /no public money: both nominees keep raising private money/);
  assert.doesNotMatch(g, /Infinity|\$0K/);
});

test('Pat Paulsen really ran (as a joke); Eagleton needs a running mate', () => {
  const p = e.independent.candidates[0];
  assert.match(p.title, /\(ran in 1972\)/);
  assert.ok(e.events.find(x => x.id === 'eagleton-past').requiresVp);
  assert.match(guideScreen(true, 'independent', 1972), /Pat Paulsen, a TV comedian who really ran that year/);
});
