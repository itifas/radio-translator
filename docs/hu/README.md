[Български](../bg/README.md) | [Čeština](../cs/README.md) | [Dansk](../da/README.md) | [Deutsch](../de/README.md) | [Eesti](../et/README.md) | [Ελληνικά](../el/README.md) | [English](../../README.md) | [Español](../es/README.md) | [Français](../fr/README.md) | [Hrvatski](../hr/README.md) | [Italiano](../it/README.md) | [Latviešu](../lv/README.md) | [Lietuvių](../lt/README.md) | **Magyar** | [Nederlands](../nl/README.md) | [Polski](../pl/README.md) | [Português](../pt/README.md) | [Română](../ro/README.md) | [Русский](../ru/README.md) | [Slovenčina](../sk/README.md) | [Slovenščina](../sl/README.md) | [Suomi](../fi/README.md) | [Svenska](../sv/README.md) | [Українська](../uk/README.md)

# Radio Translator

Tedd a rádiót a számítógép mellé, és olvasd a saját nyelveden, mit mond.

Az alkalmazás 25 beszélt nyelvet és a morzekódot érti. Minden a saját gépeden fut: nincs fiók, nincs felhő, és a hang soha nem hagyja el a gépet.

![A képernyőd](images/simple.webp)

> [!NOTE]
> Ez egy korai változat Windows 10-re és 11-re. Számíts hibákra, és [jelezd, mit találtál](https://github.com/itifas/radio-translator/issues).
>
> Ezt a fordítást még nem ellenőrizte senki, aki beszéli a nyelvet. Az [angol szöveg](../../README.md) az irányadó, a javításokat [szívesen fogadjuk](https://github.com/itifas/radio-translator/issues).

## Indulás négy lépésben

1. **Töltsd le** a `Radio-Translator-Setup` fájlt a [Releases](https://github.com/itifas/radio-translator/releases) oldalról, és nyisd meg. A Windows figyelmeztethet, mert az alkalmazás még nincs aláírva: válaszd a **További információ**, majd a **Futtatás mindenképpen** lehetőséget.
2. **Válaszd ki** a nyelvet, amelyen olvasni szeretnél, és a rádiódat. Ha nincs a listán, írd be a nevét.
3. **Várd meg** az első letöltést, ami körülbelül 1,5 GB. Ez csak egyszer történik.
4. Nyomd meg a **Hallgatás** gombot, és hangosítsd fel a rádiót.

Az [útmutató](guide.md) minden képernyőt elmagyaráz.

## Hívójelek és állomásnapló

Minden sor az állomás hívójelével kezdődik, vagy ezzel: **1. állomás**, amíg az alkalmazás nem hallotta. Amint az állomás bemondja, a korábbi sorai is megváltoznak.

Az **Állomásnapló** magától gyűjti az állomásokat, idővel és frekvenciával, és megőrzi őket, amíg nem törlöd. A **Napló mentése** gomb fájlt készít az Excelhez.

## Hogyan működik

![Hogyan működik: A rádiód → Mikrofon / Hangkártya → Az adás megkeresése → Morze vagy beszéd? → A betűk olvasása / A szavak leírása, Fordítás a nyelvedre → A képernyőd](images/how-it-works.svg)

Minden lépés a saját gépeden történik. Az alkalmazás csak vesz: soha nem tudja adásra kapcsolni a rádiódat.

## Ismert korlátok

- Valódi rádióval még nem próbáltuk, csak telefon hangszórójával, felvételekkel és gépi hangokkal.
- Az angol és az orosz jól működött ezekben a próbákban. A legtöbb más nyelvet alig vagy egyáltalán nem próbáltuk.
- A görög egy második, lassabb modellt használ. Ez még mindig hibázik.
- Egy fordítás akár az elhangzottak ellenkezőjét is mondhatja. Az eredeti szavak mindig láthatók.

## Hallgass felelősen

Amatőrrádiózáshoz és nyilvános adásokhoz használd. Sok országban törvénytelen mások magánközléseit lehallgatni, rögzíteni vagy megosztani. Nézz utána a helyi szabályoknak, és vészhelyzetben soha ne hagyatkozz automatikus szövegre.

A tervek, a források, a licenc és a fejlesztői megjegyzések az [angol README-ben](../../README.md) vannak.
