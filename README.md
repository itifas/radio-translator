# Radio Translator

[![Tests](https://github.com/itifas/radio-translator/actions/workflows/test.yml/badge.svg)](https://github.com/itifas/radio-translator/actions/workflows/test.yml)
[![Latest release](https://img.shields.io/github/v/release/itifas/radio-translator?include_prereleases&label=download)](https://github.com/itifas/radio-translator/releases)
[![MIT licence](https://img.shields.io/badge/licence-MIT-blue)](LICENSE)

Put your radio next to your computer and read what it says, in your own language.

It understands 25 spoken languages and Morse code. Everything runs on your computer: no account, no subscription, no cloud, and your audio never leaves it.

![The app after a Morse message and a Russian voice, translated into English](docs/images/simple.png)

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
| [Advanced view](docs/advanced.md) | You want squelch, SSB, recordings, the log or frequencies |
| [Problems and answers](docs/problems.md) | Something does not work |
| [Privacy and internet](docs/privacy.md) | You want to know when the app goes online |

## How it works

```mermaid
flowchart TD
    radio["Your radio"] -->|speaker| mic["Microphone"]
    radio -->|audio cable or USB| card["Sound card"]
    mic --> cut["Find the transmission<br/>automatic squelch"]
    card --> cut
    cut --> kind{"Morse or voice?"}
    kind -->|Morse| morse["Read the letters"]
    kind -->|voice| speech["Write down the words"]
    speech --> translate["Translate into your language"]
    morse --> screen["Your screen"]
    translate --> screen
```

Every step happens on your computer. The app only receives: it can never make your radio transmit.

## Simple and Advanced

**Simple** has one button and large letters. **Advanced** adds the controls an experienced operator expects. The colours follow your Windows theme.

| Light | Dark |
|---|---|
| ![Advanced view in light colours](docs/images/advanced.png) | ![Advanced view in dark colours](docs/images/dark.png) |

## Languages

It recognises these by itself: Bulgarian, Croatian, Czech, Danish, Dutch, English, Estonian, Finnish, French, German, Greek, Hungarian, Italian, Latvian, Lithuanian, Maltese (text only, no translation yet), Polish, Portuguese, Romanian, Russian, Slovak, Slovenian, Spanish, Swedish and Ukrainian.

The app itself speaks English and Greek.

## Known limits

- It has not been tested with a real radio yet. So far: a phone speaker next to a laptop microphone, recorded and computer-made voices, and added noise.
- English and Russian were understood well in those tests, Ukrainian well in moderate noise. The other languages had little or no testing.
- Greek uses a second, slower model. It is much better than the first one, but still makes mistakes, and a line can take several seconds to appear.
- Morse was read correctly from 8 to 35 words per minute. Very weak or uneven keying may not be.
- A translation can even say the opposite of what was said. The original words are always shown too.

## Please listen responsibly

Use it for amateur radio and for public broadcasts. In many countries it is illegal to listen to, record or share other people's private communications. Check the rules where you live. Never rely on automatic text for safety or in an emergency.

## Planned

- [x] First Windows version
- [x] Morse code, letters A to Z and numbers
- [x] Better Greek speech
- [x] Updates from inside the app
- [ ] Test with real radios, first the Baofeng UV-9R
- [ ] Phone version
- [ ] Read the frequency from radios that support CAT control
- [ ] More languages, such as Turkish, Arabic and Hebrew

## Built with

- Speech: [Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) by NVIDIA (CC BY 4.0), and [Whisper large-v3-turbo](https://huggingface.co/openai/whisper-large-v3-turbo) by OpenAI (MIT) for Greek, both through [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) (Apache 2.0)
- Translation: [Firefox Translations models](https://github.com/mozilla/firefox-translations-models) and [Bergamot](https://github.com/browsermt/bergamot-translator) (MPL 2.0)

Want to help or change the code? See [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

[MIT](LICENSE)
