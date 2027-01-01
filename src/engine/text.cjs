'use strict';
const { detectAll } = require('tinyld');

// Languages the speech model knows. Names are for the interface and the log.
const SPOKEN = 'bg cs da de el en es et fi fr hr hu it lt lv mt nl pl pt ro ru sk sl sv uk'.split(' ');
const LATIN = SPOKEN.filter((code) => !['bg', 'el', 'ru', 'uk'].includes(code));

/**
 * The speech model does not say which language it heard, so read it from the text.
 * `last` is the previous language: short lines such as "CQ CQ" fit many languages.
 */
function findLanguage(text, last = 'en') {
  const count = (pattern) => (text.match(pattern) ?? []).length;
  const greek = count(/\p{Script=Greek}/gu), cyrillic = count(/\p{Script=Cyrillic}/gu), latin = count(/\p{Script=Latin}/gu);
  if (greek + cyrillic + latin === 0) return last;
  if (greek >= cyrillic && greek >= latin) return 'el';
  if (cyrillic >= latin) {
    if (/[іїєґ]/i.test(text)) return 'uk';
    if (/[ыэё]/i.test(text)) return 'ru';
    return detectAll(text, { only: ['ru', 'bg', 'uk'] })[0]?.lang || (['ru', 'bg', 'uk'].includes(last) ? last : 'ru');
  }
  const fallback = LATIN.includes(last) ? last : 'en';
  const [best, second] = detectAll(text, { only: LATIN });
  if (!best) return fallback;
  // Call signs and codes alone are not enough to leave the current language.
  const words = text.split(/\s+/).filter((w) => /^\p{Ll}{2,}[.,?!]*$/u.test(w)).length;
  if (words < 3) return fallback;
  if (second && best.accuracy - second.accuracy < 0.05 && [best.lang, second.lang].includes(fallback)) return fallback;
  return best.lang;
}

/** The same few words over and over is a model loop, not speech. */
function isLoop(text) {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  return words.length >= 12 && new Set(words).size / words.length < 0.2;
}

/** "Uh" alone is a breath or a click in the noise. */
const isFiller = (text) => /^((uh+|uh?m+|erm|hm+|mm+|ah+|eh+)[\s.,!?…-]*)+$/i.test(text);

/** Turns a raw speech result into { text, unsure }, or null when it holds no words. */
function readSpeech(result) {
  const text = String(result?.text ?? '').replace(/\s+/g, ' ').trim();
  if ((text.match(/[\p{L}\p{N}]/gu) ?? []).length < 2 || isLoop(text) || isFiller(text)) return null;
  const scores = [...(result.ys_log_probs ?? [])].filter(Number.isFinite);
  const average = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
  return { text, score: average, unsure: average < UNSURE };
}
const UNSURE = -0.13; // clean test speech scored above -0.05, heavy noise below -0.15

/** The translator sometimes adds a dialogue dash that was not there. */
const tidy = (translation, original) => (/^[-–—]/.test(original) ? translation : translation.replace(/^[-–—]\s*/, ''));

module.exports = { SPOKEN, findLanguage, isLoop, readSpeech, tidy };
