import { Downsampler, SpeechCutter, RATE } from './audio.js';
import { TEXTS, say } from './i18n.js';
import { Logbook, csv, named } from './logbook.js';
import { readMorse, sameMessage } from './morse.js';
import { PRESETS, RADIOS } from './radios.js';
import { Stations } from './stations.js';

const $ = (id) => document.getElementById(id);
const api = window.radio;
const settings = {
  to: '', radio: '', kind: 'fm', view: 'simple', source: '', sensitivity: 5, filter: false, from: '', frequency: '',
  ...JSON.parse(localStorage.getItem('settings') ?? '{}'),
};
const save = () => localStorage.setItem('settings', JSON.stringify(settings));

let t = TEXTS.en, names, languages = [];
const lines = [];
const stations = new Stations();
const logbook = new Logbook({ read: () => localStorage.getItem('logbook'), write: (text) => localStorage.setItem('logbook', text) });

// ---- Language of the interface: the language to read, when we have it ----
function setTexts(to) {
  const code = TEXTS[to] ? to : 'en';
  t = TEXTS[code];
  document.documentElement.lang = code;
  names = new Intl.DisplayNames([code], { type: 'language' });
  for (const node of document.querySelectorAll('[data-t]')) node.textContent = t[node.dataset.t];
  fill($('to'), languages.map((l) => [l, name(l)]).sort(byName(code)), to);
  fill($('from'), [['', t.auto], ...languages.map((l) => [l, name(l)]).sort(byName(code))], settings.from);
  const chosen = $('radio').value || (RADIOS.some((r) => r.name === settings.radio) ? settings.radio : settings.radio ? 'own' : RADIOS[0].name);
  fill($('radio'), [...RADIOS.map((r) => [r.name, r.name]), ['own', t.otherRadio]], chosen);
  $('level').setAttribute('aria-label', t.level);
  for (const line of lines) show(line);
  showLogbook();
  showListening();
  showHeader();
}
const byName = (code) => ([, a], [, b]) => a.localeCompare(b, code);
const name = (code) => { const n = names.of(code); return n[0].toLocaleUpperCase() + n.slice(1); };
function fill(select, options, value) {
  select.replaceChildren(...options.map(([v, label]) => new Option(label, v, false, v === value)));
}
function showHeader() {
  const chosen = [settings.to && name(settings.to), settings.radio].filter(Boolean).join(', ');
  $('settings').querySelector('b').textContent = t.settings;
  $('settings').querySelector('span').textContent = chosen;
  $('settings').title = chosen; // the full text when it is cut
}
const megabytes = (bytes) => bytes >= 1e9
  ? `${(bytes / 1e9).toLocaleString(document.documentElement.lang, { maximumFractionDigits: 1 })} GB`
  : `${Math.round(bytes / 1e6)} MB`;

// ---- First use, and changing language or radio ----
async function showSetup() {
  await stop();
  $('app').hidden = true; $('setup').hidden = false;
  const guess = settings.to || navigator.language.slice(0, 2);
  const to = languages.includes(guess) ? guess : 'en';
  if (settings.radio && !RADIOS.some((r) => r.name === settings.radio)) { $('radio-name').value = settings.radio; $('radio-kind').value = settings.kind; }
  setTexts(to);
  await updateSetup();
  $('updates').hidden = !known();
  resetUpdate();
}
/** Set up before: the same page is then the settings. */
const known = () => Boolean(settings.to && settings.radio);
async function updateSetup() {
  document.querySelector('.setup h1').textContent = known() ? t.settings : t.setupTitle;
  document.querySelector('.setup .lead').textContent = known() ? t.settingsText : t.setupText;
  document.querySelector('.setup [data-t=rules]').hidden = known();
  $('back').hidden = !known() || Boolean(await api.missing(settings.to));
  $('own').hidden = $('radio').value !== 'own';
  $('radio-name').required = !$('own').hidden;
  const bytes = await api.missing($('to').value);
  $('go').textContent = bytes ? say(t.download, { size: megabytes(bytes) }) : known() ? t.keep : t.ready;
  $('once').hidden = !bytes;
}
$('to').onchange = () => { setTexts($('to').value); updateSetup(); };
$('radio').onchange = async () => { await updateSetup(); if (!$('own').hidden) $('radio-name').focus(); };
$('setup-form').onsubmit = async (event) => {
  event.preventDefault();
  const known = RADIOS.find((r) => r.name === $('radio').value);
  const radio = known?.name ?? $('radio-name').value.trim();
  if (!radio) return $('radio-name').focus();
  const to = $('to').value;
  const controls = [...$('setup-form').querySelectorAll('button, select, input')];
  $('setup-error').hidden = true;
  controls.forEach((c) => { c.disabled = true; });
  try {
    if (await api.missing(to)) {
      $('download').hidden = false;
      await api.install(to);
    }
    Object.assign(settings, { to, radio, kind: known?.kind ?? $('radio-kind').value });
    save();
    await showApp();
  } catch {
    $('setup-error').textContent = t.downloadFailed;
    $('setup-error').hidden = false;
    await updateSetup();
  } finally {
    controls.forEach((c) => { c.disabled = false; });
    $('download').hidden = true;
  }
};
$('back').onclick = showApp;

// ---- Updates: the only other time the app goes online ----
const version = await api.version();
let found;
function sayUpdate(text, button) {
  $('update-text').textContent = text;
  if (button) $('update').textContent = button;
}
function resetUpdate() {
  found = undefined;
  $('version').textContent = say(t.version, { v: version });
  sayUpdate(t.offline, t.findUpdate);
}
$('update').onclick = async () => {
  const controls = [...$('setup-form').querySelectorAll('button, select, input')];
  controls.forEach((c) => { c.disabled = true; });
  try {
    if (!found) {
      sayUpdate(t.finding);
      found = await api.findUpdate();
      if (found?.preparing) {
        sayUpdate(say(t.preparing, { v: found.version }), t.findUpdate);
        found = undefined;
      } else sayUpdate(found ? say(t.found, { v: found.version, size: megabytes(found.size) }) : t.newest, found ? t.installUpdate : t.findUpdate);
    } else {
      $('download').hidden = false;
      await api.installUpdate();
      sayUpdate(t.installing);
    }
  } catch { sayUpdate(t.updateFailed); } finally {
    controls.forEach((c) => { c.disabled = false; });
    $('download').hidden = true;
  }
};
api.onProgress(({ done, total, unpacking }) => {
  $('bar').value = done / total;
  $('amount').textContent = unpacking ? t.unpacking : say(t.progress, { done: megabytes(done), total: megabytes(total) });
});

// ---- Main screen ----
async function showApp() {
  $('setup').hidden = true; $('app').hidden = false;
  setTexts(settings.to);
  $('kind').value = settings.kind; $('sensitivity').value = settings.sensitivity;
  $('filter').checked = settings.filter; $('frequency').value = settings.frequency;
  document.querySelector(`[name=view][value=${settings.view}]`).checked = true;
  showView();
  await listSources();
  draw();
  $('listen').focus();
}
function showView() { $('panel').hidden = settings.view !== 'advanced'; }
async function listSources() {
  const devices = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'audioinput' && d.deviceId && !['default', 'communications'].includes(d.deviceId));
  if (settings.source && devices.length && !devices.some((d) => d.deviceId === settings.source)) settings.source = '';
  fill($('source'), [['', t.defaultSource], ...devices.map((d, i) => [d.deviceId, d.label || `${t.source} ${i + 1}`])], settings.source);
}
navigator.mediaDevices.ondevicechange = listSources;
$('settings').onclick = showSetup;
for (const input of document.querySelectorAll('[name=view]')) input.onchange = () => { settings.view = input.value; save(); showView(); draw(); };
$('source').onchange = async () => { settings.source = $('source').value; save(); if (audio) { await stop(); await start(); } };
$('filter').onchange = async () => { settings.filter = $('filter').checked; save(); if (audio) { await stop(); await start(); } };
$('kind').onchange = () => { settings.kind = $('kind').value; save(); tune(); };
$('sensitivity').oninput = () => { settings.sensitivity = Number($('sensitivity').value); save(); tune(); };
$('from').onchange = () => { settings.from = $('from').value; save(); };
$('frequency').oninput = () => { settings.frequency = $('frequency').value.trim(); save(); };

function problem(text) { $('problem').textContent = text ?? ''; $('problem').hidden = !text; }

// ---- Lines ----
function addLine(result) {
  const last = lines.at(-1);
  // Morse is slow: a message arrives in pieces, and they belong on one line.
  if (result.morse && last?.morse && last.frequency === settings.frequency && last.text.length < 400 && sameMessage(last.morse, result.morse)) {
    Object.assign(last, { text: `${last.text} ${result.text}`, wpm: result.wpm, morse: result.morse, unsure: last.unsure || result.unsure });
    last.end = new Date();
    last.station = stations.add(last) ?? last.station;
    show(last);
    return showStations();
  }
  const { voice, ...rest } = result; // the voice is compared and then forgotten
  const line = { ...rest, at: new Date(), to: settings.to, frequency: settings.frequency };
  line.station = stations.add(result, logbook.calls);
  lines.push(line);
  show(line);
  showStations();
}
/** Draws a line, or draws it again in the same place. */
function show(line) {
  if (line.row?.querySelector('form')) { line.stale = true; return; } // it is being corrected
  const part = (className, text, lang) => {
    const p = document.createElement('p');
    p.className = className; p.textContent = text;
    if (lang) p.lang = lang;
    return p;
  };
  const row = document.createElement('li'), when = document.createElement('div'), body = document.createElement('div');
  row.className = 'line'; when.className = 'when'; body.className = 'body';
  line.who = document.createElement('button');
  line.who.className = 'who';
  line.who.onclick = () => correct(line);
  nameLine(line);
  body.append(line.who);
  when.textContent = clock(line.at);
  if (line.frequency) { const b = document.createElement('b'); b.textContent = line.frequency; when.append(b); }
  if (line.wpm) body.append(part('heard', say(t.morse, { wpm: line.wpm })), part('read', line.text));
  else if (line.translation) body.append(part('heard', `${name(line.from)}: ${line.text}`, line.from), part('read', line.translation, line.to));
  else body.append(part('read', line.text, line.from));
  const note = { 'no-translation': t.noTranslation, 'translation-failed': t.failed }[line.problem] ?? (line.unsure && t.unsure);
  if (note) body.append(part('mark', note));
  row.append(when, body);
  const feed = $('feed');
  const atEnd = feed.scrollHeight - feed.scrollTop - feed.clientHeight < 80;
  $('empty').hidden = true;
  if (line.row) line.row.replaceWith(row); else $('lines').append(row);
  line.row = row;
  if (atEnd) feed.scrollTop = feed.scrollHeight;
}

// ---- Who is speaking ----
/** A call sign that is heard later also changes the earlier lines of the same station. */
function showStations() {
  for (const line of lines) nameLine(line);
  showLogbook();
}
function nameLine(line) {
  const { station, who } = line;
  const text = station?.call ? `${station.call}${station.sure ? '' : '?'}` : station ? say(t.station, { n: station.number }) : t.unknownStation;
  if (who.textContent === text) return;
  who.textContent = text;
  who.classList.toggle('named', Boolean(station?.call));
  who.title = station?.call && !station.sure ? `${t.notSure} ${t.correct}` : t.correct;
}
function correct(line) {
  const form = $('correct').content.cloneNode(true).querySelector('form'), { who } = line;
  const input = form.querySelector('input[name=call]'), all = form.querySelector('input[name=all]');
  for (const node of form.querySelectorAll('[data-t]')) node.textContent = t[node.dataset.t];
  input.value = line.station?.call ?? '';
  all.closest('label').hidden = !line.station;
  const close = () => {
    form.replaceWith(line.who);
    if (line.stale) { line.stale = false; show(line); }
    line.who.focus();
  };
  form.onsubmit = (event) => {
    event.preventDefault();
    const call = input.value.trim().toUpperCase();
    if (line.station && all.checked) stations.rename(line.station, call);
    else line.station = call ? stations.find(call) ?? stations.create(call) : null;
    close();
    showStations();
  };
  form.querySelector('[type=button]').onclick = close;
  form.onkeydown = (event) => { if (event.key === 'Escape') close(); };
  who.replaceWith(form);
  input.select();
}

// ---- Logbook ----
let entries = [];
function showLogbook() {
  entries = logbook.update(lines);
  const open = !$('logbook').hidden;
  $('show-log').textContent = open ? t.live : t.logbook;
  $('log-empty').hidden = entries.length > 0;
  $('log-full').hidden = !entries.length;
  $('clear-log').textContent = t.clearLogbook;
  delete $('clear-log').dataset.sure;
  if (!open) return;
  const lang = document.documentElement.lang, date = new Intl.DateTimeFormat(lang, { dateStyle: 'medium' });
  $('entries').replaceChildren(...entries.toReversed().map((entry) => {
    const row = document.createElement('tr');
    const cell = (text, tag = 'td') => { const c = document.createElement(tag); c.textContent = text; row.append(c); return c; };
    cell(named(entry), 'th').scope = 'row';
    const from = clock(new Date(entry.from)).slice(0, 5), to = clock(new Date(entry.to)).slice(0, 5);
    cell(`${date.format(entry.from)}, ${from === to ? from : `${from}–${to}`}`);
    cell(entry.mhz);
    cell(entry.mode === 'morse' ? t.morseMode : name(entry.language));
    cell(entry.lines.toLocaleString(lang));
    const button = document.createElement('button');
    button.className = 'remove'; button.textContent = '×';
    button.title = say(t.remove, { call: entry.call });
    button.setAttribute('aria-label', button.title);
    button.onclick = () => { logbook.remove(entry); showLogbook(); ($('entries').querySelector('button') ?? $('show-log')).focus(); };
    cell('').append(button);
    return row;
  }));
}
$('show-log').onclick = () => {
  const open = $('logbook').hidden;
  $('logbook').hidden = !open; $('feed').hidden = open;
  showLogbook();
  if (!open) $('feed').scrollTop = $('feed').scrollHeight;
};
$('save-log').onclick = async () => {
  if (await api.save(csv(entries), `logbook-${day(new Date())}.csv`)) flash(t.saved);
};
$('clear-log').onclick = () => {
  const button = $('clear-log');
  if (!button.dataset.sure) { button.dataset.sure = 'asked'; button.textContent = t.clearSure; return; }
  logbook.clear(lines);
  showLogbook();
};
$('clear-log').onblur = () => { delete $('clear-log').dataset.sure; $('clear-log').textContent = t.clearLogbook; };

const clock = (date) => date.toLocaleTimeString('en-GB');
const day = (d) => d.toLocaleDateString('sv');
$('clear').onclick = () => { logbook.keep(lines); lines.length = 0; $('lines').replaceChildren(); $('empty').hidden = false; };
$('save').onclick = async () => {
  const text = lines.map((l) => [`${day(l.at)} ${clock(l.at)}`, l.frequency && `${l.frequency} MHz`, l.station?.call && `${l.station.call}${l.station.sure ? '' : '?'}`, l.from, l.text, l.translation].map((v) => v || '-').join('\t')).join('\r\n');
  if (await api.save(`${settings.radio}\r\n${text}\r\n`, `radio-log-${day(new Date())}.txt`)) flash(t.saved);
};

// ---- Work: one piece at a time, in order ----
let waiting = 0, chain = Promise.resolve();
const morse = { unit: 0, at: 0 }; // the speed of the last Morse, kept for a minute
function hear(samples, span) {
  waiting++; showListening();
  const options = { to: settings.to, from: settings.from };
  chain = chain.then(async () => {
    try {
      const code = readMorse(samples, performance.now() - morse.at < 60000 ? morse.unit : 0);
      if (code) Object.assign(morse, { unit: code.unit, at: performance.now() });
      const result = code ? { text: code.text, wpm: code.wpm, unsure: code.unsure, morse: { ...span, tone: code.tone, unit: code.unit }, from: 'morse', translation: '' } : await api.hear(samples, options);
      if (result) addLine(result);
      return Boolean(result);
    } catch (error) { console.error(error);
      problem(t.engine);
      await stop();
      return false;
    } finally { waiting--; showListening(); }
  });
  return chain;
}

// ---- Sound ----
let audio, cutter, starting = false, flashText = '';
const history = []; // { level, speech } for the display
const ratio = () => 1 + (PRESETS[settings.kind].ratio - 1) * 2 ** ((5 - settings.sensitivity) / 2);
const newCutter = (onSpeech) => new SpeechCutter({ ...PRESETS[settings.kind], ratio: ratio(), onSpeech });
function tune() { if (cutter) { cutter.ratio = ratio(); cutter.hang = PRESETS[settings.kind].hangMs / 20; } }

async function start() {
  if (audio || starting) return;
  starting = true; problem(); showListening();
  let stream;
  try {
    await api.start();
    stream = await navigator.mediaDevices.getUserMedia({
      // These are made for calls. On radio sound they remove parts of the voice.
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, ...(settings.source && { deviceId: { exact: settings.source } }) },
    });
    const context = new AudioContext();
    await context.audioWorklet.addModule('mic-worklet.js');
    const down = new Downsampler(context.sampleRate);
    cutter = newCutter(hear);
    const mic = new AudioWorkletNode(context, 'mic');
    mic.port.onmessage = ({ data }) => {
      cutter?.push(down.push(data));
      if (cutter) history.push({ level: cutter.level, speech: cutter.open, threshold: cutter.threshold, at: performance.now() });
      showListening(); draw();
    };
    let node = context.createMediaStreamSource(stream);
    if (settings.filter) {
      for (const [type, frequency] of [['highpass', 250], ['lowpass', 3000]]) {
        const filter = new BiquadFilterNode(context, { type, frequency });
        node = node.connect(filter);
      }
    }
    node.connect(mic);
    stream.getAudioTracks()[0].onended = async () => { await stop(); problem(t.lost); };
    audio = { stream, context };
    api.awake(true);
    listSources(); // names of devices are known only after permission
  } catch (error) {
    stream?.getTracks().forEach((track) => track.stop());
    cutter = undefined;
    problem({ NotAllowedError: t.noMic, NotReadableError: t.noMic, NotFoundError: t.noDevice, OverconstrainedError: t.noDevice }[error.name] ?? t.engine);
  } finally { starting = false; showListening(); draw(); }
}
async function stop() {
  const old = audio, last = cutter;
  audio = cutter = undefined;
  if (!old) return;
  last?.flush(); // finish the sentence that was being heard
  old.stream.getTracks().forEach((track) => { track.onended = null; track.stop(); });
  await old.context.close();
  api.awake(false);
  history.length = 0;
  showListening(); draw();
}
$('listen').onclick = () => (audio ? stop() : start());

$('open').onclick = () => $('file').click();
$('file').onchange = async () => {
  const file = $('file').files[0];
  $('file').value = '';
  if (!file) return;
  problem();
  let samples;
  try {
    const sound = await new OfflineAudioContext(1, 1, RATE).decodeAudioData(await file.arrayBuffer());
    samples = sound.getChannelData(0);
  } catch { return problem(t.badFile); }
  const results = [];
  const own = newCutter((piece, span) => results.push(hear(piece, span)));
  for (let i = 0; i < samples.length; i += RATE) own.push(samples.subarray(i, i + RATE));
  own.flush();
  if (!(await Promise.all(results)).some(Boolean) && $('problem').hidden) problem(t.noSpeech);
};

// ---- Display ----
function flash(text) { flashText = text; showListening(); setTimeout(() => { flashText = ''; showListening(); }, 2500); }
function showListening() {
  const on = Boolean(audio);
  $('screen').classList.toggle('on', on || waiting > 0);
  $('listen').textContent = on ? t.stop : t.listen;
  $('listen').setAttribute('aria-pressed', on);
  $('listen').disabled = starting;
  const text = flashText || (starting ? t.starting : waiting > 1 ? say(t.behind, { n: waiting }) : cutter?.open ? t.hearing : waiting ? t.working : on ? t.waiting : t.off);
  if ($('status').textContent !== text) $('status').textContent = text;
}
/** The last 20 seconds: short marks for background, tall ones for what was heard as speech. */
function draw() {
  const canvas = $('level'), scale = devicePixelRatio || 1;
  const width = canvas.width = canvas.clientWidth * scale, height = canvas.height = canvas.clientHeight * scale;
  if (!width) return;
  const g = canvas.getContext('2d'), now = performance.now(), step = 5 * scale, count = Math.floor(width / step);
  while (history[0] && now - history[0].at > 20000) history.shift();
  const slots = Array.from({ length: count }, () => ({ level: 0, speech: false }));
  for (const h of history) {
    const slot = slots[Math.floor((1 - (now - h.at) / 20000) * count)];
    if (slot) { slot.level = Math.max(slot.level, h.level); slot.speech ||= h.speech; }
  }
  const y = (level) => Math.min(1, Math.max(0, (20 * Math.log10(level + 1e-6) + 70) / 64)); // -70 to -6 dB
  g.fillStyle = getComputedStyle($('screen')).color;
  slots.forEach((slot, i) => {
    const tall = Math.max(2 * scale, y(slot.level) * height);
    g.globalAlpha = slot.speech ? 1 : 0.38;
    g.fillRect(i * step, height - tall, 3 * scale, tall);
  });
  if (cutter && settings.view === 'advanced') { // where speech starts to count
    g.globalAlpha = 1;
    g.fillRect(0, height - y(cutter.threshold) * height, width, scale);
  }
}
addEventListener('resize', draw);
matchMedia('(prefers-color-scheme: dark)').onchange = draw;

languages = await api.languages();
if (settings.to && settings.radio && languages.includes(settings.to) && !(await api.missing(settings.to))) await showApp();
else await showSetup();
