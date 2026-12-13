import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { hireSheet } from '../js/ui/event-modal.js';
import { ROLE_DETAIL, ROLE_LABELS, WAGE, HIRE_COST } from '../js/engine/staff.js';

const s = () => newGame({ year: 1976, party: 'D', playerId: 'carter', seed: 1 });

test('every job explains what it does, helps and hurts', () => {
  for (const role of Object.keys(ROLE_LABELS)) {
    const d = ROLE_DETAIL[role];
    assert.ok(d && d.what && d.helps && d.hurts, role);
  }
});

test('hire sheet groups by job and shows who you already have', () => {
  const html = hireSheet(s());
  for (const label of Object.values(ROLE_LABELS)) assert.ok(html.includes(label), label);
  assert.ok(html.includes('Hamilton Jordan'), 'Carter already has Jordan as manager');
  assert.match(html, /On your team/);
  assert.ok(html.includes(`$${WAGE}K a week`));
});

test('queued hire shows as joining this week', () => {
  const html = hireSheet(s(), [{ action: 'recruit', target: 'g-fund1' }]);
  assert.match(html, /Joining this week/);
});

test('hire cost is shown', () => {
  assert.ok(hireSheet(s()).includes(`$${HIRE_COST}K`));
});
