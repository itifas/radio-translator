[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | **Svenska** | [Українська](../uk/guide.md)

# Guide

[Radio Translator](README.md)

## Installera

Du behöver Windows 10 eller 11, en mikrofon, ungefär 4 GB ledigt diskutrymme under den första nedladdningen och helst 8 GB minne.

Välj språk och radio. För en handhållen radio eller bilradio som inte finns i listan väljer du **FM handheld or mobile**, för en kortvågsstation **HF with SSB**.

Den första nedladdningen hämtar alla språk på en gång. Om anslutningen bryts trycker du på knappen igen: den fortsätter där den slutade.

## Lyssna

1. Ställ radion nära mikrofonen och höj volymen.
2. Tryck på **Listen**. Om Windows frågar om mikrofonen, tillåt den.
3. När någon slutar tala visas orden, med översättningen i stora bokstäver. Morse visas som bokstäver.

Ingen radio till hands? Spela upp en inspelning av en röst eller av morse från telefonen, bredvid datorn.

## Anslut din radio

- **Mikrofon:** inget att köpa. Håll högtalaren en eller två handsbredder bort, högt men utan distorsion.
- **Ljudkabel:** från radions högtalar- eller hörlursutgång till linjeingången på ett ljudkort. Sänk volymen helt innan du ansluter och höj den sedan långsamt. Välj kortet under **Sound from**.
- **USB:** en radio med eget USB-ljud, eller ett gränssnitt som Digirig eller SignaLink.
- **Programmeringskabel:** den överför inget ljud, så appen kan inte lyssna genom den.

## Avancerad vy

![Avancerad vy](images/advanced.webp)

Själva appen finns på engelska och grekiska, därför står namnen nedan på engelska.

- **Sound from**: mikrofonen eller ljudkortet som appen lyssnar på
- **Radio type**: anpassar den automatiska brusspärren till FM eller SSB
- **Sensitivity**: högre fångar svagare tal, men också mer brus
- **Voice filter**: tar bort brum och väsande utanför rösten
- **Spoken language**: automatiskt, eller språket du väntar dig. Välj grekiska om du bara kommer att höra grekiska
- **Frequency (MHz)**: skrivs bredvid varje ny rad
- **Translate a recording**: öppnar en ljudfil, till exempel WAV eller MP3
- **Save log**: sparar alla rader i en textfil
- **Clear lines**: tömmer skärmen

## Problem

- **Mikrofonen fungerar inte:** tillåt skrivbordsappar att använda mikrofonen i Windows inställningar, under sekretess.
- **Ingen text visas:** vänta på en paus och höj sedan **Sensitivity**. Enbart brus ger ingen text.
- **Texten är fel:** flytta radion närmare eller använd en kabel. Kontrollera namn, anropssignaler och siffror med örat.
- **Det går långsamt:** den första raden tar längre tid, och grekiska kräver mer arbete. Stäng andra program.
- **Nedladdningen stannade:** kontrollera internet och ledigt diskutrymme och tryck på knappen igen.

## Integritet och internet

Ljud, text och översättningar stannar på din dator. Appen spärrar sin egen internetanslutning och öppnar den bara för att ladda ner språken och, när du trycker på **Check for updates** i **Settings**, för att leta efter en nyare version.

Appen sparar aldrig ljud. Den sparar text bara när du trycker på **Save log**.

För att ta bort allt avinstallerar du appen och raderar mappen `%APPDATA%\Radio Translator`.
