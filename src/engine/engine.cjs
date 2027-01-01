'use strict';
// Speech to text, then translation. One piece of audio at a time, in the order heard.
const os = require('node:os');
const path = require('node:path');
const { findLanguage, readSpeech, tidy } = require('./text.cjs');
const { Translator } = require('./translator.cjs');

const RATE = 16000;
const UNSURE_GREEK = -0.25; // the first model's score: Greek scores lower than other languages even when it is clear

class Engine {
  #recognizer; #greek; #last = 'en';
  constructor(models) {
    this.models = models;
    this.translator = new Translator((pair) => models.readPair(pair));
  }

  async start() {
    const { OfflineRecognizer } = require('sherpa-onnx-node');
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
    // Loaded at the first Greek words, because it needs about 1 GB of memory.
    this.#greek = () => {
      const part = (name) => path.join(this.models.greekFolder, name);
      const recognizer = new OfflineRecognizer({
        featConfig: { sampleRate: RATE, featureDim: 80 },
        modelConfig: {
          whisper: { encoder: part('turbo-encoder.int8.onnx'), decoder: part('turbo-decoder.int8.onnx'), language: '', task: 'transcribe', tailPaddings: -1 },
          tokens: part('turbo-tokens.txt'),
          numThreads,
        },
      });
      this.#greek = () => recognizer;
      return recognizer;
    };
    await this.translator.start();
  }

  #read(recognizer, samples, options = {}) {
    const stream = recognizer.createStream();
    for (const [name, value] of Object.entries(options)) stream.setOption(name, value);
    stream.acceptWaveform({ sampleRate: RATE, samples });
    recognizer.decode(stream);
    return recognizer.getResult(stream);
  }

  /**
   * The first model is weak in Greek and may write it as poor English. So when it reads Greek, or is not sure,
   * the second model listens too. It is not used alone: it is slower and invents words in plain noise.
   */
  #hearGreek(samples, heard, from) {
    if (!this.models.hasGreek()) return null;
    const known = from === 'el' || (!from && findLanguage(heard.text, 'en') === 'el');
    if (!known && (from || !heard.unsure)) return null;
    const result = this.#read(this.#greek(), samples, { max_tokens_per_second: '20', ...(known && { language: 'el' }) });
    const greek = readSpeech(result);
    return greek && findLanguage(greek.text, 'en') === 'el' ? { ...greek, unsure: heard.score < UNSURE_GREEK } : null;
  }

  /** @returns {{text, from, translation, unsure, problem?}|null} null = nothing was said */
  hear(samples, { to, from = '' }) {
    let heard = readSpeech(this.#read(this.#recognizer, samples));
    if (!heard) return null;
    heard = this.#hearGreek(samples, heard, from) ?? heard;

    const language = from || findLanguage(heard.text, this.#last);
    this.#last = language;
    const line = { text: heard.text, unsure: heard.unsure, from: language, translation: '' };
    if (language === to) return line;
    if (!this.models.canTranslate(language, to)) return { ...line, problem: 'no-translation' };
    try {
      line.translation = tidy(this.translator.translate(heard.text, language, to), heard.text);
    } catch {
      line.problem = 'translation-failed'; // keep what was heard
    }
    return line;
  }
}

module.exports = { Engine, RATE };
