import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
const { findUpdate, downloadUpdate, isNewer } = createRequire(import.meta.url)('../src/updates.cjs');

const DOWNLOADS = 'https://github.com/itifas/radio-translator/releases/download';
const body = Buffer.from('installer');
const sha256 = createHash('sha256').update(body).digest('hex');
const release = (version, extra = {}) => ({
  draft: false, ...extra.release,
  assets: [{ name: 'SHA256SUMS.txt' }, { name: `Radio-Translator-Setup-${version}.exe`, size: body.length, digest: `sha256:${sha256}`, browser_download_url: `${DOWNLOADS}/v${version}/Radio-Translator-Setup-${version}.exe`, ...extra.file }],
});
const github = (...releases) => async () => Response.json(releases);

test('versions are compared as numbers', () => {
  assert.ok(isNewer('0.10.0', '0.9.9') && isNewer('1.0.0', '0.99.0') && !isNewer('0.2.0', '0.2.0') && !isNewer('0.1.9', '0.2.0'));
});
test('the newest complete release is offered, and nothing older', async () => {
  assert.equal((await findUpdate(github(release('0.2.0'), release('0.10.0'), release('0.9.0')), '0.2.0')).version, '0.10.0');
  assert.equal(await findUpdate(github(release('0.2.0'), release('0.1.0')), '0.2.0'), null);
  assert.equal(await findUpdate(github({ draft: false, assets: [] }, release('0.3.0', { release: { draft: true } })), '0.2.0'), null);
  assert.equal(await findUpdate(github(release('0.3.0', { file: { digest: null } })), '0.2.0'), null);
  assert.equal(await findUpdate(github(release('0.3.0', { file: { browser_download_url: 'https://example.com/a.exe' } })), '0.2.0'), null);
  await assert.rejects(findUpdate(async () => new Response('', { status: 404 }), '0.2.0'));
});
test('a release without its installer is being prepared, but not for ever', async () => {
  const empty = (minutes) => ({ draft: false, tag_name: 'v0.4.0', published_at: new Date(Date.now() - minutes * 60_000).toISOString(), assets: [] });
  assert.deepEqual(await findUpdate(github(empty(3), release('0.2.0')), '0.2.0'), { version: '0.4.0', preparing: true });
  assert.equal((await findUpdate(github(empty(3), release('0.3.0')), '0.2.0')).version, '0.3.0');
  assert.equal(await findUpdate(github(empty(300)), '0.2.0'), null);
  assert.equal(await findUpdate(github(empty(3)), '0.4.0'), null);
});
test('only the published file is kept', async () => {
  const folder = path.join(mkdtempSync(path.join(tmpdir(), 'update-')), 'download');
  try {
    const update = await findUpdate(github(release('0.3.0')), '0.2.0');
    let last;
    const file = await downloadUpdate(async () => new Response(body), update, folder, (p) => { last = p; });
    assert.deepEqual(readFileSync(file), body);
    assert.deepEqual(last, { done: body.length, total: body.length });
    await assert.rejects(downloadUpdate(async () => new Response('something else'), update, folder), /damaged/);
    assert.equal(existsSync(file), false);
  } finally { rmSync(path.dirname(folder), { recursive: true }); }
});
