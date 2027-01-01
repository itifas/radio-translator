import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TEXTS, say } from '../src/ui/i18n.js';

const { pairs } = JSON.parse(fs.readFileSync(new URL('../src/engine/catalog.json', import.meta.url)));
const places = (text) => (text.match(/\{\w+\}/g) ?? []).sort().join();

test('the app speaks every language it can translate into', () => {
  const offered = ['en', ...Object.keys(pairs).filter((p) => p.startsWith('en-')).map((p) => p.slice(3))].sort();
  assert.deepEqual(Object.keys(TEXTS).sort(), offered);
});

for (const [code, texts] of Object.entries(TEXTS)) test(`texts in ${code} are complete`, () => {
  assert.deepEqual(Object.keys(texts), Object.keys(TEXTS.en));
  for (const [key, text] of Object.entries(texts)) {
    assert.ok(text.trim(), `${key} is empty`);
    assert.equal(places(text), places(TEXTS.en[key]), `${key} has other {words} than the English text`);
  }
  // These messages tell the user which button to press.
  for (const key of ['emptyText', 'noDevice', 'lost', 'engine']) assert.ok(texts[key].includes(texts.listen), `${key} does not name the Listen button`);
});

test('words in braces are filled in', () => {
  assert.equal(say('{done} of {total}', { done: 1, total: 2 }), '1 of 2');
});
