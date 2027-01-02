[Български](../bg/README.md) | [Čeština](../cs/README.md) | **Dansk** | [Deutsch](../de/README.md) | [Eesti](../et/README.md) | [Ελληνικά](../el/README.md) | [English](../../README.md) | [Español](../es/README.md) | [Français](../fr/README.md) | [Hrvatski](../hr/README.md) | [Italiano](../it/README.md) | [Latviešu](../lv/README.md) | [Lietuvių](../lt/README.md) | [Magyar](../hu/README.md) | [Nederlands](../nl/README.md) | [Polski](../pl/README.md) | [Português](../pt/README.md) | [Română](../ro/README.md) | [Русский](../ru/README.md) | [Slovenčina](../sk/README.md) | [Slovenščina](../sl/README.md) | [Suomi](../fi/README.md) | [Svenska](../sv/README.md) | [Українська](../uk/README.md)

# Radio Translator

Stil din radio ved siden af computeren og læs, hvad den siger, på dit eget sprog.

Appen forstår 25 talte sprog og morsekode. Alt kører på din computer: ingen konto, ingen sky, og lyden forlader den aldrig.

![Din skærm](images/simple.webp)

> [!NOTE]
> Dette er en tidlig version til Windows 10 og 11. Regn med fejl, og [fortæl os, hvad du finder](https://github.com/itifas/radio-translator/issues).
>
> Ingen, der taler sproget, har kontrolleret oversættelsen endnu. Den [engelske tekst](../../README.md) gælder, og rettelser er [velkomne](https://github.com/itifas/radio-translator/issues).

## Kom i gang i fire trin

1. **Hent** `Radio-Translator-Setup` fra [Releases](https://github.com/itifas/radio-translator/releases), og åbn filen. Windows advarer måske, fordi appen ikke er signeret endnu: vælg **Flere oplysninger** og derefter **Kør alligevel**.
2. **Vælg** det sprog, du vil læse på, og din radio. Hvis den ikke er på listen, skriver du dens navn.
3. **Vent** på den første hentning, cirka 1,5 GB. Det sker kun én gang.
4. Tryk på **Lyt**, og skru op for radioen.

[Vejledningen](guide.md) forklarer hver skærm.

## Kaldesignaler og logbog

Hver linje begynder med stationens kaldesignal, eller med **Station 1**, så længe appen ikke har hørt det. Når stationen siger det, ændres dens tidligere linjer også.

**Logbog** samler selv stationerne, med tid og frekvens, og beholder dem, til du sletter dem. **Gem logbog** laver en fil til Excel.

## Sådan virker det

![Sådan virker det: Din radio → Mikrofon / Lydkort → Find udsendelsen → Morse eller stemme? → Læs bogstaverne / Skriv ordene ned, Oversæt til dit sprog → Din skærm](images/how-it-works.svg)

Hvert trin sker på din computer. Appen modtager kun: den kan aldrig få din radio til at sende.

## Kendte begrænsninger

- Den er endnu ikke testet med en rigtig radio, kun med en telefonhøjttaler, optagelser og computerstemmer.
- Engelsk og russisk virkede godt i de test. De fleste andre sprog er testet lidt eller slet ikke.
- Græsk bruger en anden, langsommere model. Den laver stadig fejl.
- En oversættelse kan endda sige det modsatte af det, der blev sagt. De oprindelige ord vises altid.

## Lyt ansvarligt

Brug appen til amatørradio og offentlige udsendelser. I mange lande er det ulovligt at aflytte, optage eller dele andres private kommunikation. Undersøg reglerne, hvor du bor, og stol aldrig på automatisk tekst i en nødsituation.

Planer, kilder, licens og noter til udviklere findes i den [engelske README](../../README.md).
