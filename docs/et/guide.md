[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | **Eesti** | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Juhend

[Radio Translator](README.md)

## Paigaldamine

Vaja on Windows 10 või 11, mikrofoni, esimese allalaadimise ajal umbes 4 GB vaba kettaruumi ja soovitatavalt 8 GB mälu.

Vali keel ja raadio. Kui käsi- või autoraadiot loendis pole, vali **FM handheld or mobile**, lühilainejaama jaoks **HF with SSB**.

Esimene allalaadimine toob kõik keeled korraga. Kui ühendus katkeb, vajuta nuppu uuesti: see jätkub sealt, kus pooleli jäi.

## Kuulamine

1. Pane raadio mikrofoni lähedale ja keera valjemaks.
2. Vajuta **Listen**. Kui Windows küsib mikrofoni luba, anna see.
3. Kui keegi lõpetab rääkimise, ilmuvad sõnad ja suurte tähtedega tõlge. Morse ilmub tähtedena.

Raadiot pole käepärast? Mängi telefonist arvuti kõrval hääle või morse salvestist.

## Ühenda raadio

- **Mikrofon:** midagi pole vaja osta. Hoia kõlarit ühe-kahe peopesa kaugusel, valjult, kuid moonutusteta.
- **Helikaabel:** raadio kõlari- või kõrvaklapiväljundist helikaardi liinisisendisse. Keera enne ühendamist heli täiesti maha ja tõsta seda siis aeglaselt. Vali kaart kohas **Sound from**.
- **USB:** raadio, millel on oma USB-heli, või liides nagu Digirig või SignaLink.
- **Programmeerimiskaabel:** see ei kanna heli, seega ei saa rakendus selle kaudu kuulata.

## Täpsem vaade

![Täpsem vaade](images/advanced.webp)

Rakendus ise on inglise ja kreeka keeles, seepärast on allolevad nimed inglise keeles.

- **Sound from**: mikrofon või helikaart, mida kuulatakse
- **Radio type**: kohandab automaatse mürasulguri FM-i või SSB jaoks
- **Sensitivity**: kõrgem tabab nõrgemat kõnet, aga ka rohkem müra
- **Voice filter**: eemaldab häälest väljaspool oleva sumina ja kahina
- **Spoken language**: automaatne või keel, mida ootad. Vali kreeka keel, kui kuuled ainult kreeka keelt
- **Frequency (MHz)**: kirjutatakse iga uue rea kõrvale
- **Translate a recording**: avab helifaili, näiteks WAV või MP3
- **Save log**: salvestab kõik read tekstifaili
- **Clear lines**: tühjendab ekraani

## Probleemid

- **Mikrofon ei tööta:** luba Windowsi sätetes privaatsuse all töölauarakendustel mikrofoni kasutada.
- **Teksti ei ilmu:** oota pausi ja tõsta siis väärtust **Sensitivity**. Ainult müra teksti ei anna.
- **Tekst on vale:** too raadio lähemale või kasuta kaablit. Kontrolli nimesid, kutsungeid ja numbreid kuulates.
- **See on aeglane:** esimene rida võtab kauem aega ja kreeka keel nõuab rohkem tööd. Sulge teised programmid.
- **Allalaadimine peatus:** kontrolli internetti ja vaba kettaruumi ning vajuta nuppu uuesti.

## Privaatsus ja internet

Heli, tekst ja tõlked jäävad sinu arvutisse. Rakendus blokeerib oma internetiühenduse ja avab selle ainult keelte allalaadimiseks ning, kui vajutad kohas **Settings** nuppu **Check for updates**, uuema versiooni otsimiseks.

Rakendus ei salvesta kunagi heli. Teksti salvestab see ainult siis, kui vajutad **Save log**.

Kõige eemaldamiseks desinstalli rakendus ja kustuta kaust `%APPDATA%\Radio Translator`.
