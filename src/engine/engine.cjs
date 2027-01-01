'use strict';
// Speech to text, then translation. One piece of audio at a time, in the order heard.
const os = require('node:os');
const path = require('node:path');
const { findLanguage, readSpeech, tidy } = require('./text.cjs');
const { Translator } = require('./translator.cjs');

const RATE = 16000;

class Engine {
  #recognizer; #last = 'en';
  constructor(models) {
    this.models = models;
    this.translator = new Translator((pair) => models.readPair(pair));
  }

  async start() {
    const { OfflineRecognizer } = require('sherpa-onnx-node');
    const file = (name) => path.join(this.models.speechFolder, name);
    this.#recognizer = new OfflineRecognizer({
      featConfig: { sampleRate: RATE, featureDim: 80 },
      modelConfig: {
        transducer: { encoder: file('encoder.int8.onnx'), decoder: file('decoder.int8.onnx'), joiner: file('joiner.int8.onnx') },
        tokens: file('tokens.txt'),
        modelType: 'nemo_transducer',
        numThreads: Math.max(1, Math.min(4, Math.floor(os.availableParallelism() / 2))),
      },
    });
    await this.translator.start();
  }

  /** @returns {{text, from, translation, unsure, problem?}|null} null = nothing was said */
  hear(samples, { to, from = '' }) {
    const stream = this.#recognizer.createStream();
    stream.acceptWaveform({ sampleRate: RATE, samples });
    this.#recognizer.decode(stream);
    const heard = readSpeech(this.#recognizer.getResult(stream));
    if (!heard) return null;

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
