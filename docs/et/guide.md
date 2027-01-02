[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | **Eesti** | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Juhend

[Radio Translator](README.md)

## Paigaldamine

Vaja on Windows 10 või 11, mikrofoni, esimese allalaadimise ajal umbes 4 GB vaba kettaruumi ja soovitatavalt 8 GB mälu.

Vali keel ja raadio. Kui käsi- või autoraadiot loendis pole, vali **FM, käsi- või autoraadio**, lühilainejaama jaoks **HF ja SSB**.

Esimene allalaadimine toob kõik keeled korraga. Kui ühendus katkeb, vajuta nuppu uuesti: see jätkub sealt, kus pooleli jäi.

## Kuulamine

1. Pane raadio mikrofoni lähedale ja keera valjemaks.
2. Vajuta **Kuula**. Kui Windows küsib mikrofoni luba, anna see.
3. Kui keegi lõpetab rääkimise, ilmuvad sõnad ja suurte tähtedega tõlge. Morse ilmub tähtedena.

Raadiot pole käepärast? Mängi telefonist arvuti kõrval hääle või morse salvestist.

## Ühenda raadio

- **Mikrofon:** midagi pole vaja osta. Hoia kõlarit ühe-kahe peopesa kaugusel, valjult, kuid moonutusteta.
- **Helikaabel:** raadio kõlari- või kõrvaklapiväljundist helikaardi liinisisendisse. Keera enne ühendamist heli täiesti maha ja tõsta seda siis aeglaselt. Vali kaart kohas **Heli allikas**.
- **USB:** raadio, millel on oma USB-heli, või liides nagu Digirig või SignaLink.
- **Programmeerimiskaabel:** see ei kanna heli, seega ei saa rakendus selle kaudu kuulata.

## Kutsungid ja logiraamat

Iga rida algab jaama kutsungiga või tekstiga **Jaam 1**, kuni rakendus pole kutsungit kuulnud. Kui jaam selle ütleb, muutuvad ka tema varasemad read. Küsimärk tähendab, et rakendus pole kindel. Parandamiseks vajuta kutsungile.

**Logiraamat** kogub jaamad ise, koos aja ja sagedusega, ja hoiab neid, kuni need kustutad. **Salvesta logiraamat** loob faili Exceli jaoks.

## Täpsem vaade

![Täpsem vaade](images/advanced.webp)

- **Heli allikas**: mikrofon või helikaart, mida kuulatakse
- **Raadio tüüp**: kohandab automaatse mürasulguri FM-i või SSB jaoks
- **Tundlikkus**: kõrgem tabab nõrgemat kõnet, aga ka rohkem müra
- **Häälefilter**: eemaldab häälest väljaspool oleva sumina ja kahina
- **Kõneldav keel**: automaatne või keel, mida ootad. Vali kreeka keel, kui kuuled ainult kreeka keelt
- **Sagedus (MHz)**: kirjutatakse iga uue rea kõrvale
- **Tõlgi salvestis**: avab helifaili, näiteks WAV või MP3
- **Salvesta tekst**: salvestab kõik read tekstifaili
- **Kustuta read**: tühjendab ekraani

## Probleemid

- **Mikrofon ei tööta:** luba Windowsi sätetes privaatsuse all töölauarakendustel mikrofoni kasutada.
- **Teksti ei ilmu:** oota pausi ja tõsta siis väärtust **Tundlikkus**. Ainult müra teksti ei anna.
- **Tekst on vale:** too raadio lähemale või kasuta kaablit. Kontrolli nimesid, kutsungeid ja numbreid kuulates.
- **See on aeglane:** esimene rida võtab kauem aega ja kreeka keel nõuab rohkem tööd. Sulge teised programmid.
- **Allalaadimine peatus:** kontrolli internetti ja vaba kettaruumi ning vajuta nuppu uuesti.

## Privaatsus ja internet

Heli, tekst ja tõlked jäävad sinu arvutisse. Rakendus blokeerib oma internetiühenduse ja avab selle ainult keelte allalaadimiseks ning, kui vajutad kohas **Sätted** nuppu **Otsi värskendusi**, uuema versiooni otsimiseks.

Rakendus ei salvesta kunagi heli. Teksti salvestab see ainult siis, kui vajutad **Salvesta tekst**. Ainult logiraamat salvestub ise, selles arvutis, kuni selle kustutad.

Kõige eemaldamiseks desinstalli rakendus ja kustuta kaust `%APPDATA%\Radio Translator`.
