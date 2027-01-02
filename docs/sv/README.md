[Български](../bg/README.md) | [Čeština](../cs/README.md) | [Dansk](../da/README.md) | [Deutsch](../de/README.md) | [Eesti](../et/README.md) | [Ελληνικά](../el/README.md) | [English](../../README.md) | [Español](../es/README.md) | [Français](../fr/README.md) | [Hrvatski](../hr/README.md) | [Italiano](../it/README.md) | [Latviešu](../lv/README.md) | [Lietuvių](../lt/README.md) | [Magyar](../hu/README.md) | [Nederlands](../nl/README.md) | [Polski](../pl/README.md) | [Português](../pt/README.md) | [Română](../ro/README.md) | [Русский](../ru/README.md) | [Slovenčina](../sk/README.md) | [Slovenščina](../sl/README.md) | [Suomi](../fi/README.md) | **Svenska** | [Українська](../uk/README.md)

# Radio Translator

Ställ radion bredvid datorn och läs vad den säger, på ditt eget språk.

Appen förstår 25 talade språk och morsekod. Allt körs på din dator: inget konto, inget moln, och ljudet lämnar den aldrig.

![Din skärm](images/simple.webp)

> [!NOTE]
> Det här är en tidig version för Windows 10 och 11. Räkna med fel och [berätta vad du hittar](https://github.com/itifas/radio-translator/issues).
>
> Ingen som talar språket har granskat översättningen ännu. Den [engelska texten](../../README.md) gäller, och rättelser är [välkomna](https://github.com/itifas/radio-translator/issues).

## Kom igång i fyra steg

1. **Ladda ner** `Radio-Translator-Setup` från [Releases](https://github.com/itifas/radio-translator/releases) och öppna filen. Windows kan varna, eftersom appen inte är signerad ännu: välj **Mer information** och sedan **Kör ändå**.
2. **Välj** språket du vill läsa på och din radio. Om den inte finns i listan skriver du dess namn.
3. **Vänta** på den första nedladdningen, ungefär 1,5 GB. Det sker bara en gång.
4. Tryck på **Lyssna** och höj volymen på radion.

[Guiden](guide.md) förklarar varje skärm.

## Anropssignaler och loggbok

Varje rad börjar med stationens anropssignal, eller med **Station 1** så länge appen inte har hört den. När stationen säger den ändras även dess tidigare rader.

**Loggbok** samlar stationerna av sig själv, med tid och frekvens, och behåller dem tills du raderar dem. **Spara loggbok** skapar en fil för Excel.

## Så fungerar det

![Så fungerar det: Din radio → Mikrofon / Ljudkort → Hitta sändningen → Morse eller röst? → Läs bokstäverna / Skriv ner orden, Översätt till ditt språk → Din skärm](images/how-it-works.svg)

Varje steg sker på din dator. Appen tar bara emot: den kan aldrig få din radio att sända.

## Kända begränsningar

- Den har inte testats med en riktig radio ännu, bara med en telefonhögtalare, inspelningar och datorröster.
- Engelska och ryska fungerade bra i de testerna. De flesta andra språk har testats lite eller inte alls.
- Grekiska använder en andra, långsammare modell. Den gör fortfarande fel.
- En översättning kan till och med säga motsatsen till det som sades. De ursprungliga orden visas alltid.

## Lyssna ansvarsfullt

Använd appen för amatörradio och offentliga sändningar. I många länder är det olagligt att avlyssna, spela in eller dela andras privata kommunikation. Kontrollera reglerna där du bor och lita aldrig på automatisk text i en nödsituation.

Planer, källor, licens och information för utvecklare finns i den [engelska README-filen](../../README.md).
