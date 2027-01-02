[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | **Slovenčina** | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Sprievodca

[Radio Translator](README.md)

## Inštalácia

Potrebujete Windows 10 alebo 11, mikrofón, asi 4 GB voľného miesta na disku počas prvého sťahovania a najlepšie 8 GB pamäte.

Vyberte jazyk a rádio. Pre ručnú alebo mobilnú stanicu, ktorá v zozname nie je, zvoľte **FM, ručné alebo mobilné**, pre krátkovlnnú stanicu **HF s SSB**.

Prvé sťahovanie prinesie všetky jazyky naraz. Ak sa spojenie preruší, stlačte tlačidlo znova: pokračuje tam, kde skončilo.

## Počúvanie

1. Postavte rádio blízko mikrofónu a zosilnite ho.
2. Stlačte **Počúvať**. Ak sa Windows spýta na mikrofón, povoľte ho.
3. Keď niekto dohovorí, objavia sa slová a preklad veľkým písmom. Morseovka sa zobrazí ako písmená.

Nemáte po ruke rádio? Prehrajte vedľa počítača z telefónu nahrávku hlasu alebo morseovky.

## Pripojte rádio

- **Mikrofón:** nič nemusíte kupovať. Držte reproduktor na šírku jednej až dvoch dlaní ďaleko, nahlas, ale bez skreslenia.
- **Zvukový kábel:** z výstupu rádia pre reproduktor alebo slúchadlá do linkového vstupu zvukovej karty. Pred pripojením stiahnite hlasitosť úplne dole a potom ju pomaly zvyšujte. Kartu vyberte v poli **Zvuk z**.
- **USB:** rádio s vlastným USB zvukom alebo rozhranie, napríklad Digirig či SignaLink.
- **Programovací kábel:** neprenáša zvuk, takže cezeň aplikácia počúvať nemôže.

## Značky a staničný denník

Každý riadok sa začína značkou stanice alebo **Stanica 1**, kým ju aplikácia nepočuje. Keď ju stanica povie, zmenia sa aj jej skoršie riadky. Otáznik znamená, že si aplikácia nie je istá. Stlačením značky ju opravíte.

**Staničný denník** zbiera stanice sám, s časom a frekvenciou, a uchováva ich, kým ich nevymažete. **Uložiť denník** vytvorí súbor pre Excel.

## Rozšírené zobrazenie

![Rozšírené zobrazenie](images/advanced.webp)

- **Zvuk z**: mikrofón alebo zvuková karta, ktorú aplikácia počúva
- **Typ rádia**: prispôsobí automatický squelch pre FM alebo SSB
- **Citlivosť**: vyššia hodnota zachytí slabšiu reč, ale aj viac šumu
- **Hlasový filter**: odstráni brum a sykot mimo hlasu
- **Hovorený jazyk**: automaticky alebo jazyk, ktorý čakáte. Zvoľte gréčtinu, ak budete počuť iba gréčtinu
- **Frekvencia (MHz)**: zapíše sa vedľa každého nového riadka
- **Preložiť nahrávku**: otvorí zvukový súbor, napríklad WAV alebo MP3
- **Uložiť text**: uloží všetky riadky do textového súboru
- **Vymazať riadky**: vyprázdni obrazovku

## Problémy

- **Mikrofón nefunguje:** v nastaveniach Windows, v časti o súkromí, povoľte desktopovým aplikáciám používať mikrofón.
- **Neobjavuje sa text:** počkajte na pauzu a potom zvýšte **Citlivosť**. Samotný šum žiadny text nedá.
- **Text je nesprávny:** priblížte rádio alebo použite kábel. Mená, volacie značky a čísla overte sluchom.
- **Je to pomalé:** prvý riadok trvá dlhšie a gréčtina vyžaduje viac práce. Zatvorte ostatné programy.
- **Sťahovanie sa zastavilo:** skontrolujte internet a voľné miesto na disku a stlačte tlačidlo znova.

## Súkromie a internet

Zvuk, text a preklady zostávajú na vašom počítači. Aplikácia blokuje svoje vlastné pripojenie na internet a otvorí ho iba na stiahnutie jazykov a, keď v **Nastavenia** stlačíte **Hľadať aktualizácie**, na hľadanie novšej verzie.

Aplikácia nikdy neukladá zvuk. Text ukladá iba vtedy, keď stlačíte **Uložiť text**. Len staničný denník sa ukladá sám, v tomto počítači, kým ho nevymažete.

Ak chcete všetko odstrániť, odinštalujte aplikáciu a vymažte priečinok `%APPDATA%\Radio Translator`.
