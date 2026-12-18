import { test } from 'node:test';
import assert from 'node:assert/strict';
import { YEARS, getElection } from '../js/data/index.js';
import { issueRanking, issueWeight } from '../js/engine/issues.js';

test('every issue has a national weight from a poll, and every year names its source', () => {
  for (const y of YEARS) {
    const e = getElection(y);
    assert.ok(e.issueSource, `${y} source`);
    for (const i of e.issues) assert.ok(i.weight > 0, `${y} ${i.id}`);
  }
});

test('the economy ranks first nationally in 1976 and 1980, as the polls of the time said', () => {
  assert.equal(issueRanking(1976, null)[0].issue.id, 'economy');
  assert.equal(issueRanking(1980, null)[0].issue.id, 'inflation');
});

test('regional ranking uses national weight times the region', () => {
  const e = getElection(1980);
  const defense = e.issues.find(i => i.id === 'defense');
  assert.equal(issueWeight(defense, 'South'), defense.weight * defense.salience.South);
  const south = issueRanking(1980, 'South').map(r => r.issue.id);
  assert.ok(south.indexOf('defense') < south.indexOf('era'));
});
