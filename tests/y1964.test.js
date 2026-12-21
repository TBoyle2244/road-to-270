import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { guideScreen } from '../js/ui/guide.js';
import { realEV } from '../js/engine/score.js';
import { electoral } from '../js/engine/era.js';

const e = getElection(1964);

test('1964 validates with real totals', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(electoral(1964).total, 538);
  assert.equal(realEV(1964, 'R'), 52, 'Goldwater carried Arizona and five Deep South states');
  assert.ok(e.states.some(s => s.code === 'DC'), '1964 was DC\'s first presidential vote');
  assert.equal(e.calendar.filter(c => c.party === 'R').reduce((a, c) => a + c.delegates, 0), 1300);
  assert.equal(e.debates.length, 0);
});

test('the guide says there were no debates and Gillespie really ran', () => {
  const g = guideScreen(true, 'debates', 1964) + guideScreen(true, 'independent', 1964);
  assert.match(g, /no debates/);
  assert.match(g, /Dizzy Gillespie, a jazz trumpeter who really ran that year/i);
});
