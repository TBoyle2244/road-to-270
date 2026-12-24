import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { realEV } from '../js/engine/score.js';
import { guideScreen } from '../js/ui/guide.js';

const e = getElection(1940);

test('1940 validates: 531 electoral votes, Roosevelt 449 to Willkie 82', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 531);
  assert.equal(realEV(1940, 'D'), 449);
  assert.equal(realEV(1940, 'R'), 82);
  assert.equal(e.rules.adMedium, 'radio');
  assert.deepEqual(e.calendar.filter(c => c.type === 'primary' && c.party === 'R').map(c => c.state).sort(), ['IL', 'NE', 'PA', 'WI']);
  assert.equal(e.calendar.filter(c => c.party === 'R').reduce((a, c) => a + c.delegates, 0), 1000);
});

test('Willkie skips the primaries; Gracie Allen really ran and is labeled', () => {
  assert.equal(e.candidates.find(c => c.id === 'willkie40').entryDate, '1940-05-01');
  assert.match(e.independent.candidates[0].title, /\(ran in 1940\)/);
  assert.match(guideScreen(true, 'independent', 1940), /Gracie Allen/);
});
