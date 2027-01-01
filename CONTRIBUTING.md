# Contributing

Reports from real radios help the most. [Open an issue](https://github.com/itifas/radio-translator/issues) with your radio, how it is connected, the spoken language, and what the app wrote.

Please do not attach recordings of other people, and use the placeholder `N0CALL` instead of real call signs.

## Run it from the code

You need [Node.js](https://nodejs.org) 22 or newer.

```
npm install
npm start
npm test
```

| Folder | What is in it |
|---|---|
| `src/ui` | The screens, the squelch and the Morse reader |
| `src/engine` | Speech, language detection, translation and the model downloads |
| `src/main.cjs`, `src/updates.cjs` | The window, the offline rule and the updates |
| `test` | `npm test`, and `app.e2e.mjs`, which uses the real app |

`npm run catalog` updates the list of translation models, with a fixed checksum for each file.

## Publish a version

1. Change `version` in `package.json`.
2. Publish a release with the same number, such as `v0.2.0`. GitHub then builds the installer, tests it on Windows and adds it to the release. This takes about ten minutes.
3. The app offers the update as soon as the installer is there.
