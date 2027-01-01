// Finds Morse code in a piece of sound and reads it. No model needed: it is one tone with a strict rhythm.
import { RATE } from './audio.js';

const LETTERS = {
  '.-': 'A', '-...': 'B', '-.-.': 'C', '-..': 'D', '.': 'E', '..-.': 'F', '--.': 'G', '....': 'H', '..': 'I', '.---': 'J',
  '-.-': 'K', '.-..': 'L', '--': 'M', '-.': 'N', '---': 'O', '.--.': 'P', '--.-': 'Q', '.-.': 'R', '...': 'S', '-': 'T',
  '..-': 'U', '...-': 'V', '.--': 'W', '-..-': 'X', '-.--': 'Y', '--..': 'Z',
  '-----': '0', '.----': '1', '..---': '2', '...--': '3', '....-': '4', '.....': '5', '-....': '6', '--...': '7', '---..': '8', '----.': '9',
  '.-.-.-': '.', '--..--': ',', '..--..': '?', '-..-.': '/', '-...-': '=', '.-.-.': '+', '-....-': '-', '.--.-.': '@', '...-.-': '<SK>',
};
export const MORSE = Object.fromEntries(Object.entries(LETTERS).map(([code, letter]) => [letter, code]));

const WINDOW = 320, HOP = 80; // 20 ms windows, every 5 ms
const shape = Float32Array.from({ length: WINDOW }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / WINDOW));

/** Strength of one tone over time (Goertzel's method). */
function toneLevels(samples, frequency, hop = HOP) {
  const k = 2 * Math.cos((2 * Math.PI * frequency) / RATE);
  const out = new Float32Array(Math.max(0, Math.floor((samples.length - WINDOW) / hop) + 1));
  for (let f = 0; f < out.length; f++) {
    let a = 0, b = 0;
    for (let i = 0, at = f * hop; i < WINDOW; i++, at++) { const c = samples[at] * shape[i] + k * a - b; b = a; a = c; }
    out[f] = Math.sqrt(Math.max(0, a * a + b * b - k * a * b)) / (WINDOW / 4);
  }
  return out;
}
const at = (sorted, part) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * part))];
const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;

/** Joins the sound into runs of tone and silence, and absorbs runs too short to be real. */
function runsOf(levels, limit) {
  let runs = [];
  let on = false;
  for (const level of levels) {
    on = level > limit * (on ? 0.85 : 1.15);
    if (runs.at(-1)?.on === on) runs.at(-1).n++; else runs.push({ on, n: 1 });
  }
  const merged = [];
  for (const run of runs) {
    const last = merged.at(-1);
    if (last && (run.n < 4 || last.on === run.on)) last.n += run.n; else merged.push({ ...run });
  }
  return merged;
}

/** How much the strength changes inside the marks: a key gives a flat tone, a voice swells and fades. */
function unevenness(levels, runs) {
  const changes = runs.filter((run) => run.on && run.n >= 7).map(({ start, n }) => {
    const inside = [...levels.subarray(start + 3, start + n - 3)];
    const middle = mean(inside);
    return Math.sqrt(mean(inside.map((v) => (v - middle) ** 2))) / middle;
  });
  return changes.length ? at(changes.sort((a, b) => a - b), 0.5) : 1;
}

/**
 * @param lastUnit length of a dot in the piece before, in steps: a word such as "TOM" has no dots to measure
 * @returns {{text, wpm, unit, unsure}|null} null when this is not Morse
 */
export function readMorse(samples, lastUnit = 0) {
  if (samples.length < RATE * 0.25) return null;
  let tone = 0, best = 0;
  for (let f = 350; f <= 1100; f += 25) {
    const power = mean(toneLevels(samples, f, WINDOW).map((v) => v * v));
    if (power > best) { best = power; tone = f; }
  }
  const levels = toneLevels(samples, tone);
  const sorted = [...levels].sort((a, b) => a - b);
  const high = at(sorted, 0.9), low = at(sorted, 0.1);
  if (high < 0.002 || high < low * 2.5) return null;

  const limit = low + (high - low) * 0.5;
  const runs = runsOf(levels, limit);
  let start = 0; // where each run begins in `levels`
  for (const run of runs) { run.start = start; start += run.n; }
  while (runs.length && !runs[0].on) runs.shift();
  while (runs.length && !runs.at(-1).on) runs.pop();
  const marks = runs.filter((r) => r.on).map((r) => r.n);
  if (marks.length < 3) return null;

  // During a mark nearly all of the sound is that one tone. A voice spreads over many.
  let inTone = 0, all = 0;
  levels.forEach((level, i) => {
    if (level < limit) return;
    let power = 0;
    for (let n = i * HOP, end = n + WINDOW; n < end; n++) power += samples[n] * samples[n];
    inTone += (level * level) / 2; all += power / WINDOW;
  });
  const purity = inTone / all;
  if (purity < 0.3) return null;

  // Short and long marks: split where the jump between neighbours is largest.
  const order = [...marks].sort((a, b) => a - b);
  let split = 0, jump = 1.7;
  for (let i = 1; i < order.length; i++) if (order[i] / order[i - 1] > jump) { jump = order[i] / order[i - 1]; split = i; }
  let unit;
  if (split) unit = (mean(order.slice(0, split)) + mean(order.slice(split)) / 3) / 2;
  else {
    const gap = Math.min(...runs.filter((r) => !r.on).map((r) => r.n)); // the gap inside a letter is one dot long
    const typical = mean(marks);
    unit = lastUnit && Math.abs(Math.log(typical / lastUnit / 3)) < 0.35 ? typical / 3
      : lastUnit && Math.abs(Math.log(typical / lastUnit)) < 0.35 ? typical
        : typical / gap > 2 ? typical / 3 : typical;
  }
  const wpm = 1200 / (unit * 5);
  if (wpm < 4 || wpm > 45) return null;

  // Real keying keeps its rhythm.
  const off = mean(marks.map((n) => Math.abs(Math.log(n / unit / (n > unit * 2 ? 3 : 1)))));
  if (off > 0.3) return null;

  let text = '', code = '', wrong = 0, count = 0;
  const letter = () => { if (!code) return; count++; if (!LETTERS[code]) wrong++; text += LETTERS[code] ?? '□'; code = ''; };
  for (const { on, n } of runs) {
    if (on) code += n > unit * 2 ? '-' : '.';
    else if (n > unit * 2) { letter(); if (n > unit * 5) text += ' '; }
  }
  letter();
  if (wrong / count > 0.25) return null;
  // A tone that is not clean is a weak signal, or a voice. Pieces of a voice look like E and T, and are never flat.
  const single = text.replace(/[^ET]/g, '').length / count;
  if (purity < 0.75 && (single > 0.6 || unevenness(levels, runs) > 0.1)) return null;
  // A few letters could be chance: believe them only in the middle of a Morse message, or when the tone is clean.
  const goesOn = lastUnit && Math.abs(Math.log(unit / lastUnit)) <= 0.25;
  if (count < 5 && purity < 0.5 && !goesOn) return null;
  if (count < 3 && (purity < 0.5 || !goesOn)) return null;
  return { text, wpm: Math.round(wpm), unit, tone, unsure: wrong > 0 || off > 0.18 };
}

/** Is `next` the same station still sending? Each has the tone and unit from readMorse and the times from SpeechCutter. */
export function sameMessage(last, next) {
  const pause = next.start - last.end;
  return last.source === next.source && pause > -0.5 && pause < 3.5
    && Math.abs(last.tone - next.tone) <= 50 && Math.abs(Math.log(last.unit / next.unit)) < 0.25;
}
