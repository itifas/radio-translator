[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | **Deutsch** | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Anleitung

[Radio Translator](README.md)

## Installieren

Du brauchst Windows 10 oder 11, ein Mikrofon, etwa 4 GB freien Speicherplatz während des ersten Downloads und am besten 8 GB Arbeitsspeicher.

Wähle deine Sprache und dein Funkgerät. Für ein Hand- oder Mobilfunkgerät, das nicht in der Liste steht, wähle **FM, Hand oder Mobil**, für eine Kurzwellenstation **HF mit SSB**.

Der erste Download bringt alle Sprachen auf einmal. Bricht die Verbindung ab, drücke die Taste noch einmal: Es geht dort weiter, wo es aufgehört hat.

## Zuhören

1. Stell das Funkgerät nah an das Mikrofon und dreh es lauter.
2. Drücke **Zuhören**. Fragt Windows nach dem Mikrofon, erlaube es.
3. Wenn jemand aufhört zu sprechen, erscheinen die Worte und in großer Schrift die Übersetzung. Morsezeichen erscheinen als Buchstaben.

Kein Funkgerät zur Hand? Spiele neben dem Computer eine Sprach- oder Morseaufnahme vom Handy ab.

## Funkgerät anschließen

- **Mikrofon:** Du musst nichts kaufen. Halte den Lautsprecher ein bis zwei Handbreit entfernt, laut, aber nicht verzerrt.
- **Audiokabel:** vom Lautsprecher- oder Kopfhörerausgang des Funkgeräts zum Line-Eingang einer Soundkarte. Dreh die Lautstärke vor dem Anschließen ganz herunter und dann langsam auf. Wähle die Karte unter **Ton von**.
- **USB:** ein Funkgerät mit eigenem USB-Audio oder ein Interface wie Digirig oder SignaLink.
- **Programmierkabel:** Es überträgt keinen Ton, die App kann darüber also nicht zuhören.

## Rufzeichen und Logbuch

Jede Zeile beginnt mit dem Rufzeichen der Station, oder mit **Station 1**, solange die App es nicht gehört hat. Sobald die Station es nennt, ändern sich auch ihre früheren Zeilen. Ein Fragezeichen heißt, dass die App nicht sicher ist. Drücke auf ein Rufzeichen, um es zu korrigieren.

Das **Logbuch** sammelt die Stationen von selbst, mit Uhrzeit und Frequenz, und behält sie, bis du sie löschst. **Logbuch speichern** erstellt eine Datei für Excel.

## Erweiterte Ansicht

![Erweiterte Ansicht](images/advanced.webp)

- **Ton von**: das Mikrofon oder die Soundkarte, der die App zuhört
- **Art des Funkgeräts**: passt die automatische Rauschsperre an FM oder SSB an
- **Empfindlichkeit**: höher erfasst leisere Sprache, aber auch mehr Rauschen
- **Sprachfilter**: entfernt Brummen und Rauschen außerhalb der Stimme
- **Gesprochene Sprache**: automatisch, oder die Sprache, die du erwartest. Wähle Griechisch, wenn du nur Griechisch hörst
- **Frequenz (MHz)**: steht neben jeder neuen Zeile
- **Aufnahme übersetzen**: öffnet eine Tondatei, zum Beispiel WAV oder MP3
- **Text speichern**: speichert alle Zeilen in einer Textdatei
- **Zeilen löschen**: leert den Bildschirm

## Probleme

- **Das Mikrofon funktioniert nicht:** Erlaube Desktop-Apps in den Windows-Einstellungen unter Datenschutz den Zugriff auf das Mikrofon.
- **Es erscheint kein Text:** Warte, bis eine Sprechpause kommt, und erhöhe dann **Empfindlichkeit**. Reines Rauschen ergibt keinen Text.
- **Der Text ist falsch:** Stell das Funkgerät näher oder nimm ein Kabel. Prüfe Namen, Rufzeichen und Zahlen mit dem Ohr.
- **Es ist langsam:** Die erste Zeile dauert länger, und Griechisch braucht mehr Rechenarbeit. Schließe andere Programme.
- **Der Download ist stehen geblieben:** Prüfe Internet und freien Speicherplatz und drücke die Taste noch einmal.

## Datenschutz und Internet

Ton, Text und Übersetzungen bleiben auf deinem Computer. Die App sperrt ihre eigene Internetverbindung und öffnet sie nur, um die Sprachen herunterzuladen und, wenn du unter **Einstellungen** auf **Nach Updates suchen** drückst, nach einer neueren Version zu suchen.

Die App speichert niemals Ton. Text speichert sie nur, wenn du **Text speichern** drückst. Nur das Logbuch wird von selbst gespeichert, auf diesem Computer, bis du es löschst.

Um alles zu entfernen, deinstalliere die App und lösche den Ordner `%APPDATA%\Radio Translator`.
