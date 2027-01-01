[Български](../bg/guide.md) | **Čeština** | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Průvodce

[Radio Translator](README.md)

## Instalace

Potřebujete Windows 10 nebo 11, mikrofon, asi 4 GB volného místa na disku při prvním stahování a nejlépe 8 GB paměti.

Vyberte jazyk a rádio. Pro ruční nebo mobilní stanici, která v seznamu není, zvolte **FM handheld or mobile**, pro krátkovlnnou stanici **HF with SSB**.

První stažení přinese všechny jazyky najednou. Když se spojení přeruší, stiskněte tlačítko znovu: pokračuje tam, kde skončilo.

## Poslech

1. Postavte rádio blízko mikrofonu a zesilte ho.
2. Stiskněte **Listen**. Pokud se Windows zeptá na mikrofon, povolte ho.
3. Když někdo domluví, objeví se slova a překlad velkým písmem. Morseovka se zobrazí jako písmena.

Nemáte po ruce rádio? Přehrajte vedle počítače z telefonu nahrávku hlasu nebo morseovky.

## Připojte rádio

- **Mikrofon:** nic nemusíte kupovat. Držte reproduktor na šířku jedné až dvou dlaní daleko, nahlas, ale bez zkreslení.
- **Zvukový kabel:** z výstupu rádia pro reproduktor nebo sluchátka do linkového vstupu zvukové karty. Před připojením stáhněte hlasitost úplně dolů a pak ji pomalu zvyšujte. Kartu vyberte v poli **Sound from**.
- **USB:** rádio s vlastním USB zvukem nebo rozhraní, například Digirig či SignaLink.
- **Programovací kabel:** nepřenáší zvuk, takže přes něj aplikace poslouchat nemůže.

## Rozšířené zobrazení

![Rozšířené zobrazení](images/advanced.webp)

Samotná aplikace je v angličtině a řečtině, proto jsou názvy níže anglicky.

- **Sound from**: mikrofon nebo zvuková karta, kterou aplikace poslouchá
- **Radio type**: přizpůsobí automatický squelch pro FM nebo SSB
- **Sensitivity**: vyšší hodnota zachytí slabší řeč, ale i více šumu
- **Voice filter**: odstraní brum a sykot mimo hlas
- **Spoken language**: automaticky, nebo jazyk, který čekáte. Zvolte řečtinu, pokud uslyšíte jen řečtinu
- **Frequency (MHz)**: zapíše se vedle každého nového řádku
- **Translate a recording**: otevře zvukový soubor, například WAV nebo MP3
- **Save log**: uloží všechny řádky do textového souboru
- **Clear lines**: vyprázdní obrazovku

## Problémy

- **Mikrofon nefunguje:** v nastavení Windows, v části o soukromí, povolte desktopovým aplikacím používat mikrofon.
- **Neobjevuje se text:** počkejte na pauzu a pak zvyšte **Sensitivity**. Samotný šum žádný text nedá.
- **Text je špatně:** přibližte rádio nebo použijte kabel. Jména, volací značky a čísla ověřte sluchem.
- **Je to pomalé:** první řádek trvá déle a řečtina vyžaduje více práce. Zavřete ostatní programy.
- **Stahování se zastavilo:** zkontrolujte internet a volné místo na disku a stiskněte tlačítko znovu.

## Soukromí a internet

Zvuk, text a překlady zůstávají na vašem počítači. Aplikace blokuje své vlastní připojení k internetu a otevře ho jen ke stažení jazyků a, když v **Settings** stisknete **Check for updates**, k hledání novější verze.

Aplikace nikdy neukládá zvuk. Text ukládá jen tehdy, když stisknete **Save log**.

Chcete-li vše odebrat, odinstalujte aplikaci a smažte složku `%APPDATA%\Radio Translator`.
