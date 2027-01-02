import test from 'node:test';
import assert from 'node:assert/strict';
import { Logbook, csv, join } from '../src/ui/logbook.js';
import { Stations } from '../src/ui/stations.js';

// Two voices that do not resemble each other, a little different every time.
const voice = (who, shift = 0.1) => Float32Array.from({ length: 8 }, (_, i) => (i % 2 === who ? 1 : 0) + Math.sin(i * 7 + shift * 90) * 0.15);
const say = (who, text, more) => ({ text, from: 'en', voice: voice(who, Math.random()), seconds: 4, ...more });
const here = (call) => `This is November Zero ${{ N0CALL: 'Charlie Alpha Lima Lima', N0TEST: 'Tango Echo Sierra Tango' }[call]}.`;

test('a call sign also names the earlier lines of that voice', () => {
  const stations = new Stations();
  const a = stations.add(say(0, 'Good evening, nice signal')), b = stations.add(say(1, 'Thank you, the same here'));
  assert.notEqual(a, b);
  assert.deepEqual([a.call, b.call, a.number, b.number], ['', '', 1, 2]);
  assert.equal(stations.add(say(0, here('N0CALL'))), a);
  assert.deepEqual([a.call, a.sure, b.call], ['N0CALL', true, '']);
  assert.equal(stations.add(say(1, here('N0TEST'))), b);
  assert.deepEqual([a.call, b.call], ['N0CALL', 'N0TEST']);
});
test('calling somebody does not take their name', () => {
  const stations = new Stations();
  const a = stations.add(say(0, 'N0TEST, are you there, please answer me'));
  assert.equal(a.call, '');
  const guess = stations.add(say(0, 'Good evening N0TEST'));
  assert.deepEqual([guess.call, guess.sure], ['N0TEST', false]);
  const b = stations.add(say(1, here('N0TEST')));
  assert.deepEqual([a.call, b.call], ['', 'N0TEST'], 'the guess is taken back when the real one speaks');
});
test('a short sound begins no station, and two names are two stations', () => {
  const stations = new Stations();
  assert.equal(stations.add(say(0, 'Yes', { seconds: 0.7 })), null);
  const a = stations.add(say(0, here('N0CALL'))), b = stations.add(say(0, here('N0TEST')));
  assert.notEqual(a, b);
});
test('a correction stays, an empty one starts again', () => {
  const stations = new Stations(), a = stations.add(say(0, here('N0CALL')));
  stations.rename(a, 'N0NAME');
  stations.add(say(0, here('N0CALL').replace('Lima Lima', 'Lima Mike')));
  assert.equal(a.call, 'N0NAME');
  stations.rename(a, '');
  assert.equal(a.call, '');
});
test('Morse stations are told apart by tone', () => {
  const stations = new Stations(), morse = (text, tone) => stations.add({ text, from: 'morse', morse: { tone } });
  const a = morse('GM ALL', 600), b = morse('UR RST 599', 750);
  assert.notEqual(a, b);
  assert.equal(morse('CQ DE N0CALL K', 605), a);
  assert.deepEqual([a.call, b.call], ['N0CALL', '']);
});

const line = (call, minute, more) => ({ at: new Date(2027, 0, 1, 12, minute), frequency: '145.500', from: 'en', station: { call, sure: true }, ...more });
const memory = (text = null) => ({ text, read() { return this.text; }, write(t) { this.text = t; } });

test('the logbook has one entry for each time and keeps it', () => {
  const store = memory(), book = new Logbook(store);
  const lines = [line('N0CALL', 0), line('N0TEST', 1), line('N0CALL', 5), line('', 6), line('N0CALL', 50), line('N0TEST', 52, { morse: {} })];
  const seen = (all) => all.map((e) => `${e.call} ${e.mode} ${e.lines}`);
  const expected = ['N0CALL voice 2', 'N0TEST voice 1', 'N0CALL voice 1', 'N0TEST morse 1'];
  assert.deepEqual(seen(book.update(lines)), expected);
  assert.deepEqual(seen(book.update(lines)), expected, 'reading it again changes nothing');
  const next = new Logbook(memory(store.text));
  assert.deepEqual(seen(next.update([])), expected);
  assert.deepEqual(next.calls, ['N0TEST', 'N0CALL']);
});
test('a renamed station is renamed in the logbook', () => {
  const book = new Logbook(memory()), one = line('N0CALL', 0);
  assert.equal(book.update([one])[0].call, 'N0CALL');
  one.station.call = 'N0TEST';
  assert.deepEqual(book.update([one]).map((e) => e.call), ['N0TEST']);
});
test('entries can be removed, from now and from earlier', () => {
  const book = new Logbook(memory()), early = [line('N0CALL', 0)], now = [line('N0CALL', 3), line('N0TEST', 4)];
  book.update(early); book.keep(early);
  assert.equal(book.update(now)[0].lines, 2);
  book.remove(book.update(now)[0]);
  assert.deepEqual(book.update(now).map((e) => e.call), ['N0TEST']);
  book.clear(now);
  assert.deepEqual(book.update(now), []);
});
test('a damaged logbook does not stop the app', () => {
  assert.deepEqual(new Logbook(memory('{broken')).update([]), []);
  assert.deepEqual(new Logbook(memory('{}')).update([]), []);
});
test('the CSV file opens safely in a spreadsheet', () => {
  const [entry] = join([{ call: 'N0CALL', unsure: true, from: Date.UTC(2027, 0, 1, 12), to: Date.UTC(2027, 0, 1, 12, 5), mhz: '=1+1', mode: 'morse', language: '', lines: 2 }]);
  const row = csv([entry]).split('\r\n')[1];
  assert.match(row, /^N0CALL\?,2027-01-01,\d\d:\d\d,\d\d:\d\d,2027-01-01 12:00,'=1\+1,CW,,2$/);
});
