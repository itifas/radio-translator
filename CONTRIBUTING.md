# Contributing

Everyone is welcome to suggest something, in any language.

| You want to | Use |
|---|---|
| Report a problem or wrong text | [Problem form](https://github.com/itifas/radio-translator/issues/new?template=problem.yml) |
| Suggest an idea | [Idea form](https://github.com/itifas/radio-translator/issues/new?template=idea.yml) |
| Correct a translation | [Translation form](https://github.com/itifas/radio-translator/issues/new?template=translation.yml) |
| Change the text or code yourself | A pull request from your own fork |

Reports from real radios help the most. Please do not attach recordings of other people, and use the placeholder `N0CALL` instead of real call signs.

A pull request is a suggestion too: nothing changes here until the owner of the repository has read and accepted it. Keep each one to a single change. For a larger change, open an idea first.

The guides in other languages are in `docs`, one folder for each language, such as `docs/el`. The buttons and messages of the app are in `src/ui/texts`, one file for each language. The English text is the reference.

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

1. Change `version` in `package.json` and add the version to `CHANGELOG.md`.
2. Publish a release with the same number, such as `v0.2.0`. GitHub then builds the installer, tests it on Windows and adds it to the release. This takes about ten minutes.
3. The app offers the update as soon as the installer is there.
