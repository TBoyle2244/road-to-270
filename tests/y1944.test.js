import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { realEV } from '../js/engine/score.js';
import { guideScreen } from '../js/ui/guide.js';

const e = getElection(1944);

test('1944 validates: 531 electoral votes, Roosevelt 432 to Dewey 99', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 531);
  assert.equal(realEV(1944, 'D'), 432);
  assert.equal(realEV(1944, 'R'), 99);
  assert.equal(e.rules.adMedium, 'radio');
  assert.deepEqual(e.calendar.filter(c => c.type === 'primary').map(c => c.state), ['WI']);
});

test('the 1944 celebrity is invented and labeled; Truman is on the running-mate list', () => {
  assert.match(e.independent.candidates[0].title, /\(game character\)/);
  assert.ok(e.vpShortlist.D.some(v => v.name === 'Harry Truman'));
  assert.match(guideScreen(true, 'independent', 1944), /Tommy Larkin/);
});
