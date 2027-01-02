// Runs the real app like a new user: first download, a recording, then live listening.
// Usage: node test/app.e2e.mjs [path to the installed app]   Needs internet and about 2 GB of disk.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { _electron } from 'playwright-core';

/** A WAV file with Morse at 18 words per minute. Only the letters that the test needs. */
function morse(text) {
  const codes = { A: '.-', C: '-.-.', D: '-..', E: '.', K: '-.-', L: '.-..', N: '-.', Q: '--.-', 0: '-----' };
  const rate = 16000, unit = Math.round(rate * 1.2 / 18), sound = Array(rate).fill(0);
  const add = (units, on) => { for (let i = 0; i < units * unit; i++) sound.push(on ? Math.sin(i * 2 * Math.PI * 650 / rate) * 9000 * Math.min(1, i / 80, (units * unit - i) / 80) : 0); };
  for (const word of text.split(' ')) {
    for (const letter of word) { for (const mark of codes[letter]) { add(mark === '.' ? 1 : 3, true); add(1); } add(2); }
    add(4);
  }
  add(40);
  const head = Buffer.alloc(44), body = Buffer.from(Int16Array.from(sound).buffer);
  head.write('RIFF'); head.writeUInt32LE(36 + body.length, 4); head.write('WAVEfmt ', 8); head.writeUInt32LE(16, 16);
  head.writeUInt16LE(1, 20); head.writeUInt16LE(1, 22); head.writeUInt32LE(rate, 24); head.writeUInt32LE(rate * 2, 28);
  head.writeUInt16LE(2, 32); head.writeUInt16LE(16, 34); head.write('data', 36); head.writeUInt32LE(body.length, 40);
  return Buffer.concat([head, body]);
}

const data = process.env.RADIO_TRANSLATOR_DATA ?? path.join(tmpdir(), `radio-e2e-${Date.now()}`);
const sounds = process.env.TEST_SOUNDS; // a folder with de.wav, en.wav and el.wav (see greek-voice.cjs)
const shots = process.env.TEST_SHOTS ?? path.join(tmpdir(), 'radio-shots');
mkdirSync(shots, { recursive: true });
const installed = process.argv[2];
const app = await _electron.launch({
  executablePath: installed ?? createRequire(import.meta.url)('electron'),
  args: [
    ...(installed ? [] : [path.resolve(import.meta.dirname, '..')]), ...(process.platform === 'linux' ? ['--no-sandbox'] : []),
    '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', `--use-file-for-fake-audio-capture=${path.join(sounds, 'en.wav')}%noloop`,
  ],
  env: { ...process.env, RADIO_TRANSLATOR_DATA: data },
});
try {
  const page = await app.firstWindow();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.waitForSelector('#setup:not([hidden])');
  await page.selectOption('#to', 'el');
  await page.selectOption('#radio', 'Baofeng UV-9R');
  await page.screenshot({ path: path.join(shots, '1-setup.png') });
  let clock = Date.now();
  await page.click('#go');
  await page.waitForSelector('#app:not([hidden])', { timeout: 15 * 60_000 });
  console.log(`setup took ${Math.round((Date.now() - clock) / 1000)} s`);

  clock = Date.now();
  await page.setInputFiles('#file', path.join(sounds, 'de.wav'));
  await page.waitForSelector('.line .read', { timeout: 120_000 });
  console.log(`first line after ${Date.now() - clock} ms: ${await page.textContent('.line .heard')} => ${await page.textContent('.line .read')}`);
  assert.match(await page.textContent('.line .heard'), /Ende/);
  assert.match(await page.textContent('.line .read'), /τέλος/);

  await page.click('#listen');
  await page.waitForFunction(() => document.querySelectorAll('.line').length > 1, null, { timeout: 60_000 });
  const live = await page.textContent('.line:last-child');
  console.log(`live: ${live}`);
  assert.match(live, /country/);
  await page.check('[name=view][value=advanced]');
  await page.screenshot({ path: path.join(shots, '2-advanced.png') });

  // A Greek voice, without telling the app that it is Greek: the second model must take over by itself.
  const before = await page.locator('.line').count();
  clock = Date.now();
  await page.setInputFiles('#file', path.join(sounds, 'el.wav'));
  await page.waitForFunction((n) => document.querySelectorAll('.line').length > n, before, { timeout: 120_000 });
  const greek = await page.textContent('.line:last-child .read');
  console.log(`greek voice after ${Date.now() - clock} ms: ${greek}`);
  // The voice sounds a little different every time, so accents and single words may be wrong.
  const plain = greek.normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();
  const words = ['ονομα', 'ειναι', 'μιλαω', 'σημα', 'πολυ', 'δυνατο'].filter((word) => plain.includes(word));
  assert.ok(words.length >= 5, `understood only: ${words}`);
  assert.equal(await page.isHidden('#problem'), true);

  // Three voices, three stations. Morse says a call sign, and a correction names every line of one voice.
  const names = () => page.$$eval('.who', (all) => all.map((one) => one.textContent));
  const stations = await names();
  console.log(`stations: ${stations}`);
  assert.equal(stations[0], 'Σταθμός 1');
  assert.ok(new Set(stations).size >= 3, 'the voices were not told apart');
  await page.setInputFiles('#file', { name: 'morse.wav', mimeType: 'audio/wav', buffer: morse('CQ CQ DE N0CALL N0CALL K') });
  await page.waitForFunction(() => [...document.querySelectorAll('.who')].at(-1).textContent === 'N0CALL', null, { timeout: 60_000 });
  await page.click('.line:first-child .who');
  await page.fill('.correct [name=call]', 'n0name');
  await page.keyboard.press('Enter');
  assert.equal((await names())[0], 'N0NAME');
  await page.click('#show-log');
  const log = await page.$$eval('#entries th', (all) => all.map((one) => one.textContent));
  assert.deepEqual(log.sort(), ['N0CALL', 'N0NAME']);
  await page.screenshot({ path: path.join(shots, '4-logbook.png') });
  await page.click('#show-log');

  // Offline by itself, online only for the button.
  const reach = () => app.evaluate(({ net }) => net.fetch('https://github.com/').then(() => 'online', () => 'offline'));
  assert.equal(await reach(), 'offline');
  await page.click('#settings');
  await page.screenshot({ path: path.join(shots, '3-settings.png') });
  await page.click('#update');
  await page.waitForFunction(() => !document.querySelector('#update').disabled, null, { timeout: 60_000 });
  console.log(`update: ${await page.textContent('#update-text')}`);
  assert.equal(await reach(), 'offline');
  // The buttons follow the language, and Cancel brings the old one back.
  await page.selectOption('#to', 'de');
  assert.equal(await page.textContent('#setup h1'), 'Einstellungen');
  await page.selectOption('#to', 'el');
  await page.click('#back');
  await page.waitForSelector('#app:not([hidden])');
  assert.deepEqual(errors, []);
  console.log('ok');
} finally { await app.close(); }
