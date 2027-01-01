import test from 'node:test';
import assert from 'node:assert/strict';
import { MORSE, readMorse, sameMessage } from '../src/ui/morse.js';
import { RATE, SpeechCutter } from '../src/ui/audio.js';

let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
/** `sway` changes every length a little, as a hand on a key does. */
function key(text, { wpm = 18, tone = 650, level = 0.3, noise = 0.005, sway = 0, pad = 1 } = {}) {
  const dot = 1.2 / wpm, out = [];
  const add = (units, on) => {
    const n = Math.round(dot * units * (1 + random() * sway) * RATE);
    for (let i = 0; i < n; i++) {
      const edge = Math.min(1, i / 80, (n - i) / 80);
      out.push((on ? Math.sin((2 * Math.PI * tone * out.length) / RATE) * level * edge : 0) + random() * noise);
    }
  };
  add(pad / dot, false);
  for (const word of text.split(' ')) {
    for (const c of word) { for (const s of MORSE[c]) { add(s === '-' ? 3 : 1, true); add(1, false); } add(2, false); }
    add(4, false);
  }
  add(pad / dot, false);
  return Float32Array.from(out);
}

test('reads Morse at slow and fast speeds and other tones', () => {
  for (const wpm of [8, 12, 18, 25, 35]) for (const tone of [450, 600, 815, 1000]) {
    const r = readMorse(key('CQ CQ DE N0CALL K', { wpm, tone }));
    assert.equal(r?.text, 'CQ CQ DE N0CALL K', `${wpm} wpm, ${tone} Hz`);
    assert.ok(Math.abs(r.wpm - wpm) <= wpm * 0.12, `${r.wpm} for ${wpm}`);
  }
});
test('reads hand keying and noise', () => {
  assert.equal(readMorse(key('UR RST 599 599 NAME GEORGE', { sway: 0.15 }))?.text, 'UR RST 599 599 NAME GEORGE');
  assert.equal(readMorse(key('QTH NICOSIA = TNX 73', { noise: 0.3 }))?.text, 'QTH NICOSIA = TNX 73');
});
test('a word with only long marks uses the speed heard before', () => {
  const { unit } = readMorse(key('CQ DE N0CALL'));
  assert.equal(readMorse(key('TOM', { }), unit)?.text, 'TOM');
  assert.equal(readMorse(key('SHE'), unit)?.text, 'SHE');
});
test('noise, a steady tone and something like a voice are not Morse', () => {
  const make = (f) => Float32Array.from({ length: 5 * RATE }, (_, i) => f(i / RATE));
  assert.equal(readMorse(make(() => random() * 0.3)), null);
  assert.equal(readMorse(make((s) => Math.sin(2 * Math.PI * 700 * s) * 0.3)), null);
  assert.equal(readMorse(make((s) => Math.max(0, Math.sin(2 * Math.PI * 4 * s)) * [1, 2, 3, 4, 5, 6].reduce((n, h) => n + Math.sin(2 * Math.PI * 140 * h * s) * 0.1, 0))), null);
});
test('syllables with the rhythm of Morse are still a voice', () => {
  const out = [];
  for (const [seconds, pitch] of [[0.07, 140], [0.2, 150], [0.07, 145], [0.07, 135], [0.2, 140], [0.2, 150]]) {
    const n = seconds * RATE;
    for (let i = 0; i < n; i++) out.push(Math.sin((Math.PI * i) / n) * [0.1, 0.1, 0.1, 0.3, 0.1].reduce((sum, level, h) => sum + Math.sin((2 * Math.PI * pitch * (h + 1) * i) / RATE) * level, 0));
    for (let i = 0; i < 0.07 * RATE; i++) out.push(random() * 0.002);
  }
  assert.equal(readMorse(Float32Array.from(out)), null);
});
test('one message stays together, another station or a later call does not', () => {
  const pieces = [];
  const listen = (...sounds) => {
    pieces.length = 0;
    const cutter = new SpeechCutter({ ratio: 1.7, onSpeech: (p, span) => pieces.push({ ...readMorse(p), ...span }) });
    sounds.forEach((s) => cutter.push(s)); cutter.flush();
    return pieces.slice(1).map((p, i) => sameMessage(pieces[i], p));
  };
  assert.deepEqual(listen(key('CQ CQ CQ DE N0CALL N0CALL PSE K', { wpm: 15 })), [true, true]);
  assert.deepEqual(listen(key('CQ DE N0CALL K'), key('CQ DE N0CALL K', { pad: 4 })), [false]);
  assert.deepEqual(listen(key('CQ DE N0CALL K'), key('N0CALL DE N0CALL', { tone: 800 })), [false]);
});
test('a live stream gives the whole message', () => {
  let text = '', unit = 0;
  const cutter = new SpeechCutter({ ratio: 1.7, onSpeech: (p) => { const r = readMorse(p, unit); if (r) { unit = r.unit; text += `${r.text} `; } } });
  cutter.push(key('CQ CQ CQ DE N0CALL N0CALL PSE K', { wpm: 15, noise: 0.03, pad: 3 }));
  cutter.flush();
  assert.equal(text.trim().replace(/\s+/g, ' '), 'CQ CQ CQ DE N0CALL N0CALL PSE K');
});
