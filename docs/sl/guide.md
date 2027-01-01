[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | **Slovenščina** | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Vodnik

[Radio Translator](README.md)

## Namestitev

Potrebujete Windows 10 ali 11, mikrofon, približno 4 GB prostora na disku med prvim prenosom in po možnosti 8 GB pomnilnika.

Izberite jezik in radio. Za ročno ali avtomobilsko postajo, ki je ni na seznamu, izberite **FM handheld or mobile**, za kratkovalovno postajo pa **HF with SSB**.

Prvi prenos prinese vse jezike hkrati. Če se povezava prekine, znova pritisnite gumb: nadaljuje se tam, kjer se je ustavil.

## Poslušanje

1. Postavite radio blizu mikrofona in povečajte glasnost.
2. Pritisnite **Listen**. Če Windows vpraša za mikrofon, ga dovolite.
3. Ko nekdo neha govoriti, se prikažejo besede in prevod z velikimi črkami. Morse se prikaže kot črke.

Nimate radia pri roki? Poleg računalnika s telefona predvajajte posnetek glasu ali Morsejevih znakov.

## Priključite radio

- **Mikrofon:** ničesar ni treba kupiti. Zvočnik naj bo oddaljen eno ali dve dlani, glasen, a brez popačenja.
- **Zvočni kabel:** iz izhoda radia za zvočnik ali slušalke v linijski vhod zvočne kartice. Pred priklopom glasnost povsem zmanjšajte, nato jo počasi povečujte. Kartico izberite pod **Sound from**.
- **USB:** radio z lastnim zvokom USB ali vmesnik, kot sta Digirig ali SignaLink.
- **Programirni kabel:** ne prenaša zvoka, zato aplikacija prek njega ne more poslušati.

## Napredni pogled

![Napredni pogled](images/advanced.webp)

Sama aplikacija je v angleščini in grščini, zato so spodnja imena v angleščini.

- **Sound from**: mikrofon ali zvočna kartica, ki jo aplikacija posluša
- **Radio type**: prilagodi samodejni squelch za FM ali SSB
- **Sensitivity**: višje ujame šibkejši govor, a tudi več šuma
- **Voice filter**: odstrani brnenje in sikanje zunaj glasu
- **Spoken language**: samodejno ali jezik, ki ga pričakujete. Izberite grščino, če boste slišali samo grščino
- **Frequency (MHz)**: zapiše se ob vsaki novi vrstici
- **Translate a recording**: odpre zvočno datoteko, na primer WAV ali MP3
- **Save log**: shrani vse vrstice v besedilno datoteko
- **Clear lines**: izprazni zaslon

## Težave

- **Mikrofon ne deluje:** v nastavitvah sistema Windows pod zasebnostjo dovolite namiznim aplikacijam uporabo mikrofona.
- **Besedilo se ne prikaže:** počakajte na premor, nato povečajte **Sensitivity**. Sam šum ne da besedila.
- **Besedilo je napačno:** približajte radio ali uporabite kabel. Imena, klicne znake in številke preverite na posluh.
- **Deluje počasi:** prva vrstica traja dlje, grščina pa zahteva več dela. Zaprite druge programe.
- **Prenos se je ustavil:** preverite internet in prostor na disku ter znova pritisnite gumb.

## Zasebnost in internet

Zvok, besedilo in prevodi ostanejo na vašem računalniku. Aplikacija blokira lastno internetno povezavo in jo odpre samo za prenos jezikov ter, ko v **Settings** pritisnete **Check for updates**, za iskanje novejše različice.

Aplikacija nikoli ne shranjuje zvoka. Besedilo shrani samo, ko pritisnete **Save log**.

Če želite odstraniti vse, odstranite aplikacijo in izbrišite mapo `%APPDATA%\Radio Translator`.
