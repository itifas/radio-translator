# Changelog

Every version is also on the [Releases page](https://github.com/itifas/radio-translator/releases), with its installer.

Versions that start with 0 are early ones. Version 1.0 comes after tests with real radios.

## Next version

- **Check for updates** says when a new version is still being prepared, instead of "You have the newest version".

## 0.4.0, 2027-01-02

- Every line shows the call sign of the station that speaks, from voice and from Morse. Until it says one, it is **Station 1**, **Station 2** and so on. When it does, its earlier lines change too.
- A question mark shows that a call sign is not certain. Press it to correct it, for one line or for the whole station.
- A **logbook** that fills by itself, with time, frequency and language. It stays on your computer, and you can save it for Excel.
- A spelled call sign stays a call sign in the translation. Before, "November zero" became the month of November.
- The app downloads one more small file once, 28 MB, to tell voices apart.

Known limits: tested with computer-made voices, not with a real radio. In English, about 9 of 10 lines got the right call sign. Other languages do less well.

## 0.3.0, 2027-01-01

- The app itself now speaks 24 languages. Its buttons and messages follow the language you choose to read in.
- Much better and faster spoken Greek, with a new second speech model. If you had version 0.2, the app downloads it once, about 520 MB, and removes the old one.
- Short pieces of speech are no longer mistaken for Morse.
- Long radio names and long words fit, also in a small window or enlarged to 200%.
- The guides show the app in their own language.

Except for English, the texts are automatic translations that nobody who speaks the language has checked yet.

## 0.2.0, 2027-01-01

- Better spoken Greek, with a second speech model that starts by itself. The first start downloads about 560 MB more.
- Settings with **Check for updates**. The app blocks its own internet connection the rest of the time.
- A Morse message stays on one line, and lines with only "uh" are left out.
- Guides for first steps, connecting a radio, the Advanced view, problems and privacy.
- README and a short guide in 24 languages. Except for the English text, these are automatic translations that nobody who speaks the language has checked yet.

Known limits: not tested with a real radio, and most languages had little or no testing. Greek can still be wrong, and its lines take several seconds.

## 0.1.0, 2027-01-01

- First version for Windows 10 and 11.
- Listens through a microphone or sound card, recognises 25 languages and translates them on your computer.
- Reads Morse code.
- Simple and Advanced views, in English and Greek.

Known problem: spoken Greek is often wrong, and can come out as English words.
