[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | **Magyar** | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Útmutató

[Radio Translator](README.md)

## Telepítés

Windows 10 vagy 11, mikrofon, az első letöltés idején körülbelül 4 GB szabad lemezterület és lehetőleg 8 GB memória kell.

Válaszd ki a nyelvet és a rádiót. A listán nem szereplő kézi vagy autós rádióhoz válaszd ezt: **FM handheld or mobile**, rövidhullámú állomáshoz pedig ezt: **HF with SSB**.

Az első letöltés minden nyelvet egyszerre hoz le. Ha megszakad a kapcsolat, nyomd meg újra a gombot: onnan folytatja, ahol abbamaradt.

## Hallgatás

1. Tedd a rádiót a mikrofon közelébe, és hangosítsd fel.
2. Nyomd meg a **Listen** gombot. Ha a Windows a mikrofonra kérdez rá, engedélyezd.
3. Amikor valaki befejezi a beszédet, megjelennek a szavak, a fordítás pedig nagy betűkkel. A morze betűként jelenik meg.

Nincs kéznél rádió? Játssz le a telefonodon egy beszéd- vagy morzefelvételt a számítógép mellett.

## A rádió csatlakoztatása

- **Mikrofon:** semmit nem kell venni. Tartsd a hangszórót egy-két tenyérnyire, hangosan, de torzítás nélkül.
- **Hangkábel:** a rádió hangszóró- vagy fejhallgató-kimenetéről a hangkártya vonalbemenetére. Csatlakoztatás előtt vedd le teljesen a hangerőt, majd lassan emeld. A kártyát itt válaszd ki: **Sound from**.
- **USB:** saját USB-hanggal rendelkező rádió, vagy olyan illesztő, mint a Digirig vagy a SignaLink.
- **Programozókábel:** nem visz át hangot, ezért az alkalmazás nem tud rajta keresztül hallgatni.

## Haladó nézet

![Haladó nézet](images/advanced.webp)

Maga az alkalmazás angol és görög nyelvű, ezért az alábbi nevek angolul szerepelnek.

- **Sound from**: a mikrofon vagy hangkártya, amelyet hallgatni kell
- **Radio type**: az automatikus zajzárat FM-hez vagy SSB-hez igazítja
- **Sensitivity**: magasabb értéken a gyengébb beszédet is elkapja, de több zajt is
- **Voice filter**: eltávolítja a beszéden kívüli búgást és sistergést
- **Spoken language**: automatikus, vagy a várt nyelv. Válaszd a görögöt, ha csak görögöt fogsz hallani
- **Frequency (MHz)**: minden új sor mellé odaírja
- **Translate a recording**: hangfájlt nyit meg, például WAV vagy MP3 formátumban
- **Save log**: minden sort szövegfájlba ment
- **Clear lines**: kiüríti a képernyőt

## Problémák

- **A mikrofon nem működik:** a Windows beállításaiban, az adatvédelemnél engedélyezd, hogy az asztali alkalmazások használják a mikrofont.
- **Nem jelenik meg szöveg:** várj meg egy szünetet, majd emeld ezt: **Sensitivity**. A puszta zajból nem lesz szöveg.
- **Hibás a szöveg:** tedd közelebb a rádiót, vagy használj kábelt. A neveket, hívójeleket és számokat füllel ellenőrizd.
- **Lassú:** az első sor tovább tart, és a görög több munkát igényel. Zárj be más programokat.
- **Megállt a letöltés:** ellenőrizd az internetet és a szabad lemezterületet, majd nyomd meg újra a gombot.

## Adatvédelem és internet

A hang, a szöveg és a fordítások a gépeden maradnak. Az alkalmazás letiltja a saját internetkapcsolatát, és csak a nyelvek letöltéséhez nyitja meg, illetve akkor, amikor a **Settings** részben megnyomod a **Check for updates** gombot, hogy újabb változatot keressen.

Az alkalmazás soha nem ment hangot. Szöveget csak akkor ment, ha megnyomod a **Save log** gombot.

Ha mindent el akarsz távolítani, távolítsd el az alkalmazást, és töröld a `%APPDATA%\Radio Translator` mappát.
