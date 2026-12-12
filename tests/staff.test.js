import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { applyAction } from '../js/engine/actions.js';
import { checkDropouts } from '../js/engine/primaries.js';
import { issueFit } from '../js/engine/issues.js';
import { primaryStrength } from '../js/engine/polls.js';
import { hasRole, HIRE_COST } from '../js/engine/staff.js';
import { validateElection } from '../js/data/schema.js';
import { getElection } from '../js/data/index.js';
import { rng } from '../js/engine/rng.js';

const start = (pid = 'udall') => newGame({ year: 1976, party: 'D', playerId: pid, seed: 2 });

test('data with staff and endorsers validates', () => {
  assert.deepEqual(validateElection(getElection(1976)), []);
});

test('real staff start with their 1976 candidate', () => {
  const s = start();
  assert.equal(s.staff.hjordan, 'carter');
  assert.equal(s.staff['g-manager1'], null);
  assert.ok(hasRole(s, 'carter', 'pollster'));
});

test('hiring a free staffer costs money and adds the role effect', () => {
  const s = start();
  s.candidates.udall.money = 1000;
  const t = applyAction(s, 'udall', 'recruit', 'g-manager1', rng(1));
  assert.equal(t.staff['g-manager1'], 'udall');
  assert.equal(t.candidates.udall.money, 1000 - HIRE_COST);
  assert.equal(t.candidates.udall.org, s.candidates.udall.org + 10);
});

test('cannot poach staff from an active rival or double up a role', () => {
  const s = start();
  s.candidates.udall.money = 5000;
  assert.equal(applyAction(s, 'udall', 'recruit', 'hjordan', rng(1)).staff.hjordan, 'carter');
  const t = applyAction(s, 'udall', 'recruit', 'g-manager1', rng(1));
  assert.equal(applyAction(t, 'udall', 'recruit', 'g-manager2', rng(1)).staff['g-manager2'], null);
});

test('dropping out releases staff', () => {
  const s = start();
  s.candidates.carter.money = -500;
  const t = checkDropouts(s);
  assert.equal(t.staff.hjordan, null);
});

test('a pollster sharpens issue fit', () => {
  const s = start();
  const before = issueFit(s, s.candidates.carter, 'South', 'primary');
  s.staff.pcaddell = null;
  assert.ok(issueFit(s, s.candidates.carter, 'South', 'primary') < before);
});

test('winning an endorsement boosts its home region and locks it', () => {
  let s = start();
  s.candidates.udall.momentum = 40;
  s.candidates.udall.ratings.charisma = 95;
  let tries = 0;
  while (s.endorsers.tkennedy !== 'udall' && tries++ < 30) s = applyAction(s, 'udall', 'seekEndorsement', 'tkennedy', rng(tries));
  assert.equal(s.endorsers.tkennedy, 'udall');
  assert.ok(s.candidates.udall.boost.NE > 0);
  const before = primaryStrength(start(), start().candidates.udall, 'MA');
  assert.ok(primaryStrength(s, s.candidates.udall, 'MA') > before);
  const t = applyAction(s, 'carter', 'seekEndorsement', 'tkennedy', rng(1));
  assert.equal(t.endorsers.tkennedy, 'udall');
});

test('cannot seek an endorser from the other party', () => {
  const s = start();
  const t = applyAction(s, 'udall', 'seekEndorsement', 'helms', rng(1));
  assert.equal(t.endorsers.helms, null);
});
