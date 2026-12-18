import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { guideScreen } from '../js/ui/guide.js';

const e = getElection(2004);

test('2004 validates, with the 2000-census map and real totals and money', () => {
  assert.deepEqual(validateElection(e), []);
  assert.equal(e.states.reduce((a, s) => a + s.ev, 0), 538);
  assert.equal(e.states.find(s => s.code === 'TX').ev, 34);
  assert.equal(e.states.find(s => s.code === 'NY').ev, 31);
  assert.deepEqual(e.delegatesToWin, { D: 2162, R: 1255 });
  const dPledged = e.calendar.filter(c => c.party === 'D').reduce((a, c) => a + c.delegates, 0);
  assert.equal(dPledged + e.superdelegates.D.count, 4322);
  assert.equal(e.rules.general.publicGrant, 74620);
  for (const id of ['bush04', 'kerry', 'dean']) assert.ok(e.candidates.find(c => c.id === id).noMatching, `${id} turned down matching money`);
});

test('Jesse Ventura is a labeled what-if, and his invented events say so', () => {
  const v = e.independent.candidates.find(c => c.id === 'ventura04');
  assert.match(v.title, /\(What-if\)/);
  for (const ev of e.events.filter(x => x.target === 'ventura04')) assert.ok(ev.game, `${ev.id} is marked as not history`);
  assert.match(guideScreen(true, 'independent', 2004), /never actually ran/);
});
