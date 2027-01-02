[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | **Slovenščina** | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Vodnik

[Radio Translator](README.md)

## Namestitev

Potrebujete Windows 10 ali 11, mikrofon, približno 4 GB prostora na disku med prvim prenosom in po možnosti 8 GB pomnilnika.

Izberite jezik in radio. Za ročno ali avtomobilsko postajo, ki je ni na seznamu, izberite **FM, ročni ali avtomobilski**, za kratkovalovno postajo pa **HF s SSB**.

Prvi prenos prinese vse jezike hkrati. Če se povezava prekine, znova pritisnite gumb: nadaljuje se tam, kjer se je ustavil.

## Poslušanje

1. Postavite radio blizu mikrofona in povečajte glasnost.
2. Pritisnite **Poslušaj**. Če Windows vpraša za mikrofon, ga dovolite.
3. Ko nekdo neha govoriti, se prikažejo besede in prevod z velikimi črkami. Morse se prikaže kot črke.

Nimate radia pri roki? Poleg računalnika s telefona predvajajte posnetek glasu ali Morsejevih znakov.

## Priključite radio

- **Mikrofon:** ničesar ni treba kupiti. Zvočnik naj bo oddaljen eno ali dve dlani, glasen, a brez popačenja.
- **Zvočni kabel:** iz izhoda radia za zvočnik ali slušalke v linijski vhod zvočne kartice. Pred priklopom glasnost povsem zmanjšajte, nato jo počasi povečujte. Kartico izberite pod **Zvok iz**.
- **USB:** radio z lastnim zvokom USB ali vmesnik, kot sta Digirig ali SignaLink.
- **Programirni kabel:** ne prenaša zvoka, zato aplikacija prek njega ne more poslušati.

## Klicni znaki in dnevnik postaj

Vsaka vrstica se začne s klicnim znakom postaje ali z **Postaja 1**, dokler ga aplikacija ne sliši. Ko ga postaja pove, se spremenijo tudi njene prejšnje vrstice. Vprašaj pomeni, da aplikacija ni prepričana. Pritisnite klicni znak, da ga popravite.

**Dnevnik postaj** sam zbira postaje, s časom in frekvenco, in jih hrani, dokler jih ne izbrišete. **Shrani dnevnik** ustvari datoteko za Excel.

## Napredni pogled

![Napredni pogled](images/advanced.webp)

- **Zvok iz**: mikrofon ali zvočna kartica, ki jo aplikacija posluša
- **Vrsta radia**: prilagodi samodejni squelch za FM ali SSB
- **Občutljivost**: višje ujame šibkejši govor, a tudi več šuma
- **Glasovni filter**: odstrani brnenje in sikanje zunaj glasu
- **Govorjeni jezik**: samodejno ali jezik, ki ga pričakujete. Izberite grščino, če boste slišali samo grščino
- **Frekvenca (MHz)**: zapiše se ob vsaki novi vrstici
- **Prevedi posnetek**: odpre zvočno datoteko, na primer WAV ali MP3
- **Shrani besedilo**: shrani vse vrstice v besedilno datoteko
- **Počisti vrstice**: izprazni zaslon

## Težave

- **Mikrofon ne deluje:** v nastavitvah sistema Windows pod zasebnostjo dovolite namiznim aplikacijam uporabo mikrofona.
- **Besedilo se ne prikaže:** počakajte na premor, nato povečajte **Občutljivost**. Sam šum ne da besedila.
- **Besedilo je napačno:** približajte radio ali uporabite kabel. Imena, klicne znake in številke preverite na posluh.
- **Deluje počasi:** prva vrstica traja dlje, grščina pa zahteva več dela. Zaprite druge programe.
- **Prenos se je ustavil:** preverite internet in prostor na disku ter znova pritisnite gumb.

## Zasebnost in internet

Zvok, besedilo in prevodi ostanejo na vašem računalniku. Aplikacija blokira lastno internetno povezavo in jo odpre samo za prenos jezikov ter, ko v **Nastavitve** pritisnete **Poišči posodobitve**, za iskanje novejše različice.

Aplikacija nikoli ne shranjuje zvoka. Besedilo shrani samo, ko pritisnete **Shrani besedilo**. Samo dnevnik postaj se shranjuje sam, v tem računalniku, dokler ga ne izbrišete.

Če želite odstraniti vse, odstranite aplikacijo in izbrišite mapo `%APPDATA%\Radio Translator`.
