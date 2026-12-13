import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { VERSION } from '../js/version.js';

const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
const js = walk('js').filter(f => f.endsWith('.js'));

test('index.html loads every module stamped with the current version (run npm run stamp)', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  const map = JSON.parse(html.match(/<script type="importmap">([\s\S]*?)<\/script>/)[1]);
  for (const f of js) assert.equal(map.imports[`./${f}`], `./${f}?v=${VERSION}`, f);
  assert.ok(html.includes(`js/main.js?v=${VERSION}`));
  assert.ok(html.includes(`css/style.css?v=${VERSION}`));
  assert.ok(html.indexOf('type="importmap"') < html.indexOf('js/main.js?v='), 'import map must come first');
});

test('offline service worker caches this version', () => {
  const sw = fs.readFileSync('sw.js', 'utf8');
  assert.ok(sw.includes(`road-to-270-${VERSION}`));
  for (const f of js) assert.ok(sw.includes(`./${f}?v=${VERSION}`), f);
});
