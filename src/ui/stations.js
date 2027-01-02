// Who is speaking? Lines are joined by the sound of the voice, or the tone of the Morse. A station gets its name from
// the call signs it says, and its earlier lines follow, because every line only points to its station.
// The voice prints stay in memory and are gone when the app closes.
import { findCalls } from './callsigns.js';

const SAME_VOICE = 0.62; // how alike two pieces of one voice are, at least
const LONG = 1.5; // seconds: a shorter piece says too little about a voice to begin a new station with
const SURE = 1.5; // votes, see `add`

class Station {
  votes = new Map();
  fixed = '';
  constructor(number) { this.number = number; }

  get best() { return [...this.votes].sort((a, b) => b[1] - a[1])[0] ?? ['', 0]; }
  get call() { return this.fixed || this.best[0]; }
  /** False while the call sign was heard only badly, or may have been somebody else's. */
  get sure() { return Boolean(this.fixed) || this.best[1] >= SURE; }
}

export class Stations {
  list = [];

  /** Call signs heard well, for recognising them again. */
  get known() { return [...new Set(this.list.filter((s) => s.sure).map((s) => s.call))]; }

  /**
   * @param line {text, from, voice?: Float32Array, seconds?, morse?: {tone}}
   * @param before call signs known from the logbook
   * @returns {Station|null} null: too little was heard to tell
   */
  add(line, before = []) {
    const calls = findCalls(line.text, line.from, line.morse ? [] : [...new Set([...this.known, ...before])]);
    const own = calls.find((one) => one.own);
    const strong = own && (own.sure || line.morse);
    let station = line.morse ? this.#byTone(line.morse.tone) : this.#byVoice(line.voice);
    // It says another name than before: two stations that sound alike.
    if (strong && station?.sure && station.call !== own.call && !alike(station.call, own.call)) station = undefined;
    station ??= strong ? this.list.find((s) => s.call === own.call && s.sure && Boolean(s.tone) === Boolean(line.morse)) : undefined;
    if (!station) {
      if (!line.morse && !strong && !(line.voice && line.seconds >= LONG)) return null;
      station = new Station(this.list.length + 1);
      this.list.push(station);
    }
    this.#learn(station, line);

    if (own) this.#vote(station, own.call, strong ? 3 : 1);
    // A lone call sign at the end is mostly the speaker's own, at the beginning it is the one who is called.
    else if (calls.at(-1)?.last && !this.list.some((s) => s !== station && s.sure && s.call === calls.at(-1).call)) this.#vote(station, calls.at(-1).call, 1);
    return station;
  }

  /** A call sign written by the user stays. An empty one begins again from nothing. */
  rename(station, call) {
    station.fixed = call;
    if (!call) station.votes.clear();
  }

  find(call) { return this.list.find((s) => s.call === call && s.sure); }

  create(call) {
    const station = new Station(this.list.length + 1);
    station.fixed = call;
    this.list.push(station);
    return station;
  }

  clear() { this.list = []; }

  #vote(station, call, votes) {
    station.votes.set(call, (station.votes.get(call) ?? 0) + votes);
    if (!station.sure) return;
    // Now it is known whose it is: no other station keeps it on a guess.
    for (const other of this.list) if (other !== station && !other.sure) other.votes.delete(station.call);
  }

  #byVoice(voice) {
    if (!voice) return undefined;
    let best, most = SAME_VOICE;
    for (const station of this.list) {
      const like = station.print ? cosine(station.print, voice) : -1;
      if (like > most) { most = like; best = station; }
    }
    return best;
  }

  #byTone(tone) { return this.list.findLast((s) => s.tone && Math.abs(s.tone - tone) < 25); }

  #learn(station, { voice, seconds = 1, morse }) {
    if (morse) { station.tone = morse.tone; return; }
    if (!voice) return;
    const weight = Math.min(seconds, 10) / Math.hypot(...voice);
    station.print ??= new Float32Array(voice.length);
    station.print.forEach((v, i) => { station.print[i] = v + voice[i] * weight; });
  }
}

function cosine(a, b) {
  let ab = 0, aa = 0, bb = 0;
  for (let i = 0; i < a.length; i++) { ab += a[i] * b[i]; aa += a[i] * a[i]; bb += b[i] * b[i]; }
  return ab / Math.sqrt(aa * bb || 1);
}

/** One letter wrong, missing or too many: the same call sign, heard badly once. */
function alike(a, b) {
  if (Math.abs(a.length - b.length) > 1) return a.startsWith(b) || b.startsWith(a);
  let i = 0, j = 0;
  while (i < a.length && a[i] === b[i]) i++;
  while (j < Math.min(a.length, b.length) - i && a.at(-1 - j) === b.at(-1 - j)) j++;
  return Math.max(a.length, b.length) - i - j <= 1;
}
