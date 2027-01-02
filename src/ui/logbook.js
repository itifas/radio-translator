// The stations that were heard, one entry for each time. Filled from the lines, so a corrected line corrects it too.
const PAUSE = 30 * 60000; // after this long it is a new entry
const MOST = 5000;

/** One line as an entry, or null while it is not known who spoke. `unsure`: the call sign was heard badly. */
export function entryOf(line) {
  if (!line.station?.call || line.unlogged) return null;
  const at = line.at.getTime();
  return { call: line.station.call, unsure: !line.station.sure, from: at, to: (line.end ?? line.at).getTime(), mhz: line.frequency || '', mode: line.morse ? 'morse' : 'voice', language: line.morse ? '' : line.from, lines: 1 };
}

/** Joins entries of one station on one frequency. `parts` are the entries that went into each. */
export function join(entries) {
  const joined = [], open = new Map();
  for (const entry of [...entries].sort((a, b) => a.from - b.from)) {
    const key = `${entry.call} ${entry.mhz} ${entry.mode}`, last = open.get(key);
    if (last && entry.from - last.to < PAUSE) {
      last.to = Math.max(last.to, entry.to);
      last.lines += entry.lines;
      last.unsure &&= Boolean(entry.unsure);
      last.language = entry.language || last.language;
      last.parts.push(entry);
    } else {
      const one = { ...entry, parts: [entry] };
      open.set(key, one);
      joined.push(one);
    }
  }
  return joined;
}

export class Logbook {
  #past; #store;
  /** @param store {read: () => string|null, write: (text) => void} */
  constructor(store) {
    this.#store = store;
    try { this.#past = JSON.parse(store.read() ?? '[]'); } catch { this.#past = []; }
    if (!Array.isArray(this.#past)) this.#past = [];
  }

  /** Call signs from earlier, the latest first. */
  get calls() { return [...new Set(this.#past.filter((e) => !e.unsure).map((e) => e.call).reverse())].slice(0, 100); }

  /** Everything, the oldest first. Keeps it for the next time as well. */
  update(lines) {
    const now = lines.flatMap((line) => { const entry = entryOf(line); return entry ? [Object.defineProperty(entry, 'line', { value: line })] : []; });
    const all = join([...this.#past, ...now]).slice(-MOST);
    this.#store.write(JSON.stringify(all.map(({ parts, ...entry }) => entry)));
    return all;
  }

  /** The lines leave the screen, their stations stay. */
  keep(lines) { this.#past = this.update(lines).map(({ parts, ...entry }) => entry); }

  remove(entry) {
    for (const part of entry.parts) {
      if (part.line) part.line.unlogged = true;
      else this.#past.splice(this.#past.indexOf(part), 1);
    }
  }

  clear(lines) {
    for (const line of lines) line.unlogged = true;
    this.#past = [];
  }
}

/** A question mark while the call sign is not certain. */
export const named = (one) => `${one.call}${one.unsure ? '?' : ''}`;

const two = (n) => String(n).padStart(2, '0');
const day = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
const time = (d) => `${two(d.getHours())}:${two(d.getMinutes())}`;

/** For Excel and logging programs. The headings stay in English, so that programs can rely on them. */
export function csv(entries) {
  const rows = entries.map((e) => {
    const from = new Date(e.from), to = new Date(e.to);
    return [named(e), day(from), time(from), time(to), from.toISOString().slice(0, 16).replace('T', ' '), e.mhz, e.mode === 'morse' ? 'CW' : 'Voice', e.language, e.lines];
  });
  const safe = (v) => { // a cell that begins like a formula must stay text
    const text = String(v ?? '').replace(/^[=+\-@\t\r]/, "'$&");
    return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return [['Call sign', 'Date', 'From', 'To', 'Start (UTC)', 'MHz', 'Mode', 'Language', 'Lines'], ...rows].map((row) => row.map(safe).join(',')).join('\r\n') + '\r\n';
}
