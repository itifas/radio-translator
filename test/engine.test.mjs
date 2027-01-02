import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const require = createRequire(import.meta.url);
const { findLanguage, readSpeech, tidy, SPOKEN } = require('../src/engine/text.cjs');
const { Models } = require('../src/engine/models.cjs');
const { openingFor, sizeFor, withRoom } = require('../src/engine/greek.cjs');
const catalog = require('../src/engine/catalog.json');

test('the language is read from the text', () => {
  const cases = {
    el: 'Καλησπέρα σε όλους από τη Λευκωσία', ru: 'Добрый вечер всем', uk: 'Добрий вечір усім, дякую за звʼязок', bg: 'Добър вечер на всички, как се чувате',
    de: 'Guten Abend, wie geht es dir heute', fr: 'bonsoir à tous, je suis à Paris', it: 'buonasera a tutti, qui Italia', es: 'hola buenas noches a todos',
  };
  for (const [code, text] of Object.entries(cases)) assert.equal(findLanguage(text), code, text);
});
test('call signs alone keep the language of the conversation', () => {
  assert.equal(findLanguage('CQ CQ CQ N0CALL', 'de'), 'de');
  assert.equal(findLanguage('73', 'ru'), 'ru');
  assert.equal(findLanguage('CQ CQ', 'ru'), 'en');
});
test('noise and loops are dropped, weak lines are marked', () => {
  for (const text of ['', ' . ', 'a', 'Uh', 'Um, uh.', 'you '.repeat(20)]) assert.equal(readSpeech({ text }), null, text);
  for (const text of ['Uh, over.', 'Ahmed', 'CQ']) assert.equal(readSpeech({ text }).text, text);
  assert.equal(readSpeech({ text: 'Good evening', ys_log_probs: [-0.01, -0.02] }).unsure, false);
  assert.equal(readSpeech({ text: 'Good evening', ys_log_probs: [-0.4, -0.3] }).unsure, true);
  assert.equal(tidy('- Добрый вечер', 'Καλησπέρα'), 'Добрый вечер');
});

test('the catalogue is pinned and covers every spoken language but Maltese', () => {
  for (const code of SPOKEN.filter((c) => c !== 'en' && c !== 'mt')) {
    for (const pair of [`${code}-en`, `en-${code}`]) {
      const parts = catalog.pairs[pair];
      assert.deepEqual(Object.keys(parts).sort(), ['model', 'shortlist', 'vocab'], pair);
      for (const f of Object.values(parts)) assert.ok(/^https:\/\/storage\.googleapis\.com\//.test(f.url) && /^[0-9a-f]{64}$/.test(f.sha256));
    }
  }
  for (const kind of ['speech', 'greek', 'voice']) assert.match(catalog[kind].sha256, /^[0-9a-f]{64}$/);
});

test('the Greek model opens with its own tokens, and words keep their numbers', () => {
  const names = ['<unk>', '<|endoftext|>', '<|startoftranscript|>', '<|pnc|>', '<|startofcontext|>', '<|unklang|>', '<|el|>', '<|verbatim|>', '<|itn|>', '▁', '▁73'];
  const lines = openingFor(names.map((name, i) => `${name} ${i}`).join('\n')).trimEnd().split('\n');
  const number = Object.fromEntries(lines.map((line) => line.split(' ')));
  // The nine places that sherpa-onnx 2.0.4 fills, in its order.
  const places = ['<|startofcontext|>', '<|startoftranscript|>', '<|emo:undefined|>', '<|el|>', '<|el|>', '<|pnc|>', '<|itn|>', '<|notimestamp|>', '<|nodiarize|>'];
  assert.deepEqual(places.map((name) => names[number[name]]), ['▁', '▁', '▁', '<|startofcontext|>', '<|startofcontext|>', '<|startoftranscript|>', '<|pnc|>', '<|verbatim|>', '<|unklang|>']);
  assert.ok(lines.indexOf('▁ 9') < lines.indexOf('<|startofcontext|> 9'), 'the library shows the first name of a number');
  assert.equal(number['▁73'], '10');
  assert.throws(() => openingFor('<unk> 0'), /has no/);
});
test('the size in the Greek model is replaced in place, once', () => {
  const name = '\x12\x1bConcatn_layer_cross_k_dim_3';
  const { at, size } = sizeFor(Buffer.from(`before${name}after`, 'latin1'));
  assert.equal(at, 6);
  assert.equal(size.length, name.length);
  assert.deepEqual([...size.subarray(0, 5)], [0x08, 0x80, 0x04, 0x1a, name.length - 5]);
  assert.throws(() => sizeFor(Buffer.from('another file')), /expected/);
  assert.throws(() => sizeFor(Buffer.from(name + name, 'latin1')), /expected/);
});
test('Greek gets silence at the end, so that fast speech is not cut', () => {
  assert.equal(withRoom(new Float32Array(16000).fill(1)).length, 96000);
  const long = withRoom(new Float32Array(160000).fill(1));
  assert.equal(long.length, 320000);
  assert.ok(long[159999] === 1 && long[160000] === 0);
});

// A tiny copy of the real downloads, served from this computer.
async function shop(run) {
  const root = mkdtempSync(path.join(tmpdir(), 'radio-'));
  const sha = (b) => createHash('sha256').update(b).digest('hex');
  mkdirSync(path.join(root, 'make/speech-x'), { recursive: true });
  writeFileSync(path.join(root, 'make/speech-x/tokens.txt'), createHash('sha512').update('x').digest('hex').repeat(500));
  execFileSync('tar', ['-cjf', path.join(root, 's.tbz'), '-C', path.join(root, 'make'), 'speech-x']);
  const files = { '/speech': readFileSync(path.join(root, 's.tbz')), '/voice': Buffer.from('a plain file') };
  const requests = [];
  const state = { damage: false, cutAt: 0 };
  const pair = (name) => Object.fromEntries(['model', 'vocab', 'shortlist'].map((part) => {
    const plain = Buffer.from(`${name} ${part}`); files[`/${name}.${part}`] = gzipSync(plain);
    return [part, { url: `/${name}.${part}`, download: files[`/${name}.${part}`].length, size: plain.length, sha256: sha(plain) }];
  }));
  const server = createServer((q, r) => {
    requests.push([q.url, q.headers.range]);
    let body = files[q.url];
    if (state.damage) body = gzipSync('something else');
    const from = Number(/bytes=(\d+)-/.exec(q.headers.range ?? '')?.[1] ?? 0);
    r.writeHead(from ? 206 : 200);
    if (q.url === '/speech' && state.cutAt && !from) { r.write(body.subarray(0, state.cutAt)); return setTimeout(() => r.destroy(), 50); }
    r.end(body.subarray(from));
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const base = `http://127.0.0.1:${server.address().port}`;
  const list = {
    speech: { url: '/speech', folder: 'speech-x', files: ['tokens.txt'], download: files['/speech'].length, sha256: sha(files['/speech']) },
    voice: { url: '/voice', download: files['/voice'].length, sha256: sha(files['/voice']) },
    pairs: { 'ru-en': pair('ru-en'), 'el-en': pair('el-en'), 'en-el': pair('en-el'), 'en-ru': pair('en-ru') },
  };
  const models = new Models(path.join(root, 'models'), { list, fetch: (url, options) => fetch(base + url, options) });
  try { await run({ models, state, requests, root }); } finally { server.close(); server.closeAllConnections(); rmSync(root, { recursive: true }); }
}

test('the first download brings every language, and nothing twice', () => shop(async ({ models, requests }) => {
  assert.deepEqual(models.missing('el').pairs.sort(), ['en-el', 'ru-en']);
  let last;
  await models.install('el', (p) => { last = p; });
  assert.equal(last.done, last.total);
  assert.equal(models.missing('el').bytes, 0);
  assert.ok(existsSync(path.join(models.speechFolder, 'tokens.txt')));
  assert.equal(readFileSync(models.voiceFile, 'utf8'), 'a plain file');
  assert.ok(models.hasVoice());
  assert.ok(models.canTranslate('ru', 'el') && !models.canTranslate('ru', 'de') && !models.canTranslate('mt', 'el'));
  const count = requests.length;
  await models.install('el');
  assert.equal(requests.length, count);
  await models.install('ru');
  assert.ok(models.canTranslate('el', 'ru'));
}));
test('a broken connection continues where it stopped', () => shop(async ({ models, state, requests }) => {
  state.cutAt = 200;
  await models.install('el');
  const speech = requests.filter(([url]) => url === '/speech');
  assert.equal(speech.length, 2);
  assert.equal(speech[1][1], 'bytes=200-');
  assert.ok(models.hasSpeech());
}));
test('the Greek model of an older version is removed after the new download', () => shop(async ({ models, root }) => {
  mkdirSync(path.join(root, 'models/greek'), { recursive: true });
  writeFileSync(path.join(root, 'models/greek.part'), 'half');
  assert.equal(models.hasGreek(), false);
  await models.install('el');
  assert.ok(!existsSync(path.join(root, 'models/greek')) && !existsSync(path.join(root, 'models/greek.part')));
}));
test('a damaged file is never used', () => shop(async ({ models, state }) => {
  state.damage = true;
  await assert.rejects(models.install('el'), /damaged/);
  assert.equal(models.hasPair('ru-en'), false);
  state.damage = false;
  await models.install('el');
  assert.ok(models.hasPair('ru-en'));
}));
