import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GUIDE, FAQ, guideScreen } from '../js/ui/guide.js';
import { COST } from '../js/engine/actions.js';
import { HIRE_COST, WAGE } from '../js/engine/staff.js';
import { COURT_COST } from '../js/engine/floor.js';
import { THRESHOLD, DEBT_LIMIT } from '../js/engine/primaries.js';
import { GENERAL_GRANT } from '../js/engine/turn.js';
import { SPEECH_WEEKS } from '../js/engine/issues.js';
import { DEBATE_ROUNDS } from '../js/engine/debatePlay.js';

const text = JSON.stringify(GUIDE) + JSON.stringify(FAQ);

test('guide numbers match the game', () => {
  for (const s of [`$${COST.campaignState}K`, `$${COST.runAds}K`, `$${COST.hireStaff}K`, `$${HIRE_COST}K`, `$${WAGE}K`,
    `$${COURT_COST}K`, `${THRESHOLD}%`, `$${-DEBT_LIMIT}K`, `$${GENERAL_GRANT / 1000}M`, `${SPEECH_WEEKS} weeks`, `$${COST.giveSpeech}K`, `Answer ${DEBATE_ROUNDS} moderator questions`]) {
    assert.ok(text.includes(s), `guide should mention ${s}`);
  }
});

test('guide renders every section and the FAQ', () => {
  const html = guideScreen(false);
  for (const s of GUIDE) assert.ok(html.includes(s.title.replace('&', '&amp;')), s.title);
  assert.ok(FAQ.length >= 10);
  assert.ok(html.includes('guide-close'));
});
