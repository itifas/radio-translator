[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | **Deutsch** | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Anleitung

[Radio Translator](README.md)

## Installieren

Du brauchst Windows 10 oder 11, ein Mikrofon, etwa 4 GB freien Speicherplatz während des ersten Downloads und am besten 8 GB Arbeitsspeicher.

Wähle deine Sprache und dein Funkgerät. Für ein Hand- oder Mobilfunkgerät, das nicht in der Liste steht, wähle **FM handheld or mobile**, für eine Kurzwellenstation **HF with SSB**.

Der erste Download bringt alle Sprachen auf einmal. Bricht die Verbindung ab, drücke die Taste noch einmal: Es geht dort weiter, wo es aufgehört hat.

## Zuhören

1. Stell das Funkgerät nah an das Mikrofon und dreh es lauter.
2. Drücke **Listen**. Fragt Windows nach dem Mikrofon, erlaube es.
3. Wenn jemand aufhört zu sprechen, erscheinen die Worte und in großer Schrift die Übersetzung. Morsezeichen erscheinen als Buchstaben.

Kein Funkgerät zur Hand? Spiele neben dem Computer eine Sprach- oder Morseaufnahme vom Handy ab.

## Funkgerät anschließen

- **Mikrofon:** Du musst nichts kaufen. Halte den Lautsprecher ein bis zwei Handbreit entfernt, laut, aber nicht verzerrt.
- **Audiokabel:** vom Lautsprecher- oder Kopfhörerausgang des Funkgeräts zum Line-Eingang einer Soundkarte. Dreh die Lautstärke vor dem Anschließen ganz herunter und dann langsam auf. Wähle die Karte unter **Sound from**.
- **USB:** ein Funkgerät mit eigenem USB-Audio oder ein Interface wie Digirig oder SignaLink.
- **Programmierkabel:** Es überträgt keinen Ton, die App kann darüber also nicht zuhören.

## Erweiterte Ansicht

![Erweiterte Ansicht](images/advanced.webp)

Die App selbst gibt es auf Englisch und Griechisch, deshalb stehen die Namen hier auf Englisch.

- **Sound from**: das Mikrofon oder die Soundkarte, der die App zuhört
- **Radio type**: passt die automatische Rauschsperre an FM oder SSB an
- **Sensitivity**: höher erfasst leisere Sprache, aber auch mehr Rauschen
- **Voice filter**: entfernt Brummen und Rauschen außerhalb der Stimme
- **Spoken language**: automatisch, oder die Sprache, die du erwartest. Wähle Griechisch, wenn du nur Griechisch hörst
- **Frequency (MHz)**: steht neben jeder neuen Zeile
- **Translate a recording**: öffnet eine Tondatei, zum Beispiel WAV oder MP3
- **Save log**: speichert alle Zeilen in einer Textdatei
- **Clear lines**: leert den Bildschirm

## Probleme

- **Das Mikrofon funktioniert nicht:** Erlaube Desktop-Apps in den Windows-Einstellungen unter Datenschutz den Zugriff auf das Mikrofon.
- **Es erscheint kein Text:** Warte, bis eine Sprechpause kommt, und erhöhe dann **Sensitivity**. Reines Rauschen ergibt keinen Text.
- **Der Text ist falsch:** Stell das Funkgerät näher oder nimm ein Kabel. Prüfe Namen, Rufzeichen und Zahlen mit dem Ohr.
- **Es ist langsam:** Die erste Zeile dauert länger, und Griechisch braucht mehr Rechenarbeit. Schließe andere Programme.
- **Der Download ist stehen geblieben:** Prüfe Internet und freien Speicherplatz und drücke die Taste noch einmal.

## Datenschutz und Internet

Ton, Text und Übersetzungen bleiben auf deinem Computer. Die App sperrt ihre eigene Internetverbindung und öffnet sie nur, um die Sprachen herunterzuladen und, wenn du unter **Settings** auf **Check for updates** drückst, nach einer neueren Version zu suchen.

Die App speichert niemals Ton. Text speichert sie nur, wenn du **Save log** drückst.

Um alles zu entfernen, deinstalliere die App und lösche den Ordner `%APPDATA%\Radio Translator`.
