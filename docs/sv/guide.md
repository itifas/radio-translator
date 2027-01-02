[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | **Svenska** | [Українська](../uk/guide.md)

# Guide

[Radio Translator](README.md)

## Installera

Du behöver Windows 10 eller 11, en mikrofon, ungefär 4 GB ledigt diskutrymme under den första nedladdningen och helst 8 GB minne.

Välj språk och radio. För en handhållen radio eller bilradio som inte finns i listan väljer du **FM, handhållen eller mobil**, för en kortvågsstation **HF med SSB**.

Den första nedladdningen hämtar alla språk på en gång. Om anslutningen bryts trycker du på knappen igen: den fortsätter där den slutade.

## Lyssna

1. Ställ radion nära mikrofonen och höj volymen.
2. Tryck på **Lyssna**. Om Windows frågar om mikrofonen, tillåt den.
3. När någon slutar tala visas orden, med översättningen i stora bokstäver. Morse visas som bokstäver.

Ingen radio till hands? Spela upp en inspelning av en röst eller av morse från telefonen, bredvid datorn.

## Anslut din radio

- **Mikrofon:** inget att köpa. Håll högtalaren en eller två handsbredder bort, högt men utan distorsion.
- **Ljudkabel:** från radions högtalar- eller hörlursutgång till linjeingången på ett ljudkort. Sänk volymen helt innan du ansluter och höj den sedan långsamt. Välj kortet under **Ljud från**.
- **USB:** en radio med eget USB-ljud, eller ett gränssnitt som Digirig eller SignaLink.
- **Programmeringskabel:** den överför inget ljud, så appen kan inte lyssna genom den.

## Anropssignaler och loggbok

Varje rad börjar med stationens anropssignal, eller med **Station 1** så länge appen inte har hört den. När stationen säger den ändras även dess tidigare rader. Ett frågetecken betyder att appen inte är säker. Tryck på en anropssignal för att rätta den.

**Loggbok** samlar stationerna av sig själv, med tid och frekvens, och behåller dem tills du raderar dem. **Spara loggbok** skapar en fil för Excel.

## Avancerad vy

![Avancerad vy](images/advanced.webp)

- **Ljud från**: mikrofonen eller ljudkortet som appen lyssnar på
- **Typ av radio**: anpassar den automatiska brusspärren till FM eller SSB
- **Känslighet**: högre fångar svagare tal, men också mer brus
- **Röstfilter**: tar bort brum och väsande utanför rösten
- **Talat språk**: automatiskt, eller språket du väntar dig. Välj grekiska om du bara kommer att höra grekiska
- **Frekvens (MHz)**: skrivs bredvid varje ny rad
- **Översätt en inspelning**: öppnar en ljudfil, till exempel WAV eller MP3
- **Spara text**: sparar alla rader i en textfil
- **Rensa rader**: tömmer skärmen

## Problem

- **Mikrofonen fungerar inte:** tillåt skrivbordsappar att använda mikrofonen i Windows inställningar, under sekretess.
- **Ingen text visas:** vänta på en paus och höj sedan **Känslighet**. Enbart brus ger ingen text.
- **Texten är fel:** flytta radion närmare eller använd en kabel. Kontrollera namn, anropssignaler och siffror med örat.
- **Det går långsamt:** den första raden tar längre tid, och grekiska kräver mer arbete. Stäng andra program.
- **Nedladdningen stannade:** kontrollera internet och ledigt diskutrymme och tryck på knappen igen.

## Integritet och internet

Ljud, text och översättningar stannar på din dator. Appen spärrar sin egen internetanslutning och öppnar den bara för att ladda ner språken och, när du trycker på **Sök efter uppdateringar** i **Inställningar**, för att leta efter en nyare version.

Appen sparar aldrig ljud. Den sparar text bara när du trycker på **Spara text**. Bara loggboken sparas av sig själv, på den här datorn, tills du raderar den.

För att ta bort allt avinstallerar du appen och raderar mappen `%APPDATA%\Radio Translator`.
