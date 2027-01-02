[Български](../bg/README.md) | [Čeština](../cs/README.md) | [Dansk](../da/README.md) | [Deutsch](../de/README.md) | **Eesti** | [Ελληνικά](../el/README.md) | [English](../../README.md) | [Español](../es/README.md) | [Français](../fr/README.md) | [Hrvatski](../hr/README.md) | [Italiano](../it/README.md) | [Latviešu](../lv/README.md) | [Lietuvių](../lt/README.md) | [Magyar](../hu/README.md) | [Nederlands](../nl/README.md) | [Polski](../pl/README.md) | [Português](../pt/README.md) | [Română](../ro/README.md) | [Русский](../ru/README.md) | [Slovenčina](../sk/README.md) | [Slovenščina](../sl/README.md) | [Suomi](../fi/README.md) | [Svenska](../sv/README.md) | [Українська](../uk/README.md)

# Radio Translator

Pane raadio arvuti kõrvale ja loe oma keeles, mida see räägib.

Rakendus mõistab 25 kõneldavat keelt ja morsekoodi. Kõik töötab sinu arvutis: ei kontot, ei pilve ning heli ei lahku sealt kunagi.

![Sinu ekraan](images/simple.webp)

> [!NOTE]
> See on varajane versioon Windows 10 ja 11 jaoks. Arvesta vigadega ja [anna leitust teada](https://github.com/itifas/radio-translator/issues).
>
> Ükski selle keele kõneleja pole tõlget veel kontrollinud. Aluseks on [ingliskeelne tekst](../../README.md) ja parandused on [teretulnud](https://github.com/itifas/radio-translator/issues).

## Alusta nelja sammuga

1. **Laadi** [Releases-lehelt](https://github.com/itifas/radio-translator/releases) alla `Radio-Translator-Setup` ja ava see. Windows võib hoiatada, sest rakendus pole veel allkirjastatud: vali **Lisateave** ja seejärel **Käivita ikkagi**.
2. **Vali** keel, milles soovid lugeda, ja oma raadio. Kui seda loendis pole, kirjuta selle nimi.
3. **Oota** esimest allalaadimist, umbes 1,5 GB. Seda tehakse üks kord.
4. Vajuta **Kuula** ja keera raadio valjemaks.

[Juhend](guide.md) selgitab iga vaadet.

## Kutsungid ja logiraamat

Iga rida algab jaama kutsungiga või tekstiga **Jaam 1**, kuni rakendus pole kutsungit kuulnud. Kui jaam selle ütleb, muutuvad ka tema varasemad read.

**Logiraamat** kogub jaamad ise, koos aja ja sagedusega, ja hoiab neid, kuni need kustutad. **Salvesta logiraamat** loob faili Exceli jaoks.

## Kuidas see töötab

![Kuidas see töötab: Sinu raadio → Mikrofon / Helikaart → Saate leidmine → Morse või hääl? → Tähtede lugemine / Sõnade kirjutamine, Tõlkimine sinu keelde → Sinu ekraan](images/how-it-works.svg)

Iga samm toimub sinu arvutis. Rakendus ainult võtab vastu: see ei saa kunagi panna su raadiot saatma.

## Teadaolevad piirangud

- Seda pole veel päris raadioga katsetatud, ainult telefoni kõlari, salvestiste ja arvutihäältega.
- Inglise ja vene keel töötasid neis katsetes hästi. Enamikku teisi keeli on katsetatud vähe või üldse mitte.
- Kreeka keel kasutab teist, aeglasemat mudelit. See teeb endiselt vigu.
- Tõlge võib öelda isegi vastupidist sellele, mida räägiti. Algsed sõnad on alati näha.

## Kuula vastutustundlikult

Kasuta rakendust amatöörraadio ja avalike saadete jaoks. Paljudes riikides on teiste erasuhtluse kuulamine, salvestamine või jagamine ebaseaduslik. Kontrolli oma riigi reegleid ja ära looda hädaolukorras kunagi automaatsele tekstile.

Plaanid, allikad, litsents ja märkused arendajatele on [ingliskeelses README-failis](../../README.md).
