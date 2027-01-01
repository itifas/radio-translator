[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | **Dansk** | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Vejledning

[Radio Translator](README.md)

## Installér

Du skal bruge Windows 10 eller 11, en mikrofon, cirka 4 GB ledig diskplads under den første hentning og helst 8 GB hukommelse.

Vælg sprog og radio. Til en håndholdt radio eller bilradio, der ikke er på listen, vælger du **FM handheld or mobile**, til en kortbølgestation **HF with SSB**.

Den første hentning henter alle sprog på én gang. Hvis forbindelsen ryger, trykker du på knappen igen: den fortsætter, hvor den slap.

## Lyt

1. Stil radioen tæt på mikrofonen, og skru op.
2. Tryk på **Listen**. Hvis Windows spørger om mikrofonen, så tillad den.
3. Når nogen holder op med at tale, vises ordene med oversættelsen i store bogstaver. Morse vises som bogstaver.

Ingen radio ved hånden? Afspil en optagelse af en stemme eller af morse fra telefonen ved siden af computeren.

## Tilslut din radio

- **Mikrofon:** intet at købe. Hold højttaleren en eller to håndsbredder væk, højt men uden forvrængning.
- **Lydkabel:** fra radioens højttaler- eller hovedtelefonudgang til linjeindgangen på et lydkort. Skru helt ned, før du tilslutter, og skru derefter langsomt op. Vælg kortet under **Sound from**.
- **USB:** en radio med egen USB-lyd eller et interface som Digirig eller SignaLink.
- **Programmeringskabel:** det overfører ikke lyd, så appen kan ikke lytte gennem det.

## Avanceret visning

![Avanceret visning](images/advanced.webp)

Selve appen er på engelsk og græsk, derfor står navnene nedenfor på engelsk.

- **Sound from**: den mikrofon eller det lydkort, der lyttes til
- **Radio type**: tilpasser den automatiske squelch til FM eller SSB
- **Sensitivity**: højere fanger svagere tale, men også mere støj
- **Voice filter**: fjerner brum og susen uden for stemmen
- **Spoken language**: automatisk, eller det sprog du venter. Vælg græsk, hvis du kun vil høre græsk
- **Frequency (MHz)**: skrives ved siden af hver ny linje
- **Translate a recording**: åbner en lydfil, for eksempel WAV eller MP3
- **Save log**: gemmer alle linjer i en tekstfil
- **Clear lines**: tømmer skærmen

## Problemer

- **Mikrofonen virker ikke:** tillad skrivebordsapps at bruge mikrofonen i Windows-indstillingerne under privatliv.
- **Der kommer ingen tekst:** vent på en pause, og sæt derefter **Sensitivity** højere. Ren støj giver ingen tekst.
- **Teksten er forkert:** flyt radioen tættere på, eller brug et kabel. Kontrollér navne, kaldesignaler og tal med øret.
- **Det går langsomt:** den første linje tager længere tid, og græsk kræver mere arbejde. Luk andre programmer.
- **Hentningen stoppede:** kontrollér internet og ledig diskplads, og tryk på knappen igen.

## Privatliv og internet

Lyd, tekst og oversættelser bliver på din computer. Appen spærrer sin egen internetforbindelse og åbner den kun for at hente sprogene og, når du trykker på **Check for updates** i **Settings**, for at lede efter en nyere version.

Appen gemmer aldrig lyd. Den gemmer kun tekst, når du trykker på **Save log**.

For at fjerne alt afinstallerer du appen og sletter mappen `%APPDATA%\Radio Translator`.
