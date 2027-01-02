'use strict';
const { app, BrowserWindow, dialog, ipcMain, net, powerSaveBlocker, protocol, session, shell, utilityProcess } = require('electron');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { Models } = require('./engine/models.cjs');
const { findUpdate, downloadUpdate } = require('./updates.cjs');

const ORIGIN = 'app://radio';
const UI = path.join(__dirname, 'ui');
const PAGE = 'https://github.com/itifas/radio-translator';
if (process.env.RADIO_TRANSLATOR_DATA) app.setPath('userData', process.env.RADIO_TRANSLATOR_DATA); // for tests

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();

let window, models, engine, installing;
const waiting = new Map();
let serial = 0, blocker;

// The app is offline. Only the two jobs the user starts, the first download and an update, open the connection while they run.
let online = 0;
const LOCAL = /^(app|file|devtools|data|blob|chrome-extension):/;
function stayOffline(one) {
  one.webRequest.onBeforeRequest((request, answer) => answer({ cancel: !LOCAL.test(request.url) && !(online && request.webContentsId === undefined) }));
}
async function goOnline(job) {
  online++;
  try { return await job((url, options) => net.fetch(url, options)); } finally {
    online--;
    if (!online) await session.defaultSession.closeAllConnections();
  }
}
let update;

function askEngine(job, input) {
  if (!engine) {
    const child = engine = utilityProcess.fork(path.join(__dirname, 'engine/process.cjs'), [models.root]);
    child.on('message', ({ id, result, error }) => {
      const { resolve, reject } = waiting.get(id) ?? {};
      waiting.delete(id);
      if (error) reject?.(new Error(error)); else resolve?.(result);
    });
    child.on('exit', () => {
      if (engine === child) engine = undefined; // the next request starts a new one
      for (const { reject } of waiting.values()) reject(new Error('engine stopped'));
      waiting.clear();
    });
  }
  return new Promise((resolve, reject) => {
    waiting.set(++serial, { resolve, reject });
    engine.postMessage({ id: serial, job, input });
  });
}

const LANGUAGE = /^[a-z]{2}$/;
const handlers = {
  missing: (to) => models.missing(to).bytes,
  languages: () => [...new Set(['en', ...Object.keys(models.list.pairs).filter((p) => p.startsWith('en-')).map((p) => p.slice(3))])],
  version: () => app.getVersion(),
  start: () => askEngine('start'),
  hear: (samples, { to, from }) => askEngine('hear', { samples, options: { to, from } }),
  async install(to) {
    installing ??= goOnline(() => models.install(to, (p) => window?.webContents.send('progress', p))).finally(() => { installing = undefined; });
    await installing;
  },
  async save(text, name) {
    const { filePath } = await dialog.showSaveDialog(window, { defaultPath: name, filters: [name.endsWith('.csv') ? { name: 'CSV', extensions: ['csv'] } : { name: 'Text', extensions: ['txt'] }] });
    if (!filePath) return false;
    await fs.promises.writeFile(filePath, `\uFEFF${text}`); // the mark lets Notepad and Excel read Greek and Cyrillic
    return true;
  },
  awake(on) { // keep listening while nobody touches the computer
    if (blocker !== undefined) powerSaveBlocker.stop(blocker);
    blocker = on ? powerSaveBlocker.start('prevent-app-suspension') : undefined;
  },
  openPage: () => shell.openExternal(PAGE),
  async findUpdate() {
    const found = await goOnline((fetch) => findUpdate(fetch, app.getVersion()));
    update = found?.preparing ? undefined : found;
    return found && { version: found.version, size: found.size, preparing: found.preparing };
  },
  async installUpdate() {
    if (!update) throw new Error('no update');
    if (process.platform !== 'win32') return shell.openExternal(`${PAGE}/releases`);
    const file = await goOnline((fetch) => downloadUpdate(fetch, update, path.join(app.getPath('temp'), 'radio-translator-update'), (p) => window?.webContents.send('progress', p)));
    // The installer replaces this version and opens the new one. Settings and language files stay.
    const installer = spawn(file, ['--updated', '--force-run'], { detached: true, stdio: 'ignore' });
    await new Promise((resolve, reject) => { installer.once('spawn', resolve); installer.once('error', reject); });
    installer.unref();
    app.quit();
  },
};
const checks = {
  missing: (to) => LANGUAGE.test(to),
  install: (to) => LANGUAGE.test(to),
  hear: (samples, o) => samples instanceof Float32Array && samples.length <= 16000 * 40 && LANGUAGE.test(o?.to) && (!o.from || LANGUAGE.test(o.from)),
  save: (text, name) => typeof text === 'string' && /^[\w.-]+\.(txt|csv)$/.test(name),
};

app.whenReady().then(() => {
  models = new Models(path.join(app.getPath('userData'), 'models'), { fetch: (url, options) => net.fetch(url, options) });

  protocol.handle('app', async (request) => {
    const { host, pathname } = new URL(request.url);
    const file = path.join(UI, pathname === '/' ? 'index.html' : decodeURIComponent(pathname));
    if (host !== 'radio' || !file.startsWith(UI + path.sep)) return new Response('', { status: 404 });
    const response = await net.fetch(pathToFileURL(file).href).catch(() => new Response('', { status: 404 }));
    const headers = new Headers(response.headers);
    headers.set('Content-Security-Policy', "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'");
    return new Response(response.body, { status: response.status, headers });
  });

  const ours = (url) => String(url).startsWith(`${ORIGIN}/`) || url === ORIGIN;
  stayOffline(session.defaultSession);
  session.defaultSession.setSpellCheckerLanguages([]); // it would download dictionaries
  session.defaultSession.setSpellCheckerEnabled(false);
  session.defaultSession.setPermissionRequestHandler((contents, permission, answer, details) =>
    answer(permission === 'media' && ours(details.requestingUrl) && !(details.mediaTypes ?? []).includes('video')));
  session.defaultSession.setPermissionCheckHandler((contents, permission, origin) => permission === 'media' && ours(origin));

  for (const [name, run] of Object.entries(handlers)) {
    ipcMain.handle(name, (event, ...args) => {
      if (!ours(event.senderFrame?.url) || (checks[name] && !checks[name](...args))) throw new Error('refused');
      return run(...args);
    });
  }

  window = new BrowserWindow({
    width: 980, height: 760, minWidth: 380, minHeight: 520, show: false, autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'), sandbox: true, contextIsolation: true, backgroundThrottling: false,
      spellcheck: false, // it would download dictionaries
    },
  });
  window.once('ready-to-show', () => window.show());
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  window.webContents.on('will-navigate', (event) => event.preventDefault());
  window.loadURL(`${ORIGIN}/`);
});
app.on('second-instance', () => { if (window?.isMinimized()) window.restore(); window?.focus(); });
app.on('window-all-closed', () => app.quit());
