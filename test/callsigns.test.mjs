import test from 'node:test';
import assert from 'node:assert/strict';
import { findCalls, hideCalls } from '../src/ui/callsigns.js';

// Only call signs that no country gives out: four letters after N0.
const calls = (text, language, known) => findCalls(text, language, known).map((one) => one.call);
const own = (text, language) => findCalls(text, language).find((one) => one.own)?.call;

test('finds a spelled call sign in several languages', () => {
  assert.equal(own('CQ CQ, this is November Zero Charlie Alpha Lima Lima, standing by.', 'en'), 'N0CALL');
  assert.equal(own('Εδώ Νοέμβριος μηδέν Τσάρλι Άλφα Λίμα Λίμα, καλησπέρα.', 'el'), 'N0CALL');
  assert.equal(own('Εδώ Νοβέμπερ μηδέν Τσάρλι Άλφα Λίμα Λίμα, καλησπέρα.', 'el'), 'N0CALL');
  assert.equal(own('Hier ist November null Tango Echo Sierra Tango. Guten Abend.', 'de'), 'N0TEST');
  assert.equal(own('Я Новембер ноль Танго Эхо Сьерра Танго, приём.', 'ru'), 'N0TEST');
  assert.equal(own('Aquí November cero Charlie Alfa Lima Lima.', 'es'), 'N0CALL');
});
test('finds it when the words are joined or bent', () => {
  assert.equal(own('This is Novemberzero Charly Alfa Lima, Lima. Good evening', 'en'), 'N0CALL');
});
test('finds a written call sign', () => {
  assert.deepEqual(calls('CQ CQ DE N0CALL N0CALL K', 'morse'), ['N0CALL', 'N0CALL']);
  assert.equal(own('CQ CQ DE N0CALL N0CALL K', 'morse'), 'N0CALL');
  assert.equal(own('N0TEST DE N0CALL = UR RST 599', 'morse'), 'N0CALL');
  assert.deepEqual(calls('CQ N0CALL/P K', 'morse'), ['N0CALL']);
});
test('knows who speaks and who is called', () => {
  const both = findCalls('N0TEST, this is N0CALL, good evening', 'en');
  assert.deepEqual(both.map((one) => [one.call, one.own]), [['N0TEST', false], ['N0CALL', true]]);
  assert.equal(own('N0TEST, N0CALL', 'en'), 'N0CALL');
  assert.equal(own('N0TEST, good evening and welcome', 'en'), undefined);
});
test('leaves ordinary words, numbers, antennas and radios alone', () => {
  for (const text of [
    'My locator is KM75AB and I run 100 W into a G5RV', 'My rig is an IC7300, a TS590SG and FT8 on an iPhone 5S',
    'The main local beer is number one. It is not a complex beer.', 'We are on 145.500 MHz FM in room 12B',
    'I have been calling for two or three hours in India, and my mike is fine',
  ]) assert.deepEqual(calls(text, 'en'), [], text);
});
test('recognises a known call sign that was heard badly', () => {
  assert.deepEqual(calls('Novemba sero, Charl Alphaline a Lim good morning', 'en', ['N0CALL', 'N0TEST']), ['N0CALL']);
  assert.deepEqual(calls('The weather is nice today, sunny and about twenty degrees', 'en', ['N0CALL', 'N0TEST']), []);
});
test('a call sign goes around the translator', () => {
  const { hidden, back } = hideCalls('N0TEST, this is November Zero Charlie Alpha Lima Lima. Good evening', 'en');
  assert.equal(hidden, '4817, this is 4826. Good evening');
  assert.equal(back('4817, εδώ 4826. Καλησπέρα'), 'N0TEST, εδώ N0CALL. Καλησπέρα');
  assert.equal(back('εδώ 4826. Καλησπέρα'), null, 'one was lost');
  assert.equal(hideCalls('Good evening to all', 'en').back, null);
});
