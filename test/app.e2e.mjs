// Runs the real app like a new user: first download, a recording, then live listening.
// Usage: node test/app.e2e.mjs [path to the installed app]   Needs internet and about 2 GB of disk.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { _electron } from 'playwright-core';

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
