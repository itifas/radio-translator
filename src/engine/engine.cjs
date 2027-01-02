'use strict';
// Speech to text, then translation. One piece of audio at a time, in the order heard.
const os = require('node:os');
const path = require('node:path');
const { findLanguage, readSpeech, tidy } = require('./text.cjs');
const { greekConfig, withRoom } = require('./greek.cjs');
const { Translator } = require('./translator.cjs');

const RATE = 16000;
const UNSURE_GREEK = -0.25; // the first model's score: Greek scores lower than other languages even when it is clear
// Weak Russian, Bulgarian or Ukrainian can fool the second model. Greek that the first one wrote in their letters scored lower still.
const UNSURE_CYRILLIC = -0.6;
const CYRILLIC = ['bg', 'ru', 'uk'];

class Engine {
  #recognizer; #greek; #voice; #hideCalls; #last = 'en';
  constructor(models) {
    this.models = models;
    this.translator = new Translator((pair) => models.readPair(pair));
  }

  async start() {
    const { OfflineRecognizer, SpeakerEmbeddingExtractor } = require('sherpa-onnx-node');
    const numThreads = Math.max(1, Math.min(4, Math.floor(os.availableParallelism() / 2)));
    const file = (name) => path.join(this.models.speechFolder, name);
    this.#recognizer = new OfflineRecognizer({
      featConfig: { sampleRate: RATE, featureDim: 80 },
      modelConfig: {
        transducer: { encoder: file('encoder.int8.onnx'), decoder: file('decoder.int8.onnx'), joiner: file('joiner.int8.onnx') },
        tokens: file('tokens.txt'),
        modelType: 'nemo_transducer',
        numThreads,
      },
    });
    // Loaded at the first Greek words, because it needs about 1.5 GB of memory.
    this.#greek = () => {
      const recognizer = new OfflineRecognizer({
        featConfig: { sampleRate: RATE, featureDim: 80 },
        modelConfig: { ...greekConfig(this.models.greekFolder), numThreads },
      });
      this.#greek = () => recognizer;
      return recognizer;
    };
    this.#voice = this.models.hasVoice() ? new SpeakerEmbeddingExtractor({ model: this.models.voiceFile, numThreads: 1 }) : null;
    ({ hideCalls: this.#hideCalls } = await import('../ui/callsigns.js'));
    await this.translator.start();
  }

  /** 192 numbers that describe the voice: pieces of one speaker get similar ones. */
  #describe(samples) {
    if (!this.#voice || samples.length < RATE / 2) return undefined;
    const stream = this.#voice.createStream();
    stream.acceptWaveform({ sampleRate: RATE, samples });
    stream.inputFinished();
    return this.#voice.compute(stream, false);
  }

  #read(recognizer, samples) {
    const stream = recognizer.createStream();
    stream.acceptWaveform({ sampleRate: RATE, samples });
    recognizer.decode(stream);
    return recognizer.getResult(stream);
  }

  /**
   * The first model is weak in Greek and may write it as poor English. So when it reads Greek, or is not sure,
   * the second model listens too. It finds the language by itself, and only Greek is taken from it.
   */
  #hearGreek(samples, heard, from) {
    if (!this.models.hasGreek()) return null;
    const first = from || findLanguage(heard.text, 'en');
    const maybe = !from && heard.unsure && (!CYRILLIC.includes(first) || heard.score < UNSURE_CYRILLIC);
    if (first !== 'el' && !maybe) return null;
    const greek = readSpeech(this.#read(this.#greek(), withRoom(samples)));
    return greek && findLanguage(greek.text, 'en') === 'el' ? { ...greek, unsure: heard.score < UNSURE_GREEK } : null;
  }

  /** @returns {Promise<{text, from, translation, unsure, voice?, seconds, problem?}|null>} null = nothing was said */
  async hear(samples, { to, from = '' }) {
    let heard = readSpeech(this.#read(this.#recognizer, samples));
    if (!heard) return null;
    heard = this.#hearGreek(samples, heard, from) ?? heard;

    const language = from || findLanguage(heard.text, this.#last);
    this.#last = language;
    const line = { text: heard.text, unsure: heard.unsure, from: language, translation: '', voice: this.#describe(samples), seconds: samples.length / RATE };
    if (language === to) return line;
    if (!this.models.canTranslate(language, to)) return { ...line, problem: 'no-translation' };
    const { hidden, back } = this.#hideCalls(heard.text, language);
    const translate = () => tidy(back?.(this.translator.translate(hidden, language, to)) ?? this.translator.translate(heard.text, language, to), heard.text);
    try {
      try {
        line.translation = translate();
      } catch {
        await this.translator.start(); // many languages in a row can fill its memory: begin again with an empty one
        line.translation = translate();
      }
    } catch {
      line.problem = 'translation-failed'; // keep what was heard
    }
    return line;
  }
}

module.exports = { Engine, RATE };
