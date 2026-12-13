import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { applyAction } from '../js/engine/actions.js';
import { roleFactor, upgrades } from '../js/engine/staff.js';
import { getElection } from '../js/data/index.js';
import { validateElection } from '../js/data/schema.js';
import { updatePolls } from '../js/engine/polls.js';
import { renderGame } from '../js/ui/campaign.js';
import { rng } from '../js/engine/rng.js';

const e = getElection(1976);
const g = () => newGame({ year: 1976, party: 'D', playerId: 'udall', seed: 1 });

test('every staffer has a 1-5 skill and data validates', () => {
  for (const p of e.staff) assert.ok(p.skill >= 1 && p.skill <= 5, p.id);
  assert.deepEqual(validateElection(e), []);
});

test('a better finance chair raises more money', () => {
  const raise = id => { const s = g(); s.staff[id] = 'udall'; return applyAction(s, 'udall', 'fundraise', null, rng(1)).candidates.udall.money - s.candidates.udall.money; };
  const none = (() => { const s = g(); return applyAction(s, 'udall', 'fundraise', null, rng(1)).candidates.udall.money - s.candidates.udall.money; })();
  const weak = e.staff.filter(p => p.role === 'fundraiser').sort((a, b) => a.skill - b.skill)[0];
  assert.ok(raise(weak.id) > none);
  const s = g(); s.staff[weak.id] = 'udall';
  assert.equal(roleFactor(s, 'udall', 'fundraiser'), weak.skill / 3);
});

test('hiring a better person for a filled job replaces the old one', () => {
  const s = g(); s.candidates.udall.money = 5000;
  s.staff['g-manager2'] = 'udall';
  const better = e.staff.find(p => p.role === 'manager' && p.skill > e.staff.find(x => x.id === 'g-manager2').skill && !p.with);
  const t = applyAction(s, 'udall', 'recruit', better.id, rng(1));
  assert.equal(t.staff[better.id], 'udall');
  assert.equal(t.staff['g-manager2'], null, 'old manager is let go');
  assert.ok(t.candidates.udall.org > s.candidates.udall.org);
});

test('cannot replace with someone no better', () => {
  const s = g(); s.candidates.udall.money = 5000;
  s.staff['g-manager1'] = 'udall';
  const t = applyAction(s, 'udall', 'recruit', 'g-manager2', rng(1));
  assert.equal(t.staff['g-manager2'], null);
});

test('upgrades lists better free people and the Team tab shows them', () => {
  const s = updatePolls(g());
  s.staff['g-pollster'] = 'udall';
  s.staff.pcaddell = null; // Caddell becomes free
  const ups = upgrades(s, 'udall');
  assert.ok(ups.some(u => u.person.id === 'pcaddell' && u.current.id === 'g-pollster'));
  const html = renderGame({ game: s, tab: 'team', queue: [] });
  assert.match(html, /Better people available/);
  assert.match(html, /Pat Caddell/);
  assert.match(html, /★/);
});
