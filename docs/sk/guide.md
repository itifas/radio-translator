[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | **Slovenčina** | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Sprievodca

[Radio Translator](README.md)

## Inštalácia

Potrebujete Windows 10 alebo 11, mikrofón, asi 4 GB voľného miesta na disku počas prvého sťahovania a najlepšie 8 GB pamäte.

Vyberte jazyk a rádio. Pre ručnú alebo mobilnú stanicu, ktorá v zozname nie je, zvoľte **FM handheld or mobile**, pre krátkovlnnú stanicu **HF with SSB**.

Prvé sťahovanie prinesie všetky jazyky naraz. Ak sa spojenie preruší, stlačte tlačidlo znova: pokračuje tam, kde skončilo.

## Počúvanie

1. Postavte rádio blízko mikrofónu a zosilnite ho.
2. Stlačte **Listen**. Ak sa Windows spýta na mikrofón, povoľte ho.
3. Keď niekto dohovorí, objavia sa slová a preklad veľkým písmom. Morseovka sa zobrazí ako písmená.

Nemáte po ruke rádio? Prehrajte vedľa počítača z telefónu nahrávku hlasu alebo morseovky.

## Pripojte rádio

- **Mikrofón:** nič nemusíte kupovať. Držte reproduktor na šírku jednej až dvoch dlaní ďaleko, nahlas, ale bez skreslenia.
- **Zvukový kábel:** z výstupu rádia pre reproduktor alebo slúchadlá do linkového vstupu zvukovej karty. Pred pripojením stiahnite hlasitosť úplne dole a potom ju pomaly zvyšujte. Kartu vyberte v poli **Sound from**.
- **USB:** rádio s vlastným USB zvukom alebo rozhranie, napríklad Digirig či SignaLink.
- **Programovací kábel:** neprenáša zvuk, takže cezeň aplikácia počúvať nemôže.

## Rozšírené zobrazenie

![Rozšírené zobrazenie](images/advanced.webp)

Samotná aplikácia je v angličtine a gréčtine, preto sú názvy nižšie po anglicky.

- **Sound from**: mikrofón alebo zvuková karta, ktorú aplikácia počúva
- **Radio type**: prispôsobí automatický squelch pre FM alebo SSB
- **Sensitivity**: vyššia hodnota zachytí slabšiu reč, ale aj viac šumu
- **Voice filter**: odstráni brum a sykot mimo hlasu
- **Spoken language**: automaticky alebo jazyk, ktorý čakáte. Zvoľte gréčtinu, ak budete počuť iba gréčtinu
- **Frequency (MHz)**: zapíše sa vedľa každého nového riadka
- **Translate a recording**: otvorí zvukový súbor, napríklad WAV alebo MP3
- **Save log**: uloží všetky riadky do textového súboru
- **Clear lines**: vyprázdni obrazovku

## Problémy

- **Mikrofón nefunguje:** v nastaveniach Windows, v časti o súkromí, povoľte desktopovým aplikáciám používať mikrofón.
- **Neobjavuje sa text:** počkajte na pauzu a potom zvýšte **Sensitivity**. Samotný šum žiadny text nedá.
- **Text je nesprávny:** priblížte rádio alebo použite kábel. Mená, volacie značky a čísla overte sluchom.
- **Je to pomalé:** prvý riadok trvá dlhšie a gréčtina vyžaduje viac práce. Zatvorte ostatné programy.
- **Sťahovanie sa zastavilo:** skontrolujte internet a voľné miesto na disku a stlačte tlačidlo znova.

## Súkromie a internet

Zvuk, text a preklady zostávajú na vašom počítači. Aplikácia blokuje svoje vlastné pripojenie na internet a otvorí ho iba na stiahnutie jazykov a, keď v **Settings** stlačíte **Check for updates**, na hľadanie novšej verzie.

Aplikácia nikdy neukladá zvuk. Text ukladá iba vtedy, keď stlačíte **Save log**.

Ak chcete všetko odstrániť, odinštalujte aplikáciu a vymažte priečinok `%APPDATA%\Radio Translator`.
