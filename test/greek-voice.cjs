'use strict';
// Makes a Greek test sentence with a computer voice, so the test needs no recording of a person.
// Usage: node test/greek-voice.cjs <folder with sherpa-onnx-node 1.x> <voice folder> <out.wav>
// Version 2 of the library can't read plain text aloud by itself.
const path = require('node:path');
const [library, voice, out] = process.argv.slice(2).map((p) => path.resolve(p));
const { OfflineTts, writeWave } = require(path.join(library, 'node_modules', 'sherpa-onnx-node'));
const tts = new OfflineTts({ model: { vits: {
  model: path.join(voice, 'el_GR-rapunzelina-low.onnx'), tokens: path.join(voice, 'tokens.txt'), dataDir: path.join(voice, 'espeak-ng-data'),
}, numThreads: 2 } });
const { samples, sampleRate } = tts.generate({ text: 'Καλησπέρα σε όλους. Το όνομά μου είναι Γιώργος και μιλάω από τη Λευκωσία. Το σήμα σου είναι πολύ δυνατό.', sid: 0, speed: 1 });
writeWave(out, { samples, sampleRate });
console.log(`${(samples.length / sampleRate).toFixed(1)} s of Greek`);
