# Radio Translator

Put your radio next to your computer and read what it says, in your own language.

Everything runs on your computer. There is no account, no subscription and no cloud, and your audio never leaves your machine.

> [!NOTE]
> This is an early test version for Windows 10 and 11. Expect mistakes, and please report what you find.

## What it does

1. It listens to your radio, through a microphone or a cable.
2. It works out which language it hears.
3. It writes down the words and shows the translation under them.
4. If it hears Morse code, it writes down the letters.

It only receives. It can never make your radio transmit.

## How you will use it

1. Download **Radio-Translator-Setup** from [Releases](https://github.com/itifas/radio-translator/releases) and open it. Windows may warn that the publisher is unknown, because the app is not signed yet: choose **More info**, then **Run anyway**.
2. Choose the language you want to read, and your radio. If your radio is not in the list, type its name.
3. Wait for the first download, about 1 GB (1.3 GB on disk). This happens once. After that the app works without internet.
4. Press **Listen**.

## Ways to connect your radio

| Way | What you need | Good for |
|---|---|---|
| Microphone | Nothing. Place the radio near the computer | Starting now, any radio |
| Audio cable | A cable from the radio's speaker or headphone output to a sound card | Less room noise |
| USB | A radio with its own USB audio, or an interface such as Digirig or SignaLink | HF stations |

A programming cable does not carry audio. It can read and write a radio's channels, but this app cannot listen through it.

## Simple and Advanced

**Simple** is what you see first: one button, and the translation in large letters.

**Advanced** adds:

- the audio input and a live level meter
- sensitivity (squelch), with presets for FM and SSB
- the spoken language, if you want to fix it yourself
- a note of the frequency on every line
- translating a recording, such as a WAV or MP3 file
- a voice filter against hum and hiss
- saving the log to a file

## Languages

The app recognises 25 languages by itself: Bulgarian, Croatian, Czech, Danish, Dutch, English, Estonian, Finnish, French, German, Greek, Hungarian, Italian, Latvian, Lithuanian, Maltese (text only, no translation yet), Polish, Portuguese, Romanian, Russian, Slovak, Slovenian, Spanish, Swedish and Ukrainian.

## Please listen responsibly

Use it for amateur radio and for public broadcasts. In many countries it is illegal to listen to, record or share other people's private communications. Check the rules where you live.

Automatic text has mistakes, and a translation can even say the opposite of what was said. Uncertain lines are marked, but not every mistake is. Never rely on it for safety or in an emergency.

## What we know so far

Tested with computer-made voices and added noise, not yet with a real radio. Russian, Ukrainian and English were understood well in moderate noise. Greek speech had many mistakes. It kept up easily on a 4-core processor, without a graphics card. Morse was read correctly from 8 to 35 words per minute, and in a first live test from a phone speaker to a laptop microphone.

## Planned

- [x] First Windows version
- [ ] Test with real radios: Baofeng UV-9R
- [x] Morse code, letters A to Z and numbers
- [ ] Phone version, with the phone's microphone or a sound card
- [ ] Read the frequency from radios that support CAT control
- [ ] More languages, such as Turkish, Arabic and Hebrew

## Built with

- Speech: [Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) by NVIDIA (CC BY 4.0), through [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) (Apache 2.0)
- Translation: [Firefox Translations models](https://github.com/mozilla/firefox-translations-models) and [Bergamot](https://github.com/browsermt/bergamot-translator) (MPL 2.0)

## For developers

```
npm install
npm start
npm test
```

`npm run catalog` updates the list of translation models, with a fixed hash for each file. Publishing a release, such as `v0.1.0`, builds the Windows installer, tests it on Windows and adds it to the release.

## Licence

[MIT](LICENSE)
