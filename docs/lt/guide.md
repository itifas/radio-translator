[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | **Lietuvių** | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Vadovas

[Radio Translator](README.md)

## Diegimas

Reikia „Windows 10“ arba 11, mikrofono, apie 4 GB laisvos vietos diske pirmojo atsisiuntimo metu ir pageidautina 8 GB atminties.

Pasirink kalbą ir radiją. Jei nešiojamosios ar automobilinės stoties sąraše nėra, rinkis **FM handheld or mobile**, trumpųjų bangų stočiai **HF with SSB**.

Pirmasis atsisiuntimas atneša visas kalbas iš karto. Jei ryšys nutrūksta, vėl spausk mygtuką: bus tęsiama nuo ten, kur sustojo.

## Klausymasis

1. Pastatyk radiją arti mikrofono ir pagarsink.
2. Spausk **Listen**. Jei „Windows“ klausia dėl mikrofono, leisk.
3. Kai kas nors baigia kalbėti, pasirodo žodžiai ir vertimas didelėmis raidėmis. Morzė rodoma raidėmis.

Neturi radijo po ranka? Telefonu šalia kompiuterio paleisk balso arba Morzės įrašą.

## Prijunk radiją

- **Mikrofonas:** nieko pirkti nereikia. Laikyk garsiakalbį per vieną ar du delnus, garsiai, bet be iškraipymų.
- **Garso laidas:** iš radijo garsiakalbio ar ausinių išvesties į garso plokštės linijos įvestį. Prieš jungdamas visiškai nutildyk, tada lėtai garsink. Plokštę pasirink ties **Sound from**.
- **USB:** radijas su savo USB garsu arba sąsaja, pavyzdžiui, Digirig ar SignaLink.
- **Programavimo laidas:** jis neperduoda garso, todėl programėlė per jį klausytis negali.

## Išplėstinis rodinys

![Išplėstinis rodinys](images/advanced.webp)

Pati programėlė yra anglų ir graikų kalbomis, todėl pavadinimai žemiau pateikti angliškai.

- **Sound from**: mikrofonas arba garso plokštė, kurios klausomasi
- **Radio type**: pritaiko automatinį triukšmo slopintuvą FM arba SSB
- **Sensitivity**: aukščiau pagauna silpnesnę kalbą, bet ir daugiau triukšmo
- **Voice filter**: pašalina ūžesį ir šnypštimą už balso ribų
- **Spoken language**: automatiškai arba kalba, kurios tikiesi. Rinkis graikų, jei girdėsi tik graikiškai
- **Frequency (MHz)**: rašomas šalia kiekvienos naujos eilutės
- **Translate a recording**: atveria garso failą, pavyzdžiui, WAV arba MP3
- **Save log**: įrašo visas eilutes į tekstinį failą
- **Clear lines**: išvalo ekraną

## Problemos

- **Mikrofonas neveikia:** „Windows“ nustatymuose, privatumo skiltyje, leisk darbalaukio programėlėms naudoti mikrofoną.
- **Tekstas nepasirodo:** palauk pauzės, tada padidink **Sensitivity**. Vien triukšmas teksto neduoda.
- **Tekstas neteisingas:** priartink radiją arba naudok laidą. Vardus, šaukinius ir skaičius tikrink iš klausos.
- **Veikia lėtai:** pirmoji eilutė užtrunka ilgiau, o graikų kalbai reikia daugiau darbo. Užverk kitas programas.
- **Atsisiuntimas sustojo:** patikrink internetą ir laisvą vietą diske ir vėl spausk mygtuką.

## Privatumas ir internetas

Garsas, tekstas ir vertimai lieka tavo kompiuteryje. Programėlė blokuoja savo interneto ryšį ir atveria jį tik kalboms atsisiųsti ir, kai skiltyje **Settings** paspaudi **Check for updates**, naujesnei versijai ieškoti.

Programėlė niekada neįrašo garso. Tekstą ji įrašo tik tada, kai paspaudi **Save log**.

Norėdamas pašalinti viską, išdiek programėlę ir ištrink aplanką `%APPDATA%\Radio Translator`.
