[Български](../bg/README.md) | **Čeština** | [Dansk](../da/README.md) | [Deutsch](../de/README.md) | [Eesti](../et/README.md) | [Ελληνικά](../el/README.md) | [English](../../README.md) | [Español](../es/README.md) | [Français](../fr/README.md) | [Hrvatski](../hr/README.md) | [Italiano](../it/README.md) | [Latviešu](../lv/README.md) | [Lietuvių](../lt/README.md) | [Magyar](../hu/README.md) | [Nederlands](../nl/README.md) | [Polski](../pl/README.md) | [Português](../pt/README.md) | [Română](../ro/README.md) | [Русский](../ru/README.md) | [Slovenčina](../sk/README.md) | [Slovenščina](../sl/README.md) | [Suomi](../fi/README.md) | [Svenska](../sv/README.md) | [Українська](../uk/README.md)

# Radio Translator

Postavte rádio vedle počítače a čtěte ve svém jazyce, co říká.

Aplikace rozumí 25 mluveným jazykům a Morseově abecedě. Vše běží na vašem počítači: žádný účet, žádný cloud a zvuk ho nikdy neopustí.

![Vaše obrazovka](images/simple.webp)

> [!NOTE]
> Toto je raná verze pro Windows 10 a 11. Počítejte s chybami a [napište, co najdete](https://github.com/itifas/radio-translator/issues).
>
> Tento překlad zatím nezkontroloval nikdo, kdo jazykem mluví. Rozhodující je [anglický text](../../README.md) a opravy jsou [vítány](https://github.com/itifas/radio-translator/issues).

## Začněte ve čtyřech krocích

1. **Stáhněte** `Radio-Translator-Setup` z [Releases](https://github.com/itifas/radio-translator/releases) a otevřete jej. Windows může varovat, protože aplikace zatím není podepsaná: zvolte **Další informace** a potom **Přesto spustit**.
2. **Vyberte** jazyk, ve kterém chcete číst, a své rádio. Pokud v seznamu není, napište jeho název.
3. **Počkejte** na první stažení, asi 1,5 GB. Proběhne jen jednou.
4. Stiskněte **Poslouchat** a zesilte rádio.

[Průvodce](guide.md) vysvětluje každou obrazovku.

## Značky a staniční deník

Každý řádek začíná značkou stanice, nebo **Stanice 1**, dokud ji aplikace neuslyší. Jakmile ji stanice řekne, změní se i její dřívější řádky.

**Staniční deník** sbírá stanice sám, s časem a kmitočtem, a uchovává je, dokud je nesmažete. **Uložit deník** vytvoří soubor pro Excel.

## Jak to funguje

![Jak to funguje: Vaše rádio → Mikrofon / Zvuková karta → Nalezení vysílání → Morse nebo hlas? → Přečtení písmen / Zapsání slov, Překlad do vašeho jazyka → Vaše obrazovka](images/how-it-works.svg)

Každý krok probíhá na vašem počítači. Aplikace pouze přijímá: nikdy nemůže přimět vaše rádio k vysílání.

## Známá omezení

- Zatím nebyla vyzkoušena se skutečným rádiem, jen s reproduktorem telefonu, nahrávkami a počítačovými hlasy.
- Angličtina a ruština v těchto zkouškách fungovaly dobře. Většina ostatních jazyků byla zkoušena málo nebo vůbec.
- Řečtina používá druhý, pomalejší model. Ten stále dělá chyby.
- Překlad může dokonce říkat opak toho, co zaznělo. Původní slova jsou vždy vidět.

## Poslouchejte zodpovědně

Používejte ji pro radioamatérské spojení a veřejné vysílání. V mnoha zemích je nezákonné poslouchat, nahrávat nebo sdílet soukromou komunikaci jiných lidí. Ověřte si pravidla ve své zemi a v nouzi se nikdy nespoléhejte na automatický text.

Plány, zdroje, licence a poznámky pro vývojáře jsou v [anglickém README](../../README.md).
