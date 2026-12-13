import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { newGame } from '../js/engine/state.js';
import { applyAction } from '../js/engine/actions.js';
import { checkDropouts } from '../js/engine/primaries.js';
import { primaryStrength } from '../js/engine/polls.js';
import { generalMargin } from '../js/engine/general.js';
import { DIFFICULTY } from '../js/engine/difficulty.js';
import { VERSION, CHANGELOG } from '../js/version.js';
import { rng } from '../js/engine/rng.js';

const g = (difficulty, pid = 'udall') => newGame({ year: 1976, party: 'D', playerId: pid, seed: 2, difficulty });

test('difficulty is stored and defaults to normal', () => {
  assert.equal(newGame({ year: 1976, party: 'D', playerId: 'udall', seed: 1 }).difficulty, 'normal');
  assert.equal(g('hard').difficulty, 'hard');
  assert.equal(g('bogus').difficulty, 'normal');
});

test('starting money: easy > normal > hard', () => {
  const m = d => g(d).candidates.udall.money;
  assert.ok(m('easy') > m('normal') && m('normal') > m('hard'));
  assert.equal(g('hard').candidates.carter.money, g('easy').candidates.carter.money, 'rivals are unchanged');
});

test('your fundraising: easy > normal > hard', () => {
  const gain = d => { const s = g(d); return applyAction(s, 'udall', 'fundraise', null, rng(1)).candidates.udall.money - s.candidates.udall.money; };
  assert.ok(gain('easy') > gain('normal') && gain('normal') > gain('hard'));
});

test('rival rallies are weaker on easy, stronger on hard', () => {
  const rally = d => applyAction(g(d), 'carter', 'campaignState', 'GA', rng(1)).candidates.carter.presence.GA;
  assert.ok(rally('easy') < rally('normal') && rally('normal') < rally('hard'));
});

test('debt limit depends on difficulty', () => {
  const folds = (d, money) => { const s = g(d); s.candidates.udall.money = money; return checkDropouts(s).candidates.udall.crisis > 0; }; // past the limit = money crisis
  assert.equal(folds('easy', -300), false);
  assert.equal(folds('normal', -300), true);
  assert.equal(folds('hard', -150), true);
  assert.equal(folds('normal', -150), false);
});

test('your standing with voters: easy > normal > hard', () => {
  const st = d => { const s = g(d); return primaryStrength(s, s.candidates.udall, 'NH'); };
  assert.ok(st('easy') > st('normal') && st('normal') > st('hard'));
  const gm = d => { const s = g(d, 'carter'); s.phase = 'general'; s.nominees = { D: 'carter', R: 'ford' }; return generalMargin(s, 'OH'); };
  assert.ok(gm('easy') > gm('normal') && gm('normal') > gm('hard'));
});

test('version is shown consistently', () => {
  assert.match(VERSION, /^\d+\.\d+\.\d+$/);
  assert.equal(JSON.parse(fs.readFileSync('version.json', 'utf8')).version, VERSION);
  assert.equal(CHANGELOG[0].version, VERSION);
  assert.ok(Object.keys(DIFFICULTY).join() === 'easy,normal,hard');
});
