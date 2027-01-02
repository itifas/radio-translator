[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | **Hrvatski** | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Vodič

[Radio Translator](README.md)

## Instalacija

Trebate Windows 10 ili 11, mikrofon, oko 4 GB slobodnog prostora na disku tijekom prvog preuzimanja i po mogućnosti 8 GB memorije.

Odaberite jezik i radio. Za ručnu ili automobilsku postaju koje nema na popisu odaberite **FM, ručni ili mobilni**, a za kratkovalnu postaju **HF sa SSB-om**.

Prvo preuzimanje donosi sve jezike odjednom. Ako se veza prekine, ponovno pritisnite gumb: nastavlja se ondje gdje je stalo.

## Slušanje

1. Stavite radio blizu mikrofona i pojačajte ga.
2. Pritisnite **Slušaj**. Ako Windows pita za mikrofon, dopustite ga.
3. Kad netko prestane govoriti, pojave se riječi i prijevod velikim slovima. Morse se prikazuje kao slova.

Nemate radio pri ruci? Pokraj računala s telefona pustite snimku glasa ili Morsea.

## Spojite radio

- **Mikrofon:** ne treba ništa kupiti. Držite zvučnik na udaljenosti jednog ili dva dlana, glasno, ali bez izobličenja.
- **Audio kabel:** od izlaza radija za zvučnik ili slušalice do linijskog ulaza zvučne kartice. Prije spajanja potpuno stišajte zvuk, zatim ga polako pojačavajte. Karticu odaberite pod **Zvuk iz**.
- **USB:** radio s vlastitim USB zvukom ili sučelje poput Digiriga ili SignaLinka.
- **Programatorski kabel:** ne prenosi zvuk pa aplikacija ne može slušati preko njega.

## Pozivne oznake i dnevnik postaja

Svaki redak počinje pozivnom oznakom postaje ili s **Postaja 1** dok je aplikacija ne čuje. Kad je postaja kaže, mijenjaju se i njezini raniji retci. Upitnik znači da aplikacija nije sigurna. Pritisnite pozivnu oznaku da je ispravite.

**Dnevnik postaja** sam skuplja postaje, s vremenom i frekvencijom, i čuva ih dok ih ne izbrišete. **Spremi dnevnik** stvara datoteku za Excel.

## Napredni prikaz

![Napredni prikaz](images/advanced.webp)

- **Zvuk iz**: mikrofon ili zvučna kartica koju aplikacija sluša
- **Vrsta radija**: prilagođava automatski squelch za FM ili SSB
- **Osjetljivost**: više hvata slabiji govor, ali i više šuma
- **Filtar glasa**: uklanja brujanje i šištanje izvan glasa
- **Govorni jezik**: automatski ili jezik koji očekujete. Odaberite grčki ako ćete čuti samo grčki
- **Frekvencija (MHz)**: zapisuje se pokraj svakog novog retka
- **Prevedi snimku**: otvara zvučnu datoteku, primjerice WAV ili MP3
- **Spremi tekst**: sprema sve retke u tekstnu datoteku
- **Očisti retke**: prazni zaslon

## Problemi

- **Mikrofon ne radi:** u postavkama sustava Windows, pod privatnošću, dopustite aplikacijama za stolna računala korištenje mikrofona.
- **Tekst se ne pojavljuje:** pričekajte stanku, zatim povećajte **Osjetljivost**. Sam šum ne daje tekst.
- **Tekst je pogrešan:** približite radio ili upotrijebite kabel. Imena, pozivne oznake i brojeve provjerite sluhom.
- **Sporo je:** prvi redak traje dulje, a grčki traži više rada. Zatvorite druge programe.
- **Preuzimanje je stalo:** provjerite internet i slobodan prostor na disku pa ponovno pritisnite gumb.

## Privatnost i internet

Zvuk, tekst i prijevodi ostaju na vašem računalu. Aplikacija blokira vlastitu internetsku vezu i otvara je samo za preuzimanje jezika te, kad u **Postavke** pritisnete **Potraži ažuriranja**, za traženje novije verzije.

Aplikacija nikada ne sprema zvuk. Tekst sprema samo kad pritisnete **Spremi tekst**. Samo se dnevnik postaja sprema sam, na ovom računalu, dok ga ne izbrišete.

Da biste uklonili sve, deinstalirajte aplikaciju i izbrišite mapu `%APPDATA%\Radio Translator`.
