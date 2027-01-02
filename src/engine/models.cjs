'use strict';
// Downloads the language models once, checks them, and finds them again later.
const { createHash } = require('node:crypto');
const { execFile } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const { promisify } = require('node:util');
const { gunzipSync } = require('node:zlib');

const catalog = require('./catalog.json');
const { prepareGreek } = require('./greek.cjs');

const PLACES = { speech: 'speech', greek: 'greek-2', voice: 'voice.onnx' };
const OLD = ['greek', 'greek.part']; // the Greek model of version 0.2
const sha256 = (data) => createHash('sha256').update(data).digest('hex');

async function hashFile(file) {
  const hash = createHash('sha256');
  await pipeline(fs.createReadStream(file), hash);
  return hash.digest('hex');
}

class Models {
  constructor(root, { fetch = globalThis.fetch, list = catalog } = {}) {
    Object.assign(this, { root, fetch, list });
    this.speechFolder = path.join(root, PLACES.speech);
    this.greekFolder = path.join(root, PLACES.greek);
    this.voiceFile = path.join(root, PLACES.voice);
  }

  pairFile(pair, part) { return path.join(this.root, 'translate', `${pair}.${part}`); }
  hasSpeech() { return fs.existsSync(this.speechFolder); }
  hasGreek() { return fs.existsSync(this.greekFolder); }
  hasVoice() { return fs.existsSync(this.voiceFile); }
  hasPair(pair) { return Object.keys(this.list.pairs[pair] ?? {}).every((part) => fs.existsSync(this.pairFile(pair, part))); }

  readPair(pair) {
    return Object.fromEntries(Object.keys(this.list.pairs[pair]).map((part) => [part, fs.readFileSync(this.pairFile(pair, part))]));
  }

  /** Everything into English, and from English into the language to read. */
  pairsFor(target) {
    return Object.keys(this.list.pairs).filter((pair) => (pair.endsWith('-en') && pair !== `${target}-en`) || pair === `en-${target}`);
  }

  canTranslate(from, to) {
    return from === to || [from !== 'en' && `${from}-en`, to !== 'en' && `en-${to}`]
      .filter(Boolean).every((pair) => this.list.pairs[pair] && this.hasPair(pair));
  }

  missing(target) {
    const pairs = this.pairsFor(target).filter((pair) => !this.hasPair(pair));
    const bytes = pairs.flatMap((pair) => Object.values(this.list.pairs[pair])).reduce((sum, f) => sum + f.download, 0);
    // Two speech models: one is fast and knows 25 languages, the other is for Greek, where the first is weak.
    // The small voice model tells speakers apart.
    const speech = Object.keys(PLACES).filter((kind) => this.list[kind] && !fs.existsSync(path.join(this.root, PLACES[kind])));
    return { pairs, speech, bytes: speech.reduce((sum, kind) => sum + this.list[kind].download, bytes) };
  }

  /** @param progress ({ done, total }) in bytes; `unpacking: true` near the end */
  async install(target, progress = () => {}, signal) {
    const { pairs, speech, bytes: total } = this.missing(target);
    let done = 0;
    const add = (n) => { done += n; progress({ done: Math.min(done, total), total }); };
    await fs.promises.mkdir(path.join(this.root, 'translate'), { recursive: true });

    // The small files first, a few at a time. Each is complete or absent, never half written.
    const queue = pairs.flatMap((pair) => Object.entries(this.list.pairs[pair]).map(([part, file]) => ({ file, to: this.pairFile(pair, part) })));
    await Promise.all(Array.from({ length: 4 }, async () => {
      for (let job; (job = queue.shift());) {
        await this.#smallFile(job.file, job.to, signal);
        add(job.file.download);
      }
    }));
    for (const kind of speech) await this.#speech(kind, add, () => progress({ done: Math.min(done, total), total, unpacking: true }), signal);
    await Promise.all(OLD.map((name) => fs.promises.rm(path.join(this.root, name), { recursive: true, force: true }).catch(() => {})));
  }

  async #smallFile(file, to, signal) {
    if (fs.existsSync(to)) return;
    for (let attempt = 1; ; attempt++) {
      try {
        const response = await this.fetch(file.url, { signal });
        if (!response.ok) throw new Error(`download failed (${response.status})`);
        const plain = gunzipSync(Buffer.from(await response.arrayBuffer()));
        if (sha256(plain) !== file.sha256) throw new Error('downloaded file is damaged');
        await fs.promises.writeFile(`${to}.part`, plain);
        await fs.promises.rename(`${to}.part`, to);
        return;
      } catch (error) {
        if (attempt === 3 || signal?.aborted) throw error;
      }
    }
  }

  /** A large file continues where it stopped, also after the app was closed. */
  async #speech(kind, add, unpacking, signal) {
    const { url, download, sha256: expected, folder, files } = this.list[kind];
    const part = path.join(this.root, `${PLACES[kind]}.part`);
    let have = fs.existsSync(part) ? fs.statSync(part).size : 0;
    if (have > download) { fs.rmSync(part); have = 0; }
    add(have);

    for (let attempt = 1; have < download; attempt++) {
      try {
        const response = await this.fetch(url, { signal, headers: have ? { Range: `bytes=${have}-` } : {} });
        if (!response.ok) throw new Error(`download failed (${response.status})`);
        if (have && response.status !== 206) { add(-have); have = 0; }
        const count = async function* (source) {
          for await (const chunk of source) { have += chunk.length; add(chunk.length); yield chunk; }
        };
        await pipeline(Readable.fromWeb(response.body), count, fs.createWriteStream(part, { flags: have ? 'a' : 'w' }));
        if (have < download) throw new Error('download stopped early');
      } catch (error) {
        have = fs.existsSync(part) ? fs.statSync(part).size : 0;
        if (attempt === 5 || signal?.aborted || error.code === 'ENOSPC') throw error;
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      }
    }

    unpacking();
    if (await hashFile(part) !== expected) { fs.rmSync(part); throw new Error('downloaded file is damaged'); }
    if (!folder) return fs.promises.rename(part, path.join(this.root, PLACES[kind])); // one plain file
    const fresh = path.join(this.root, `${PLACES[kind]}.new`);
    await fs.promises.rm(fresh, { recursive: true, force: true });
    await fs.promises.mkdir(fresh);
    // Windows 10 and later include tar, and it reads bzip2.
    const tar = process.platform === 'win32' ? path.join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'tar.exe') : 'tar';
    await promisify(execFile)(tar, ['-xjf', part, '-C', fresh, ...files.map((f) => `${folder}/${f}`)], { windowsHide: true });
    if (kind === 'greek') await prepareGreek(path.join(fresh, folder));
    await fs.promises.rename(path.join(fresh, folder), path.join(this.root, PLACES[kind]));
    await fs.promises.rm(fresh, { recursive: true, force: true });
    await fs.promises.rm(part);
  }
}

module.exports = { Models };
