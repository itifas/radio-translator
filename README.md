[Български](docs/bg/README.md) | [Čeština](docs/cs/README.md) | [Dansk](docs/da/README.md) | [Deutsch](docs/de/README.md) | [Eesti](docs/et/README.md) | [Ελληνικά](docs/el/README.md) | **English** | [Español](docs/es/README.md) | [Français](docs/fr/README.md) | [Hrvatski](docs/hr/README.md) | [Italiano](docs/it/README.md) | [Latviešu](docs/lv/README.md) | [Lietuvių](docs/lt/README.md) | [Magyar](docs/hu/README.md) | [Nederlands](docs/nl/README.md) | [Polski](docs/pl/README.md) | [Português](docs/pt/README.md) | [Română](docs/ro/README.md) | [Русский](docs/ru/README.md) | [Slovenčina](docs/sk/README.md) | [Slovenščina](docs/sl/README.md) | [Suomi](docs/fi/README.md) | [Svenska](docs/sv/README.md) | [Українська](docs/uk/README.md)

# Radio Translator

[![Tests](https://github.com/itifas/radio-translator/actions/workflows/test.yml/badge.svg)](https://github.com/itifas/radio-translator/actions/workflows/test.yml)
[![Latest release](https://img.shields.io/github/v/release/itifas/radio-translator?include_prereleases&label=download)](https://github.com/itifas/radio-translator/releases)
[![MIT licence](https://img.shields.io/badge/licence-MIT-blue)](LICENSE)

Put your radio next to your computer and read what it says, in your own language.

It understands 25 spoken languages and Morse code, writes the call sign of each station next to its words, and keeps a logbook by itself. Everything runs on your computer: no account, no subscription, no cloud, and your audio never leaves it.

![The app after a Morse message and a German voice, translated into English. Each line has a call sign](docs/images/simple.png)

> [!NOTE]
> This is an early version for Windows 10 and 11. Expect mistakes, and please [report what you find](https://github.com/itifas/radio-translator/issues).

## Start in four steps

1. **Download** `Radio-Translator-Setup` from [Releases](https://github.com/itifas/radio-translator/releases) and open it. Windows may warn you, because the app is not signed yet: choose **More info**, then **Run anyway**.
2. **Choose** the language you want to read, and your radio. If your radio is not in the list, type its name.
3. **Wait** for the first download, about 1.5 GB. This happens once.
4. **Press Listen** and turn up your radio.

The [first steps guide](docs/first-steps.md) shows every screen.

## Guides

| Guide | Read it when |
|---|---|
| [First steps](docs/first-steps.md) | You are installing the app, or want to test it without a radio |
| [Connect your radio](docs/connect-your-radio.md) | You want cleaner sound than a microphone gives |
| [Call signs and logbook](docs/logbook.md) | You want to know who is speaking, or whom you heard |
| [Advanced view](docs/advanced.md) | You want squelch, SSB, recordings or frequencies |
| [Problems and answers](docs/problems.md) | Something does not work |
| [Privacy and internet](docs/privacy.md) | You want to know when the app goes online |

## How it works

![How it works: Your radio → Microphone / Sound card → Find the transmission → Morse or voice? → Read the letters / Write down the words, Translate into your language → Your screen](docs/images/how-it-works.svg)

Every step happens on your computer. The app only receives: it can never make your radio transmit.

## Simple and Advanced

**Simple** has one button and large letters. **Advanced** adds the controls an experienced operator expects. The colours follow your Windows theme.

| Light | Dark |
|---|---|
| ![Advanced view in light colours](docs/images/advanced.png) | ![Advanced view in dark colours](docs/images/dark.png) |

## Call signs and logbook

Each line begins with the call sign of the station, or **Station 1** until it says it. Then its earlier lines change too. Every station goes into the logbook, which you can save for Excel.

![The logbook](docs/images/logbook.png)

## Languages

It recognises these by itself: Bulgarian, Croatian, Czech, Danish, Dutch, English, Estonian, Finnish, French, German, Greek, Hungarian, Italian, Latvian, Lithuanian, Maltese (text only, no translation yet), Polish, Portuguese, Romanian, Russian, Slovak, Slovenian, Spanish, Swedish and Ukrainian.

You can read in any of them except Maltese, and the buttons of the app follow the language you choose.

This page and a short guide are also available in all 24 languages, from the list at the top. Except for English, the pages and the buttons are automatic translations that nobody who speaks the language has checked yet. The English text is the reference. [Tell us](https://github.com/itifas/radio-translator/issues/new/choose) when something is wrong.

## Known limits

- It has not been tested with a real radio yet. So far: a phone speaker next to a laptop microphone, recorded and computer-made voices, and added noise.
- English and Russian were understood well in those tests, Ukrainian well in moderate noise. The other languages had little or no testing.
- Greek uses a second model and needs a little more time. In recordings of people who read sentences aloud, about 1 word in 13 was wrong, and about 1 in 4 with a weak signal. Names are the hardest.
- Call signs were right in about 9 of 10 lines in a test with computer-made English conversations, and less often in other languages. A question mark shows most of the doubtful ones. [Details](docs/logbook.md#how-well-it-works)
- Morse was read correctly from 8 to 35 words per minute. Very weak or uneven keying may not be.
- A translation can even say the opposite of what was said. The original words are always shown too.

## Please listen responsibly

Use it for amateur radio and for public broadcasts. In many countries it is illegal to listen to, record or share other people's private communications. Check the rules where you live. Never rely on automatic text for safety or in an emergency.

## Planned

- [x] First Windows version
- [x] Morse code, letters A to Z and numbers
- [x] Better Greek speech
- [x] Updates from inside the app
- [x] The app in 24 languages
- [x] Call signs and a logbook that fills by itself
- [ ] Test with real radios, first the Baofeng UV-9R
- [ ] Phone version
- [ ] Read the frequency from radios that support CAT control
- [ ] More languages, such as Turkish, Arabic and Hebrew

## Suggestions

Everyone can help, and you do not need to write code:

- [Report a problem](https://github.com/itifas/radio-translator/issues/new?template=problem.yml)
- [Suggest an idea](https://github.com/itifas/radio-translator/issues/new?template=idea.yml)
- [Correct a translation](https://github.com/itifas/radio-translator/issues/new?template=translation.yml)
- Change the text or the code yourself and open a pull request: [CONTRIBUTING.md](CONTRIBUTING.md) explains how

[CHANGELOG.md](CHANGELOG.md) shows what each version brought.

## Built with

- Speech: [Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) by NVIDIA (CC BY 4.0), and [Cohere Transcribe 2.0 Nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano) by Cohere Labs (Apache 2.0) for Greek, both through [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) (Apache 2.0)
- Telling voices apart: [CAM++](https://github.com/modelscope/3D-Speaker) by 3D-Speaker (Apache 2.0)
- Translation: [Firefox Translations models](https://github.com/mozilla/firefox-translations-models) and [Bergamot](https://github.com/browsermt/bergamot-translator) (MPL 2.0)

## Licence

[MIT](LICENSE)
