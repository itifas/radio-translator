'use strict';
// Looks for a newer version on GitHub and installs it, only when the user asks.
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');

const REPOSITORY = 'itifas/radio-translator';
const INSTALLER = /^Radio-Translator-Setup-(\d+\.\d+\.\d+)\.exe$/;

const TAG = /^v(\d+\.\d+\.\d+)$/;
const BUILD = 2 * 3600_000; // GitHub adds the installer some minutes after the release, unless something went wrong

const parts = (version) => version.split('.').map(Number);
function isNewer(version, than) {
  const a = parts(version), b = parts(than);
  const i = a.findIndex((n, at) => n !== b[at]);
  return i >= 0 && a[i] > b[i];
}

/** @returns {{version, url, size, sha256}|{version, preparing: true}|null} null = this is the newest version */
async function findUpdate(fetch, current) {
  const response = await fetch(`https://api.github.com/repos/${REPOSITORY}/releases?per_page=20`, { headers: { Accept: 'application/vnd.github+json' } });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  let best = null, next = null;
  for (const release of await response.json()) {
    if (release.draft) continue;
    const tag = TAG.exec(release.tag_name ?? '')?.[1];
    if (tag && isNewer(tag, next ?? current) && Date.now() - Date.parse(release.published_at) < BUILD) next = tag;
    for (const file of release.assets ?? []) {
      const version = INSTALLER.exec(file.name)?.[1];
      const sha256 = /^sha256:([0-9a-f]{64})$/.exec(file.digest ?? '')?.[1];
      const ours = String(file.browser_download_url).startsWith(`https://github.com/${REPOSITORY}/releases/download/`);
      if (version && sha256 && ours && isNewer(version, best?.version ?? current)) best = { version, url: file.browser_download_url, size: file.size, sha256 };
    }
  }
  return best ?? (next && { version: next, preparing: true });
}

/** Downloads the installer and returns its path. A file that differs from the published one is deleted. */
async function downloadUpdate(fetch, update, folder, progress = () => {}) {
  await fs.promises.rm(folder, { recursive: true, force: true });
  await fs.promises.mkdir(folder, { recursive: true });
  const file = path.join(folder, `Radio-Translator-Setup-${update.version}.exe`);
  const response = await fetch(update.url);
  if (!response.ok) throw new Error(`download failed (${response.status})`);
  const hash = createHash('sha256');
  let done = 0;
  await pipeline(Readable.fromWeb(response.body), async function* (source) {
    for await (const chunk of source) { hash.update(chunk); done += chunk.length; progress({ done: Math.min(done, update.size), total: update.size }); yield chunk; }
  }, fs.createWriteStream(file));
  if (hash.digest('hex') !== update.sha256) { await fs.promises.rm(file); throw new Error('downloaded file is damaged'); }
  return file;
}

module.exports = { findUpdate, downloadUpdate, isNewer };
