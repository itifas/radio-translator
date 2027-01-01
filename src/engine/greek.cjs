'use strict';
// The Greek speech model is Cohere Transcribe 2 Nano. sherpa-onnx 2.0.4 knows only the version before it, which
// has the same inputs and outputs but another opening and another inner size. Two small changes to the downloaded
// files make it run. Once sherpa-onnx supports the model itself, this file can go.
const fs = require('node:fs');
const path = require('node:path');

const FILES = { encoder: 'cohere-encoder.int8.onnx', decoder: 'cohere-decoder.int8.onnx', tokens: 'tokens.txt' };
const RATE = 16000;

// The library always opens with nine fixed tokens. Each name gets the number of the token this model expects in
// that place: blanks, start of context, start, punctuation, every word as spoken, and "find the language yourself".
const OPENING = {
  '<|startofcontext|>': '▁',
  '<|startoftranscript|>': '▁',
  '<|emo:undefined|>': '▁',
  '<|el|>': '<|startofcontext|>', // used twice
  '<|pnc|>': '<|startoftranscript|>',
  '<|itn|>': '<|pnc|>',
  '<|notimestamp|>': '<|verbatim|>',
  '<|nodiarize|>': '<|unklang|>',
};

function openingFor(tokens) {
  const lines = tokens.trimEnd().split(/\r?\n/).map((line) => [line.slice(0, line.lastIndexOf(' ')), line.slice(line.lastIndexOf(' ') + 1)]);
  const number = Object.fromEntries(lines);
  for (const name of Object.values(OPENING)) if (!number[name]) throw new Error(`the Greek model has no ${name}`);
  const others = lines.filter(([name]) => !OPENING[name]);
  return `${[...others, ...Object.entries(OPENING).map(([name, as]) => [name, number[as]])].map((line) => line.join(' ')).join('\n')}\n`;
}

/** The library divides this size by the number of heads (4) and must get 128. The file gives the size only as a name. */
function sizeFor(tail) {
  const name = Buffer.from('\x12\x1bConcatn_layer_cross_k_dim_3', 'latin1'); // field 2: a name of 27 letters
  const at = tail.indexOf(name);
  if (at < 0 || tail.indexOf(name, at + 1) >= 0) throw new Error('the Greek model is not the expected one');
  const size = Buffer.alloc(name.length, ' '); // the rest becomes a comment, so that the file keeps its length
  Buffer.from([0x08, 0x80, 0x04, 0x1a, name.length - 5]).copy(size); // field 1: the number 512, field 3: the comment
  return { at, size };
}

/** Changes the freshly unpacked files. Call it once. */
async function prepareGreek(folder) {
  const tokens = path.join(folder, FILES.tokens);
  await fs.promises.writeFile(tokens, openingFor(await fs.promises.readFile(tokens, 'utf8')));
  const encoder = await fs.promises.open(path.join(folder, FILES.encoder), 'r+');
  try {
    const { size: length } = await encoder.stat();
    const start = Math.max(0, length - 2 ** 20); // the sizes are described in the last part of the file
    const tail = Buffer.alloc(length - start);
    await encoder.read(tail, 0, tail.length, start);
    const { at, size } = sizeFor(tail);
    await encoder.write(size, 0, size.length, start + at);
  } finally {
    await encoder.close();
  }
}

const greekConfig = (folder) => ({
  cohereTranscribe: { encoder: path.join(folder, FILES.encoder), decoder: path.join(folder, FILES.decoder), language: 'el', usePunct: 1, useItn: 1 },
  tokens: path.join(folder, FILES.tokens),
});

/** The library stops after 6 tokens a second, and Greek needs up to 12. Silence at the end gives the time. */
function withRoom(samples) {
  const out = new Float32Array(Math.max(samples.length * 2, RATE * 6));
  out.set(samples);
  return out;
}

module.exports = { prepareGreek, greekConfig, withRoom, openingFor, sizeFor };
