[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | **Hrvatski** | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Vodič

[Radio Translator](README.md)

## Instalacija

Trebate Windows 10 ili 11, mikrofon, oko 4 GB slobodnog prostora na disku tijekom prvog preuzimanja i po mogućnosti 8 GB memorije.

Odaberite jezik i radio. Za ručnu ili automobilsku postaju koje nema na popisu odaberite **FM handheld or mobile**, a za kratkovalnu postaju **HF with SSB**.

Prvo preuzimanje donosi sve jezike odjednom. Ako se veza prekine, ponovno pritisnite gumb: nastavlja se ondje gdje je stalo.

## Slušanje

1. Stavite radio blizu mikrofona i pojačajte ga.
2. Pritisnite **Listen**. Ako Windows pita za mikrofon, dopustite ga.
3. Kad netko prestane govoriti, pojave se riječi i prijevod velikim slovima. Morse se prikazuje kao slova.

Nemate radio pri ruci? Pokraj računala s telefona pustite snimku glasa ili Morsea.

## Spojite radio

- **Mikrofon:** ne treba ništa kupiti. Držite zvučnik na udaljenosti jednog ili dva dlana, glasno, ali bez izobličenja.
- **Audio kabel:** od izlaza radija za zvučnik ili slušalice do linijskog ulaza zvučne kartice. Prije spajanja potpuno stišajte zvuk, zatim ga polako pojačavajte. Karticu odaberite pod **Sound from**.
- **USB:** radio s vlastitim USB zvukom ili sučelje poput Digiriga ili SignaLinka.
- **Programatorski kabel:** ne prenosi zvuk pa aplikacija ne može slušati preko njega.

## Napredni prikaz

![Napredni prikaz](images/advanced.webp)

Sama je aplikacija na engleskom i grčkom, zato su nazivi u nastavku na engleskom.

- **Sound from**: mikrofon ili zvučna kartica koju aplikacija sluša
- **Radio type**: prilagođava automatski squelch za FM ili SSB
- **Sensitivity**: više hvata slabiji govor, ali i više šuma
- **Voice filter**: uklanja brujanje i šištanje izvan glasa
- **Spoken language**: automatski ili jezik koji očekujete. Odaberite grčki ako ćete čuti samo grčki
- **Frequency (MHz)**: zapisuje se pokraj svakog novog retka
- **Translate a recording**: otvara zvučnu datoteku, primjerice WAV ili MP3
- **Save log**: sprema sve retke u tekstnu datoteku
- **Clear lines**: prazni zaslon

## Problemi

- **Mikrofon ne radi:** u postavkama sustava Windows, pod privatnošću, dopustite aplikacijama za stolna računala korištenje mikrofona.
- **Tekst se ne pojavljuje:** pričekajte stanku, zatim povećajte **Sensitivity**. Sam šum ne daje tekst.
- **Tekst je pogrešan:** približite radio ili upotrijebite kabel. Imena, pozivne oznake i brojeve provjerite sluhom.
- **Sporo je:** prvi redak traje dulje, a grčki traži više rada. Zatvorite druge programe.
- **Preuzimanje je stalo:** provjerite internet i slobodan prostor na disku pa ponovno pritisnite gumb.

## Privatnost i internet

Zvuk, tekst i prijevodi ostaju na vašem računalu. Aplikacija blokira vlastitu internetsku vezu i otvara je samo za preuzimanje jezika te, kad u **Settings** pritisnete **Check for updates**, za traženje novije verzije.

Aplikacija nikada ne sprema zvuk. Tekst sprema samo kad pritisnete **Save log**.

Da biste uklonili sve, deinstalirajte aplikaciju i izbrišite mapu `%APPDATA%\Radio Translator`.
