[Български](../bg/README.md) | [Čeština](../cs/README.md) | [Dansk](../da/README.md) | [Deutsch](../de/README.md) | [Eesti](../et/README.md) | [Ελληνικά](../el/README.md) | [English](../../README.md) | [Español](../es/README.md) | [Français](../fr/README.md) | [Hrvatski](../hr/README.md) | [Italiano](../it/README.md) | [Latviešu](../lv/README.md) | [Lietuvių](../lt/README.md) | [Magyar](../hu/README.md) | [Nederlands](../nl/README.md) | [Polski](../pl/README.md) | [Português](../pt/README.md) | [Română](../ro/README.md) | [Русский](../ru/README.md) | **Slovenčina** | [Slovenščina](../sl/README.md) | [Suomi](../fi/README.md) | [Svenska](../sv/README.md) | [Українська](../uk/README.md)

# Radio Translator

Postavte rádio vedľa počítača a čítajte vo svojom jazyku, čo hovorí.

Aplikácia rozumie 25 hovoreným jazykom a Morseovej abecede. Všetko beží na vašom počítači: žiadny účet, žiadny cloud a zvuk ho nikdy neopustí.

![Vaša obrazovka](images/simple.webp)

> [!NOTE]
> Toto je skorá verzia pre Windows 10 a 11. Rátajte s chybami a [napíšte, čo nájdete](https://github.com/itifas/radio-translator/issues).
>
> Tento preklad zatiaľ neskontroloval nikto, kto jazykom hovorí. Rozhodujúci je [anglický text](../../README.md) a opravy sú [vítané](https://github.com/itifas/radio-translator/issues).

## Začnite v štyroch krokoch

1. **Stiahnite** `Radio-Translator-Setup` z [Releases](https://github.com/itifas/radio-translator/releases) a otvorte ho. Windows môže varovať, pretože aplikácia ešte nie je podpísaná: zvoľte **Ďalšie informácie** a potom **Napriek tomu spustiť**.
2. **Vyberte** jazyk, v ktorom chcete čítať, a svoje rádio. Ak v zozname nie je, napíšte jeho názov.
3. **Počkajte** na prvé sťahovanie, asi 1,5 GB. Prebehne iba raz.
4. Stlačte **Počúvať** a zosilnite rádio.

[Sprievodca](guide.md) vysvetľuje každú obrazovku.

## Značky a staničný denník

Každý riadok sa začína značkou stanice alebo **Stanica 1**, kým ju aplikácia nepočuje. Keď ju stanica povie, zmenia sa aj jej skoršie riadky.

**Staničný denník** zbiera stanice sám, s časom a frekvenciou, a uchováva ich, kým ich nevymažete. **Uložiť denník** vytvorí súbor pre Excel.

## Ako to funguje

![Ako to funguje: Vaše rádio → Mikrofón / Zvuková karta → Nájdenie vysielania → Morse alebo hlas? → Prečítanie písmen / Zapísanie slov, Preklad do vášho jazyka → Vaša obrazovka](images/how-it-works.svg)

Každý krok prebieha na vašom počítači. Aplikácia iba prijíma: nikdy nemôže prinútiť vaše rádio vysielať.

## Známe obmedzenia

- Zatiaľ nebola vyskúšaná so skutočným rádiom, iba s reproduktorom telefónu, nahrávkami a počítačovými hlasmi.
- Angličtina a ruština v týchto skúškach fungovali dobre. Väčšina ostatných jazykov bola skúšaná málo alebo vôbec.
- Gréčtina používa druhý, pomalší model. Stále robí chyby.
- Preklad môže dokonca hovoriť opak toho, čo zaznelo. Pôvodné slová sú vždy viditeľné.

## Počúvajte zodpovedne

Používajte ju na rádioamatérske spojenia a verejné vysielanie. V mnohých krajinách je nezákonné počúvať, nahrávať alebo zdieľať súkromnú komunikáciu iných ľudí. Overte si pravidlá vo svojej krajine a v núdzi sa nikdy nespoliehajte na automatický text.

Plány, zdroje, licencia a poznámky pre vývojárov sú v [anglickom README](../../README.md).
