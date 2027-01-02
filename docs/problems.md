# Problems and answers

## Windows does not want to open the installer

The app is not signed yet, so Windows does not know it. Choose **More info**, then **Run anyway**. Download it only from [this project's Releases](https://github.com/itifas/radio-translator/releases).

## The download stopped

Check your internet connection and free disk space, then press the button again. It continues where it stopped.

## The app does not find a new version

After a release is published, GitHub needs about 15 minutes to build and test its installer. Until then the app cannot offer it. Try **Check for updates** again later.

## The app cannot use the microphone

In Windows, open **Settings**, **Privacy and security**, **Microphone**, and allow desktop apps to use it.

## The bars move, but no text appears

- Wait until the speaker pauses. Text comes after each transmission, not during it.
- Raise **Sensitivity** in the [Advanced view](advanced.md).
- Plain noise gives no text. That is on purpose.

## The text is wrong

- Move the radio closer, or use [a cable](connect-your-radio.md).
- Lines marked **Weak signal, may be wrong** are guesses.
- Names, call signs and numbers are the hardest. Check them by ear.

## The call sign is wrong or missing

Press it, or **Station 1** in its place, and write the right one. [Call signs and logbook](logbook.md) explains how the app finds them.

## It is slow

The first line takes longer, because the app is loading. Greek needs more work than the other languages. Closing other programs helps.

## Remove the app

Uninstall it from **Settings**, **Apps** in Windows. To remove the language files too, delete the folder `%APPDATA%\Radio Translator`.

## Something else

[Open an issue](https://github.com/itifas/radio-translator/issues) and say which version you have (see **Settings**), which radio, and what you expected. Please do not attach recordings of other people.
