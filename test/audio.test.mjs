import test from 'node:test';
import assert from 'node:assert/strict';
import { Downsampler, RATE, SpeechCutter } from '../src/ui/audio.js';

let seed = 1;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
const noise = (seconds, level) => Float32Array.from({ length: seconds * RATE }, () => random() * level);
// Like speech: a voice with four syllables a second and short gaps, over background noise.
const voice = (seconds, level, background = 0.01) => noise(seconds, background).map((n, i) => {
  const s = i / RATE;
  return n + Math.max(0, Math.sin(2 * Math.PI * 4 * s)) * Math.sin(2 * Math.PI * 300 * s) * level;
});
function cut(parts, options = {}) {
  const found = [];
  const cutter = new SpeechCutter({ ...options, onSpeech: (s) => found.push(s.length / RATE) });
  parts.forEach((p) => cutter.push(p));
  cutter.flush();
  return found;
}
const sum = (list) => list.reduce((a, b) => a + b, 0);

test('48 kHz and 44.1 kHz both become 16 kHz across blocks', () => {
  for (const rate of [48000, 44100]) {
    const d = new Downsampler(rate);
    let total = 0;
    for (let i = 0; i < rate; i += 2048) total += d.push(new Float32Array(Math.min(2048, rate - i))).length;
    assert.ok(Math.abs(total - RATE) <= 1, `${rate}: ${total}`);
  }
});

test('silence and steady noise send nothing', () => {
  for (const ratio of [1.4, 1.7]) for (const level of [0, 0.001, 0.05, 0.5]) assert.deepEqual(cut([noise(20, level)], { ratio }), []);
});

test('two transmissions become two pieces', () => {
  const found = cut([noise(2, 0.01), voice(3, 0.2), noise(2, 0.01), voice(4, 0.2), noise(2, 0.01)]);
  assert.equal(found.length, 2);
  assert.ok(found[0] > 3 && found[0] < 4.5 && found[1] > 4 && found[1] < 5.5, String(found));
});

test('speech is found in strong noise with the SSB preset', () => {
  const found = cut([noise(3, 0.1), voice(4, 0.25, 0.1), noise(3, 0.1)], { ratio: 1.7, hangMs: 1000 });
  assert.equal(found.length, 1);
  assert.ok(found[0] > 3.8, String(found));
});

test('a click is ignored, and a long transmission is split without losing any of it', () => {
  assert.deepEqual(cut([noise(2, 0.01), voice(0.1, 0.5), noise(2, 0.01)]), []);
  const found = cut([noise(2, 0.01), voice(40, 0.2), noise(2, 0.01)]);
  assert.ok(found.length >= 3 && found.every((s) => s <= 15) && sum(found) >= 40, String(found));
});

test('an open squelch stops being heard as speech within seconds', () => {
  assert.ok(sum(cut([noise(3, 0.001), noise(60, 0.1)])) < 4);
});
