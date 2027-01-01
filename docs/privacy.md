# Privacy and internet

Your audio, the text and the translations stay on your computer. There is no account, no statistics and no advertising.

## When the app goes online

The app blocks its own internet connection. It opens it only for these two jobs, and only after you press the button:

| Job | Where it connects |
|---|---|
| Downloading the languages | GitHub, for the speech models, and Google Cloud Storage, where Mozilla keeps the Firefox translation models |
| **Check for updates** and **Update now** | GitHub |

Like any download, these show your internet address to GitHub and Google. The app sends nothing else. When the job ends, the connection closes again.

Each language file and each update is compared with its published checksum before it is used.

## What is stored

- Your settings and the language files, in `%APPDATA%\Radio Translator`.
- A log, only when you press **Save log**, and only where you choose.

The app never saves sound.
