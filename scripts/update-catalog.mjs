// Rebuilds src/engine/catalog.json: the exact model files the app downloads, with their hashes.
// Run it by hand (npm run catalog), then read the difference before you commit it.
import { createHash } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';

const INDEX = 'https://storage.googleapis.com/moz-fx-translations-data--303e-prod-translations-data/db/models.json';
const SPOKEN = 'bg cs da de el es et fi fr hr hu it lt lv mt nl pl pt ro ru sk sl sv uk'.split(' ');
const WANTED = { model: 'model', vocab: 'vocab', lexicalShortlist: 'shortlist' };

const { baseUrl, models } = await (await fetch(INDEX)).json();
const pairs = {};

async function add(pair) {
  const usable = (models[pair] ?? []).filter((m) => m.files.vocab);
  const ready = usable.filter((m) => /^Release( Desktop)?$/.test(m.releaseStatus ?? ''));
  if (!ready.length && usable.length) console.warn(`${pair}: only an unreleased model exists`);
  const released = ready.length ? ready : usable;
  // Smallest first: the app should also run on an ordinary laptop.
  released.sort((a, b) => a.files.model.uncompressedSize - b.files.model.uncompressedSize);
  if (!released.length) return console.warn(`no model for ${pair}`);
  const files = {};
  for (const [theirs, ours] of Object.entries(WANTED)) {
    const file = released[0].files[theirs];
    const url = `${baseUrl}/${file.path}`;
    const packed = Buffer.from(await (await fetch(url)).arrayBuffer());
    const plain = gunzipSync(packed);
    const sha256 = createHash('sha256').update(plain).digest('hex');
    if (file.uncompressedHash && file.uncompressedHash !== sha256) throw new Error(`wrong hash for ${url}`);
    files[ours] = { url, download: packed.length, size: plain.length, sha256 };
  }
  pairs[pair] = files;
}

const all = SPOKEN.flatMap((code) => [`${code}-en`, `en-${code}`]);
for (let i = 0; i < all.length; i += 8) await Promise.all(all.slice(i, i + 8).map(add));

const catalog = {
  speech: {
    url: 'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8.tar.bz2',
    folder: 'sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8',
    download: 488140948,
    sha256: '45894326b0394a80b928be7f80dad937e94275acd0ebbd8de356c95f4d539f9d',
    files: ['encoder.int8.onnx', 'encoder.int8.weights', 'decoder.int8.onnx', 'joiner.int8.onnx', 'tokens.txt'],
  },
  greek: {
    url: 'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-cohere-transcribe-2.0-nano-int8.tar.bz2',
    folder: 'sherpa-onnx-cohere-transcribe-2.0-nano-int8',
    download: 515904224,
    sha256: '9ebcb7a6e2717f685111d515e39e872bc54e9c2bd45c2b16a52e8b619b9cafb3',
    files: ['cohere-encoder.int8.onnx', 'cohere-decoder.int8.onnx', 'tokens.txt'],
  },
  voice: {
    url: 'https://github.com/k2-fsa/sherpa-onnx/releases/download/speaker-recongition-models/3dspeaker_speech_campplus_sv_zh_en_16k-common_advanced.onnx',
    download: 28281165,
    sha256: '53cab20ba8f2eb2f6e2d89ecc18e88ef3222169b61b4419cbc13666744a4574b',
  },
  pairs: Object.fromEntries(Object.entries(pairs).sort()),
};
await writeFile(new URL('../src/engine/catalog.json', import.meta.url), `${JSON.stringify(catalog, null, 1)}\n`);
const total = (test) => Object.entries(pairs).filter(([p]) => test.test(p)).flatMap(([, f]) => Object.values(f)).reduce((n, f) => n + f.download, 0);
console.log(`into English ${(total(/-en$/) / 1e6).toFixed(0)} MB, from English ${(total(/^en-/) / 1e6).toFixed(0)} MB, ${Object.keys(pairs).length} pairs`);
