// Finds call signs in what was heard, also when they are spelled: "November zero Charlie Alpha Lima Lima".
// Speech recognition joins, splits and bends these words, so they are compared by sound and not by letters.

const SPELLING = {
  A: 'alpha alfa', B: 'bravo', C: 'charlie tsarli', D: 'delta', E: 'echo eko', F: 'foxtrot', G: 'golf', H: 'hotel otel', I: 'india',
  J: 'juliett giuliet dzuliet', K: 'kilo', L: 'lima lim lin', M: 'mike maik', N: 'november', O: 'oscar', P: 'papa', Q: 'quebec kebek', R: 'romeo',
  S: 'sierra', T: 'tango', U: 'uniform iuniform', V: 'victor', W: 'whiskey uiski', X: 'xray eksrei', Y: 'yankee', Z: 'zulu',
};
// 0 to 9. Words of one or two sounds are left out where they mean something else far more often.
const DIGITS = {
  en: 'zero one two three four five six seven eight nine', el: 'μηδέν ένα δύο τρία τέσσερα πέντε έξι επτά οκτώ εννέα',
  de: 'null eins zwei drei vier fünf sechs sieben acht neun', fr: 'zéro un deux trois quatre cinq six sept huit neuf',
  es: 'cero uno dos tres cuatro cinco seis siete ocho nueve', it: 'zero uno due tre quattro cinque sei sette otto nove',
  pt: 'zero um dois três quatro cinco seis sete oito nove', ru: 'ноль один два три четыре пять шесть семь восемь девять',
  uk: 'нуль один два три чотири п\u02bcять шість сім вісім дев\u02bcять', bg: 'нула едно две три четири пет шест седем осем девет',
  pl: 'zero jeden dwa trzy cztery pięć sześć siedem osiem dziewięć', cs: 'nula jedna dva tři čtyři pět šest sedm osm devět',
  sk: 'nula jeden dva tri štyri päť šesť sedem osem deväť', sl: 'nič ena dva tri štiri pet šest sedem osem devet',
  hr: 'nula jedan dva tri četiri pet šest sedam osam devet', nl: 'nul een twee drie vier vijf zes zeven acht negen',
  da: 'nul en to tre fire fem seks syv otte ni', sv: 'noll ett två tre fyra fem sex sju åtta nio',
  fi: 'nolla yksi kaksi kolme neljä viisi kuusi seitsemän kahdeksan yhdeksän', et: 'null üks kaks kolm neli viis kuus seitse kaheksa üheksa',
  hu: 'nulla egy kettő három négy öt hat hét nyolc kilenc', ro: 'zero unu doi trei patru cinci șase șapte opt nouă',
  lt: 'nulis vienas du trys keturi penki šeši septyni aštuoni devyni', lv: 'nulle viens divi trīs četri pieci seši septiņi astoņi deviņi',
};
// "This is", "here": the call sign that follows belongs to the one who speaks.
const HERE = /(?<!\p{L})(?:this is|this's|my call ?sign is|my call is|i am|hier ist|hier|hier spricht|εδώ|εδω|είμαι (?:ο|η)|είμαι|ici|aqu[ií] es|aqu[ií]|qui|я|это|здесь|це|тут е|тут|тук е|тук|аз съм|tutaj|tady|zde|tukaj|ovdje|her er|här är|här|täällä|siin|itt|aici|čia|šeit)(?!\p{L})/giu;

const GREEK = { μπ: 'b', ντ: 'd', γκ: 'g', γγ: 'g', τσ: 'ts', τζ: 'dz', ου: 'u', αι: 'e', ει: 'i', οι: 'i', α: 'a', β: 'v', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'i', θ: 't', ι: 'i', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'ks', ο: 'o', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'i', φ: 'f', χ: 'h', ψ: 'ps', ω: 'o' };
const CYRILLIC = { а: 'a', б: 'b', в: 'v', г: 'g', ґ: 'g', д: 'd', е: 'e', ё: 'o', є: 'e', ж: 'z', з: 'z', и: 'i', і: 'i', ї: 'i', й: 'i', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ts', ш: 's', щ: 's', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'u', я: 'a' };
const LATIN = [[/sch|sh/g, 's'], [/ph/g, 'f'], [/ch/g, 'ts'], [/ck/g, 'k'], [/th/g, 't'], [/qu?/g, 'k'], [/x/g, 'ks'], [/c(?=[ei])/g, 's'], [/c/g, 'k'], [/wh?/g, 'v'], [/y/g, 'i'], [/j/g, 'dz'], [/ß/g, 's'], [/ł/g, 'l'], [/[øœ]/g, 'o'], [/[æ]/g, 'e'], [/ı/g, 'i']];

/** How a word sounds, in a few Latin letters, for any of the alphabets. */
export function sound(word) {
  let s = word.toLowerCase().replace(/й/g, 'и').normalize('NFD').replace(/\p{Mn}/gu, '');
  s = s.replace(/μπ|ντ|γκ|γγ|τσ|τζ|ου|αι|ει|οι|\p{Script=Greek}/gu, (c) => GREEK[c] ?? '').replace(/\p{Script=Cyrillic}/gu, (c) => CYRILLIC[c] ?? '');
  for (const [from, to] of LATIN) s = s.replace(from, to);
  return s.replace(/[^a-z]/g, '').replace(/(.)\1+/g, '$1');
}

const GROUP = Object.fromEntries(['aeiou', 'bpvf', 'dt', 'gkh', 'mn', 'lr', 'sz'].flatMap((g, i) => [...g].map((c) => [c, i])));
const swap = (a, b) => (a === b ? 0 : GROUP[a] !== GROUP[b] ? 1 : GROUP[a] === 0 ? 0.35 : 0.4);
const drop = (c) => (c === 'h' ? 0.3 : GROUP[c] === 0 ? 0.5 : 0.8);

/** Compares `word` with the sounds from `at` on. Gives the cost of every possible end: [end, cost from 0 to 1]. */
function fits(text, at, word) {
  const most = Math.min(text.length - at, word.length + 2);
  let row = [0];
  for (let j = 1; j <= most; j++) row[j] = row[j - 1] + drop(text[at + j - 1]);
  for (let i = 1; i <= word.length; i++) {
    const next = [row[0] + drop(word[i - 1])];
    for (let j = 1; j <= most; j++) {
      next[j] = Math.min(row[j - 1] + swap(word[i - 1], text[at + j - 1]), row[j] + drop(word[i - 1]), next[j - 1] + drop(text[at + j - 1]));
    }
    row = next;
  }
  return row.map((cost, j) => [at + j, cost / word.length]).slice(Math.max(1, word.length - 2));
}

const LETTERS = Object.entries(SPELLING).flatMap(([letter, words]) => [...new Set(words.split(' ').map(sound))].map((word) => [letter, word]));
const NUMBERS = Object.fromEntries(Object.entries(DIGITS).map(([code, words]) => [code, words.split(' ').map((word, i) => [String(i), sound(word)])]));

// One or two letters, or a letter and a digit, then a digit and one to four letters. 0, 1 and Q never begin one.
const CALL = /^(?:[BFGIKMNRW]|[A-PR-Z][A-Z]|[2-9][A-Z]|[ACDEHJLPSTVYZ][2-9])\d[A-Z]{1,4}$/;
const START = /^(?:[A-PR-Z2-9]|[A-PR-Z][A-Z]|[2-9][A-Z]|[ACDEHJLPSTVYZ][2-9]|(?:[BFGIKMNRW]|[A-PR-Z][A-Z]|[2-9][A-Z]|[ACDEHJLPSTVYZ][2-9])\d[A-Z]{0,4})$/;
const ALSO = { en: [['2', 'to'], ['4', 'for'], ['S', 'kr']], fr: [['2', 'de']] }; // whole words that stand for a number, or "CR" for Sierra

// Looks like a call sign, but is an antenna, a mode or a radio.
const THINGS = /^(?:G5RV|ZS6BKW|W3DZZ|G3TXQ|FT\d+\w*|IC\d+\w*|TS\d+\w*|MP3|K[23]S?|KX[23]|DX\d+|RTTY|PSK\d+|APRS|SSB|CW|FM|AM|HF|VHF|UHF|QSO|QTH|QSL|QRZ|QRM|QRN|QSB|QRP|SWR|DMR|USB|LSB|RST|RIG|ANT|PWR|WX|TNX|TU|UR|HW|GM|GA|GE|OM|ES|BK|SK|KN|MHZ|KHZ)$/;

/** Written letters and digits stay as they are ("#" in `sounds`), other words become sounds. */
function read(text) {
  let sounds = '';
  const starts = new Set([0]), exact = new Map(), words = []; // where words begin, the written letters and digits, the places in the text
  const write = (c, cost) => { exact.set(sounds.length, [c, cost]); starts.add(sounds.length); sounds += '#'; };
  for (const { 0: token, index } of text.replace(/x[ -]ray/gi, 'xray ').matchAll(/[\p{L}\p{M}\p{N}\u02bc]+/gu)) {
    const word = { at: sounds.length, from: index, to: index + token.length };
    // "N0CALL", "4X" and "59" are written out. So is a lone capital, but "I" and "A" are mostly words.
    if (THINGS.test(token)) {
      sounds += '|'; starts.add(sounds.length);
    } else if (CALL.test(token)) { // a whole call sign: nothing around it belongs to it
      sounds += '|'; starts.add(sounds.length);
      for (const c of token) write(c, 0);
      sounds += '|'; starts.add(sounds.length);
    } else if (/^(?=.*\d)[A-Z\d]+$/.test(token) || /^[A-Z]$/.test(token) || (/^(?!CR$)[A-Z]{2,4}$/.test(token) && token !== text)) {
      for (const c of token) write(c, /^[AI]$/.test(token) ? 0.2 : 0);
    } else {
      for (const part of token.match(/\d|[^\d]+/gu) ?? []) {
        starts.add(sounds.length);
        if (/\d/.test(part)) write(part, 0);
        else if (token.length > 1 && part.length === 1 && /^[a-z]$/.test(sound(part))) write(sound(part).toUpperCase(), 0.05);
        else sounds += sound(part);
      }
    }
    starts.add(sounds.length);
    words.push({ ...word, end: sounds.length });
  }
  return { sounds, starts, exact, words };
}

const WORST = 0.4; // a word that fits worse than this was another word
const LEAST = 3.2; // what a call sign must be worth: each letter counts 1, less when it was not clear

function findIn(text, language, least) {
  const { sounds, starts, exact, words } = read(text);
  const numbers = [...(NUMBERS[language] ?? []), ...NUMBERS.en];
  const steps = [];
  /** From one place on: [letter or digit, next place, cost] of all that fits there. */
  const from = (at) => steps[at] ??= (() => {
    if (exact.has(at)) { const [c, cost] = exact.get(at); return [[c, at + 1, cost]]; }
    const inside = starts.has(at) ? 0 : 0.06; // words are often joined, but it is a little less likely
    const best = new Map();
    const keep = (c, word, limit) => {
      for (const [end, cost] of fits(sounds, at, word)) {
        if (cost > limit || /[#|]/.test(sounds.slice(at, end))) continue;
        const all = cost + inside + (starts.has(end) ? 0 : 0.06);
        if (!(best.get(`${c}${end}`)?.[2] <= all)) best.set(`${c}${end}`, [c, end, all]);
      }
    };
    for (const [c, word] of LETTERS) keep(c, word, word.length < 4 ? 0.18 : WORST);
    for (const [c, word] of numbers) keep(c, word, word.length < 4 ? 0.12 : 0.25);
    for (const [c, word] of ALSO[language] ?? []) {
      if (starts.has(at) && starts.has(at + word.length) && sounds.startsWith(word, at)) best.set(`${c}also`, [c, at + word.length, 0.1]);
    }
    return [...best.values()];
  })();

  const found = [];
  for (let begin = 0; begin < sounds.length; begin++) {
    let paths = [{ call: '', at: begin, worth: starts.has(begin) ? 0 : -0.3, last: 1 }];
    while (paths.length) {
      const next = new Map();
      for (const path of paths) {
        // A stray sound between two words ("Delta Lim, a seven") is passed over.
        for (let skip = 0; skip <= (path.call ? 2 : 0) && path.at + skip < sounds.length; skip++) {
          if (sounds[path.at + skip] === '|') break;
          if (skip && (exact.has(path.at + skip - 1) || !starts.has(path.at + skip))) continue;
          for (const [c, at, cost] of from(path.at + skip)) {
            // Few call signs begin with a digit, and "to", "for" or "six" sound like one.
            const last = 1 - cost * 4.5 - skip * 0.3 - (!path.call && /\d/.test(c) && !exact.has(path.at) ? 0.3 : 0);
            const call = path.call + c, worth = path.worth + last;
            if (START.test(call) && !(next.get(`${call}${at}`)?.worth >= worth)) next.set(`${call}${at}`, { call, at, worth, last });
          }
        }
      }
      paths = [...next.values()].sort((a, b) => b.worth - a.worth).slice(0, 24);
      for (const p of paths) {
        // The last letter must be a whole word: "calling" is no Kilo.
        if (p.worth >= least && CALL.test(p.call) && p.last > (starts.has(p.at) ? 0.25 : 0.7)) found.push({ ...p, begin });
      }
    }
  }
  const chosen = []; // the best ones that do not share a word
  for (const one of found.sort((a, b) => b.worth - a.worth)) {
    if (chosen.every((c) => one.at <= c.begin || one.begin >= c.at)) chosen.push(one);
  }
  return chosen.sort((a, b) => a.begin - b.begin).map(({ call, worth, begin, at }) => ({
    call, begin, from: words.find((w) => w.end > begin).from, to: words.findLast((w) => w.at < at).to,
    atEnd: sounds.length - at < 5, sure: worth >= LEAST && worth / call.length > 0.75 && !/\d[A-Z]$/.test(call),
  }));
}

/** How a call sign sounds when it is spelled. */
function spelled(call, language) {
  const words = (NUMBERS[language] ?? NUMBERS.en).map(([, word]) => word);
  return [...call].map((c) => (/\d/.test(c) ? words[c] : LETTERS.find(([letter]) => letter === c)?.[1] ?? '')).join('');
}

/** How badly `word` fits at its best place in `text`, from 0 to 1. */
function nearest(text, word) {
  let row = Array(text.length + 1).fill(0);
  for (let i = 1; i <= word.length; i++) {
    const next = [row[0] + drop(word[i - 1])];
    for (let j = 1; j <= text.length; j++) next[j] = Math.min(row[j - 1] + swap(word[i - 1], text[j - 1]), row[j] + drop(word[i - 1]), next[j - 1] + drop(text[j - 1]));
    row = next;
  }
  return Math.min(...row) / word.length;
}

/**
 * @param language of the text, for its numbers
 * @param known call signs heard before: one of them is recognised even when it was not heard well
 * @returns {{call, sure, own, last, from, to}[]} in the order heard, with their places in the text. `own`: it belongs to the one who speaks. `last`: nothing was said after it.
 */
export function findCalls(text, language = 'en', known = []) {
  const parts = [{ part: '', at: 0 }]; // what was said after each "this is"
  const marks = [...text.matchAll(HERE), ...text.matchAll(/\bDE (?=[A-Z\d])/g)].sort((a, b) => a.index - b.index);
  for (const mark of marks) {
    parts.at(-1).part = text.slice(parts.at(-1).at, mark.index);
    parts.push({ at: mark.index + mark[0].length });
  }
  parts.at(-1).part = text.slice(parts.at(-1).at);
  const cq = /(?<!\p{L})c ?q(?!\p{L})|cqcq/iu.test(text);
  const calls = parts.flatMap(({ part, at }, i) => {
    let found = findIn(part, language, LEAST);
    // After "this is" a call sign is expected, so less is enough.
    if (!found.length && (i || cq)) found = findIn(part, language, LEAST - 0.7).filter((one) => one.begin < 12 || cq).slice(0, 1);
    if (known.length && found.length < 2 && !found[0]?.sure) {
      const { sounds, exact } = read(part);
      const heard = sounds.replace(/#|\|/g, (_, at) => (exact.has(at) ? spelled(exact.get(at)[0], language) : ''));
      const [best, next] = known.map((call) => [nearest(heard, spelled(call, language)), call]).sort((a, b) => a[0] - b[0]);
      if (best[0] < 0.2 && !(next?.[0] - best[0] < 0.04)) found = [{ call: best[1], sure: true, atEnd: false }]; // its exact place is not known
    }
    return found.map(({ call, sure, atEnd, from, to }, j) => ({
      call, sure, from: at + from, to: at + to, own: i > 0 && j === 0, last: atEnd && i === parts.length - 1,
    }));
  });
  const last = calls.at(-1);
  if (last && !calls.some((one) => one.own)) {
    // "CQ, N0CALL" and "N0TEST, N0CALL": the one who calls comes last.
    if (cq || calls.some((one) => one.call !== last.call)) last.own = true;
  }
  return calls;
}

/**
 * A translator makes the month out of "November zero". So it gets a number in place of a call sign, because numbers come
 * through unchanged, and `back` puts the call signs into its answer. `back` gives null when a number was lost.
 */
export function hideCalls(text, language) {
  const calls = findCalls(text, language).filter((one) => one.sure).map((one, i) => ({ ...one, number: String(4817 + i * 9) }));
  let hidden = text;
  for (const { number, from, to } of calls.toReversed()) hidden = `${hidden.slice(0, from)}${number}${hidden.slice(to)}`;
  const back = (answer) => calls.reduce((t, { call, number }) => (t?.split(number).length === 2 ? t.replace(number, call) : null), answer);
  return { hidden, back: calls.length && !calls.some(({ number }) => text.includes(number)) ? back : null };
}
