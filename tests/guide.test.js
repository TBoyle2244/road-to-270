import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GUIDE, FAQ, guideScreen } from '../js/ui/guide.js';
import { COST } from '../js/engine/actions.js';
import { HIRE_COST, WAGE } from '../js/engine/staff.js';
import { COURT_COST } from '../js/engine/floor.js';
import { THRESHOLD, DEBT_LIMIT } from '../js/engine/primaries.js';
import { getElection } from '../js/data/index.js';
import { money } from '../js/engine/util.js';
const R = getElection(1976).rules;
const GENERAL_GRANT = R.general.publicGrant * R.moneyScale;
const PRIMARY_LIMIT = R.primary.spendingLimit * R.moneyScale;
import { SPEECH_WEEKS } from '../js/engine/issues.js';
import { DEBATE_ROUNDS } from '../js/engine/debatePlay.js';

const text = JSON.stringify(GUIDE) + JSON.stringify(FAQ);

test('guide numbers match the game', () => {
  for (const s of [`$${COST.campaignState}K`, `$${COST.runAds}K`, `$${COST.hireStaff}K`, `$${HIRE_COST}K`, `$${WAGE}K`,
    `$${COURT_COST}K`, `${THRESHOLD}%`, `$${-DEBT_LIMIT}K`, money(GENERAL_GRANT), money(PRIMARY_LIMIT), `$21.8 million`, `$10.9 million`, 'March 22', `${SPEECH_WEEKS} weeks`, `$${COST.giveSpeech}K`, `${['Zero','One','Two','Three','Four','Five','Six'][DEBATE_ROUNDS]} questions on real 1976 issues`]) {
    assert.ok(text.includes(s), `guide should mention ${s}`);
  }
});

test('guide renders every section and the FAQ', () => {
  const html = guideScreen(false, null, 1976);
  for (const s of GUIDE) assert.ok(html.includes(s.title.replace('&', '&amp;')), s.title);
  assert.ok(FAQ.length >= 10);
  assert.ok(html.includes('guide-close'));
});

test('every ? link points at a real guide section', async () => {
  const { GUIDE_IDS } = await import('../js/ui/guide.js');
  const fs = await import('node:fs');
  const used = new Set();
  for (const f of fs.readdirSync('js/ui')) {
    for (const m of fs.readFileSync(`js/ui/${f}`, 'utf8').matchAll(/helpLink\(([^)]*)\)/g)) {
      for (const id of m[1].matchAll(/'([a-z]+)'/g)) used.add(id[1]);
    }
  }
  assert.ok(used.size >= 8, `only ${used.size} sections linked`);
  for (const id of used) assert.ok(GUIDE_IDS.includes(id), `no guide section "${id}"`);
});

test('guide opens at the requested section', () => {
  const html = guideScreen(true, 'debates', 1976);
  assert.match(html, /id="g-debates" open/);
  assert.doesNotMatch(html, /id="g-week" open/);
});

test('guide explains debate advice staff and dropout endorsements', async () => {
  const { ADVICE_STAFF } = await import('../js/engine/debatePlay.js');
  const t = text.toLowerCase();
  for (const role of ['pollster', 'press secretary', 'campaign manager']) assert.ok(t.includes(role), role);
  assert.equal(Object.keys(ADVICE_STAFF).length, 3);
  assert.ok(t.includes('half of their delegates'));
});

test('guide names the real 1976 delegate rules', () => {
  for (const s of ['Illinois, Pennsylvania and Texas', 'California and Maryland', 'Mississippi, Iowa and New York', '15%']) assert.ok(text.includes(s), s);
});

test('guide states the real debate momentum numbers', async () => {
  const { DEBATE_MOMENTUM } = await import('../js/engine/debates.js');
  const html = guideScreen(true, 'debates', 1976);
  assert.ok(html.includes(`winner gains ${DEBATE_MOMENTUM.first} momentum`));
  assert.ok(html.includes(`last place ${DEBATE_MOMENTUM.last}`));
});

test('guide states general ad prices and debate swing from the engine', async () => {
  const { GENERAL_AD } = await import('../js/engine/actions.js');
  const { GENERAL_DEBATE_MAX, VP_DEBATE_MAX } = await import('../js/engine/debates.js');
  const all = guideScreen(true, 'debates', 1976) + guideScreen(true, 'actions', 1976);
  assert.ok(all.includes(`$${GENERAL_AD.base}K plus $${GENERAL_AD.perElector}K per electoral vote`));
  assert.ok(all.includes(`up to ${GENERAL_DEBATE_MAX} points nationwide`));
  assert.ok(all.includes(`worth up to ${VP_DEBATE_MAX} points`));
});

test('guide states national TV and endorsement baggage numbers from the engine', async () => {
  const { NATIONAL_TV } = await import('../js/engine/actions.js');
  const { ENDORSE_BAGGAGE } = await import('../js/engine/staff.js');
  const html = guideScreen(true, 'actions', 1976) + guideScreen(true, 'endorsements', 1976);
  assert.ok(html.includes(`$${NATIONAL_TV.primaryCost}K in the primaries ($${NATIONAL_TV.generalCost}K in the general)`));
  assert.ok(html.includes(`adds ${NATIONAL_TV.momentum} momentum`));
  assert.ok(html.includes(`up to ${ENDORSE_BAGGAGE} points per point of their weight`));
});

test('guide ranks issues by the national weights in the data', async () => {
  const { issueRanking } = await import('../js/engine/issues.js');
  const html = guideScreen(true, 'issues', 1976);
  const names = issueRanking(1976, null).map(r => r.issue.name);
  assert.ok(html.includes(names.join(', ')));
  assert.equal(names[0], 'Jobs and the economy');
});

test('2024 guide: stepping aside gives the real bump', async () => {
  const { HANDOFF_MOMENTUM } = await import('../js/engine/handoff.js');
  assert.ok(getElection(2024).handoff.guideHelps.includes(`+${HANDOFF_MOMENTUM} momentum`));
});
