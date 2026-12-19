import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame } from '../js/engine/state.js';
import { checkAchievements, emptyProgress, ACHIEVEMENTS, celebrities } from '../js/engine/achievements.js';
import { getElection, YEARS } from '../js/data/index.js';
import { guideScreen } from '../js/ui/guide.js';
import ODDS from '../js/data/odds.js';

const finish = (g, ev, out = 'won') => {
  const e = getElection(g.year);
  const side = g.candidates[g.playerId].party;
  g.phase = 'results'; g.outcome = { type: out }; g.results = { ev, results: {} };
  for (const s of e.states) g.results.results[s.code] = { winner: e.realWinners[s.code] };
  return g;
};

test('winning as the real loser unlocks First term, Upset and Rewrite history once', () => {
  const g = newGame({ year: 2024, party: 'D', playerId: 'harris24', seed: 1 });
  g.nominees = { D: 'harris24', R: 'trump24' };
  finish(g, { D: 300, R: 238 });
  const { progress, fresh } = checkAchievements(emptyProgress(), g);
  const ids = fresh.map(a => a.id);
  for (const id of ['first', 'beat', 'upset', 'replay']) assert.ok(ids.includes(id), id);
  assert.ok(!ids.includes('landslide'));
  assert.deepEqual(progress.years, [2024]);
  assert.equal(checkAchievements(progress, g).fresh.length, 0, 'never twice');
});

test('Dark horse: a nomination the real candidate lost', () => {
  const g = newGame({ year: 2024, party: 'R', playerId: 'haley', seed: 1 });
  g.nominees = { D: 'harris24', R: 'haley' };
  finish(g, { D: 300, R: 238 }, 'lost');
  assert.ok(checkAchievements(emptyProgress(), g).fresh.some(a => a.id === 'darkhorse'));
});

test('Star power counts celebrity wins; real independents do not count', () => {
  assert.ok(celebrities().includes('2024:rock'));
  assert.ok(!celebrities().includes('2024:rfk24'));
  const g = newGame({ year: 2024, party: 'I', playerId: 'rock', seed: 1 });
  finish(g, { D: 100, R: 100, I: 338 });
  const r = checkAchievements(emptyProgress(), g);
  assert.deepEqual(r.progress.celebWins, ['2024:rock']);
  assert.ok(r.fresh.some(a => a.id === 'third'));
  const star = ACHIEVEMENTS.find(a => a.id === 'stars');
  assert.deepEqual(star.progress(r.progress), { have: 1, of: celebrities().length });
});

test('history odds exist for every year and the guide explains both features', () => {
  for (const y of YEARS) {
    assert.ok(ODDS[y], `odds for ${y} (run node tools/odds.mjs 100 ${y})`);
    assert.ok(ODDS[y].games >= 50 && ODDS[y].repeat >= 0 && ODDS[y].repeat <= 100);
  }
  const g = guideScreen(true, 'general', 2024);
  assert.ok(g.includes(`${ACHIEVEMENTS.length} goals`));
  assert.match(g, /History odds/);
});
