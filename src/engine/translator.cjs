'use strict';
// Runs Mozilla's Bergamot translator (the engine behind Firefox Translations) inside Node.
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(path.dirname(require.resolve('@browsermt/bergamot-translator/package.json')), 'worker');

// The WebAssembly file expects these maths functions under other names.
const MATHS = {
  int8_prepare_a: 'int8PrepareAFallback',
  int8_prepare_b: 'int8PrepareBFallback',
  int8_prepare_b_from_transposed: 'int8PrepareBFromTransposedFallback',
  int8_prepare_b_from_quantized_transposed: 'int8PrepareBFromQuantizedTransposedFallback',
  int8_prepare_bias: 'int8PrepareBiasFallback',
  int8_multiply_and_add_bias: 'int8MultiplyAndAddBiasFallback',
  int8_select_columns_of_b: 'int8SelectColumnsOfBFallback',
};

const CONFIG = [
  'beam-size: 1', 'normalize: 1.0', 'word-penalty: 0', 'cpu-threads: 0', 'gemm-precision: int8shiftAlphaAll',
  'skip-cost: true', 'alignment: soft', 'quiet: true', 'quiet-translation: true', 'max-length-break: 128',
  'mini-batch-words: 1024', 'workspace: 128', 'max-length-factor: 2.0', '',
].join('\n');

const MAX_LOADED = 3; // the WebAssembly memory is small: two spoken languages and one to read

function loadModule() {
  return new Promise((resolve, reject) => {
    const Module = {
      instantiateWasm(info, accept) {
        const maths = Object.fromEntries(
          Object.entries(MATHS).map(([name, other]) => [name, (...args) => Module.asm[other](...args)]));
        WebAssembly.instantiate(fs.readFileSync(path.join(ROOT, 'bergamot-translator-worker.wasm')), { ...info, wasm_gemm: maths })
          .then(({ instance }) => accept(instance), reject);
        return {};
      },
      onRuntimeInitialized: () => resolve(Module),
      onAbort: (why) => reject(new Error(`translator stopped: ${why}`)),
    };
    const glue = fs.readFileSync(path.join(ROOT, 'bergamot-translator-worker.js'), 'utf8');
    new Function('Module', 'require', '__dirname', '__filename', glue)(Module, require, ROOT, path.join(ROOT, 'bergamot-translator-worker.js'));
  });
}

class Translator {
  #module; #service; #models = new Map();
  /** @param readPair (pair) => { model, vocab, shortlist } as Buffers */
  constructor(readPair) { this.readPair = readPair; }

  /** Also starts again after a failure, with nothing loaded. */
  async start() {
    this.#models.clear();
    this.#module = await loadModule();
    this.#service = new this.#module.BlockingService({ cacheSize: 0 });
  }

  #memory(buffer, alignment) {
    const memory = new this.#module.AlignedMemory(buffer.byteLength, alignment);
    memory.getByteArrayView().set(new Int8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength));
    return memory;
  }

  #model(pair) {
    let model = this.#models.get(pair);
    this.#models.delete(pair); // put back last, so the first in the map is the least recently used
    if (!model) {
      if (this.#models.size >= MAX_LOADED) {
        const [oldest, unused] = this.#models.entries().next().value;
        this.#models.delete(oldest);
        unused.delete();
      }
      const files = this.readPair(pair);
      const vocabs = new this.#module.AlignedMemoryList();
      vocabs.push_back(this.#memory(files.vocab, 64));
      model = new this.#module.TranslationModel(CONFIG, this.#memory(files.model, 256), this.#memory(files.shortlist, 64), vocabs, null);
    }
    this.#models.set(pair, model);
    return model;
  }

  /** Every pair goes through English, so each language needs only two small models. */
  translate(text, from, to) {
    if (from === to) return text;
    const pairs = [from !== 'en' && `${from}-en`, to !== 'en' && `en-${to}`].filter(Boolean);
    const models = pairs.map((pair) => this.#model(pair));
    const input = new this.#module.VectorString();
    const options = new this.#module.VectorResponseOptions();
    input.push_back(text);
    options.push_back({ alignment: false, html: false, qualityScores: false });
    const responses = models.length > 1
      ? this.#service.translateViaPivoting(...models, input, options)
      : this.#service.translate(...models, input, options);
    try {
      return responses.get(0).getTranslatedText().trim();
    } finally {
      input.delete(); options.delete(); responses.delete();
    }
  }
}

module.exports = { Translator };
