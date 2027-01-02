[Български](../bg/README.md) | [Čeština](../cs/README.md) | [Dansk](../da/README.md) | [Deutsch](../de/README.md) | [Eesti](../et/README.md) | [Ελληνικά](../el/README.md) | [English](../../README.md) | [Español](../es/README.md) | [Français](../fr/README.md) | [Hrvatski](../hr/README.md) | [Italiano](../it/README.md) | [Latviešu](../lv/README.md) | [Lietuvių](../lt/README.md) | [Magyar](../hu/README.md) | [Nederlands](../nl/README.md) | [Polski](../pl/README.md) | [Português](../pt/README.md) | [Română](../ro/README.md) | [Русский](../ru/README.md) | [Slovenčina](../sk/README.md) | **Slovenščina** | [Suomi](../fi/README.md) | [Svenska](../sv/README.md) | [Українська](../uk/README.md)

# Radio Translator

Postavite radio poleg računalnika in v svojem jeziku berite, kaj pravi.

Aplikacija razume 25 govorjenih jezikov in Morsejevo abecedo. Vse deluje na vašem računalniku: brez računa, brez oblaka, zvok pa ga nikoli ne zapusti.

![Vaš zaslon](images/simple.webp)

> [!NOTE]
> To je zgodnja različica za Windows 10 in 11. Pričakujte napake in [sporočite, kaj ste našli](https://github.com/itifas/radio-translator/issues).
>
> Tega prevoda še ni pregledal nihče, ki govori ta jezik. Velja [angleško besedilo](../../README.md), popravki pa so [dobrodošli](https://github.com/itifas/radio-translator/issues).

## Začnite v štirih korakih

1. **Prenesite** `Radio-Translator-Setup` s strani [Releases](https://github.com/itifas/radio-translator/releases) in ga odprite. Windows vas lahko opozori, ker aplikacija še ni podpisana: izberite **Več informacij** in nato **Vseeno zaženi**.
2. **Izberite** jezik, v katerem želite brati, in svoje radio. Če ga ni na seznamu, vpišite njegovo ime.
3. **Počakajte** na prvi prenos, približno 1,5 GB. To se zgodi samo enkrat.
4. Pritisnite **Poslušaj** in povečajte glasnost radia.

[Vodnik](guide.md) razloži vsak zaslon.

## Klicni znaki in dnevnik postaj

Vsaka vrstica se začne s klicnim znakom postaje ali z **Postaja 1**, dokler ga aplikacija ne sliši. Ko ga postaja pove, se spremenijo tudi njene prejšnje vrstice.

**Dnevnik postaj** sam zbira postaje, s časom in frekvenco, in jih hrani, dokler jih ne izbrišete. **Shrani dnevnik** ustvari datoteko za Excel.

## Kako deluje

![Kako deluje: Vaše radio → Mikrofon / Zvočna kartica → Iskanje oddaje → Morse ali glas? → Branje črk / Zapis besed, Prevod v vaš jezik → Vaš zaslon](images/how-it-works.svg)

Vsak korak poteka na vašem računalniku. Aplikacija samo sprejema: nikoli ne more sprožiti oddajanja vašega radia.

## Znane omejitve

- Še ni bila preizkušena s pravim radiem, samo z zvočnikom telefona, posnetki in računalniškimi glasovi.
- Angleščina in ruščina sta v teh preizkusih delovali dobro. Večina drugih jezikov je bila preizkušena malo ali nič.
- Grščina uporablja drugi, počasnejši model. Še vedno dela napake.
- Prevod lahko pove celo nasprotno od tega, kar je bilo rečeno. Izvirne besede so vedno prikazane.

## Poslušajte odgovorno

Uporabljajte jo za radioamaterske zveze in javne oddaje. V mnogih državah je nezakonito poslušati, snemati ali deliti zasebno komunikacijo drugih ljudi. Preverite pravila v svoji državi in se v sili nikoli ne zanašajte na samodejno besedilo.

Načrti, viri, licenca in opombe za razvijalce so v [angleškem README](../../README.md).
