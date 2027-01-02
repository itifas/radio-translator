# Privacy and internet

Your audio, the text and the translations stay on your computer. There is no account, no statistics and no advertising.

## When the app goes online

The app blocks its own internet connection. It opens it only for these two jobs, and only after you press the button:

| Job | Where it connects |
|---|---|
| Downloading the languages | GitHub, for the speech and voice models, and Google Cloud Storage, where Mozilla keeps the Firefox translation models |
| **Check for updates** and **Update now** | GitHub |

Like any download, these show your internet address to GitHub and Google. The app sends nothing else. When the job ends, the connection closes again.

Each language file and each update is compared with its published checksum before it is used.

## What is stored

- Your settings and the language files, in `%APPDATA%\Radio Translator`.
- The [logbook](logbook.md): call signs, times, frequencies and languages, on this computer only. **Delete logbook** empties it.
- The text of the lines, only when you press **Save text**, and only where you choose.

The app never saves sound. To know which lines belong to the same speaker, it compares the voices while it is open. What it learns about a voice is never written to disk, never sent anywhere, and is gone when you close the app. It does not know who a voice belongs to: a name appears only when somebody says a call sign, or when you write one.

In some countries the law also limits what you may write down about the stations you hear. Check the rules where you live.
