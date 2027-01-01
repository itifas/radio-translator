// Audio helpers without browser APIs, so Node can test them.

export const RATE = 16000;
const FRAME = 320; // 20 ms

/** Averages samples down to 16 kHz. Keeps its place between blocks. */
export class Downsampler {
  constructor(inputRate) {
    this.step = inputRate / RATE;
    this.sum = 0; this.count = 0; this.position = 0;
  }
  push(input) {
    const out = [];
    for (const sample of input) {
      this.sum += sample; this.count++; this.position++;
      if (this.position >= this.step) {
        out.push(this.sum / this.count);
        this.position -= this.step; this.sum = 0; this.count = 0;
      }
    }
    return Float32Array.from(out);
  }
}

/**
 * Cuts a stream into spoken pieces. Background noise is the quietest moment of the
 * last two seconds: speech always has small gaps, steady noise has none.
 * It opens when the sound is clearly above that, like an automatic squelch.
 */
export class SpeechCutter {
  constructor({ ratio = 1.7, hangMs = 800, maxMs = 15000, minMs = 300, onSpeech }) {
    Object.assign(this, { ratio, onSpeech });
    this.hang = hangMs / 20; this.max = maxMs / 20; this.min = minMs / 20;
    this.rest = new Float32Array(0);
    this.recent = []; this.levels = []; this.level = 0; this.count = 0;
    this.before = []; // the last 300 ms before the opening, so first syllables survive
    this.reset();
  }
  get threshold() { return Math.max(0.003, Math.min(...this.levels, 1) * this.ratio); }
  reset() { this.frames = []; this.loud = 0; this.quiet = 0; this.run = 0; this.open = false; }

  push(samples) {
    const all = new Float32Array(this.rest.length + samples.length);
    all.set(this.rest); all.set(samples, this.rest.length);
    let i = 0;
    for (; i + FRAME <= all.length; i += FRAME) this.#frame(all.slice(i, i + FRAME));
    this.rest = all.slice(i);
  }

  #frame(samples) {
    let energy = 0;
    for (const s of samples) energy += s * s;
    this.recent.push(energy / FRAME);
    if (this.recent.length > 5) this.recent.shift();
    const level = this.level = Math.sqrt(this.recent.reduce((a, b) => a + b) / this.recent.length);
    this.levels.push(level);
    if (this.levels.length > 100) this.levels.shift();
    const loud = level > this.threshold;
    const frame = { samples, level, loud, at: this.count++ / 50 };

    if (!this.open) {
      this.before.push(frame);
      if (this.before.length > 15) this.before.shift();
      this.run = loud ? this.run + 1 : 0;
      if (this.run >= 3) {
        this.open = true; this.frames = this.before; this.before = [];
        this.loud = this.run; this.quiet = 0;
      }
      return;
    }
    this.frames.push(frame);
    if (loud) { this.loud++; this.quiet = 0; } else this.quiet++;
    if (this.quiet >= this.hang) this.flush();
    else if (this.frames.length >= this.max) this.#split();
  }

  /** Too long for one piece: cut in the longest pause of the last eight seconds, not inside a word. */
  #split() {
    const from = this.frames.length - 400;
    let at = this.frames.length - 1, longest = 0, pause = 0;
    for (let i = from; i < this.frames.length; i++) {
      pause = this.frames[i].loud ? 0 : pause + 1;
      if (pause > longest) { longest = pause; at = i - Math.floor(pause / 2); }
    }
    const after = this.frames.slice(at);
    this.#send(this.frames.slice(0, at));
    this.frames = after;
    this.loud = after.filter((f) => f.loud).length;
  }

  flush() {
    const { frames, open } = this;
    this.reset();
    if (open) this.#send(frames);
  }

  #send(frames) {
    const loud = frames.filter((f) => f.loud);
    if (loud.length < this.min) return;
    const out = new Float32Array(frames.length * FRAME);
    frames.forEach((f, i) => out.set(f.samples, i * FRAME));
    this.onSpeech(out, { source: this, start: loud[0].at, end: loud.at(-1).at }); // seconds since this cutter began
  }
}
