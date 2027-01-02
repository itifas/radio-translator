[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | **Română** | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Ghid

[Radio Translator](README.md)

## Instalare

Ai nevoie de Windows 10 sau 11, un microfon, aproximativ 4 GB liberi pe disc în timpul primei descărcări și, de preferat, 8 GB de memorie.

Alege limba și radioul. Pentru o stație portabilă sau auto care nu este în listă, alege **FM, portabil sau auto**, iar pentru o stație pe unde scurte, **HF cu SSB**.

Prima descărcare aduce toate limbile odată. Dacă se întrerupe conexiunea, apasă din nou butonul: continuă de unde a rămas.

## Ascultare

1. Pune radioul aproape de microfon și dă-l mai tare.
2. Apasă **Ascultă**. Dacă Windows întreabă de microfon, permite accesul.
3. Când cineva termină de vorbit, apar cuvintele, iar traducerea cu litere mari. Codul Morse apare ca litere.

Nu ai un radio la îndemână? Redă de pe telefon o înregistrare cu voce sau Morse, lângă calculator.

## Conectează radioul

- **Microfon:** nu trebuie să cumperi nimic. Ține difuzorul la una sau două palme distanță, tare, dar fără distorsiuni.
- **Cablu audio:** de la ieșirea de difuzor sau căști a radioului la intrarea de linie a unei plăci de sunet. Dă volumul la minimum înainte de conectare, apoi crește-l încet. Alege placa la **Sunet de la**.
- **USB:** un radio cu sunet USB propriu sau o interfață precum Digirig ori SignaLink.
- **Cablu de programare:** nu transportă sunet, deci aplicația nu poate asculta prin el.

## Indicative și jurnal de stație

Fiecare rând începe cu indicativul stației sau cu **Stația 1** cât timp aplicația nu l-a auzit. Când stația îl spune, se schimbă și rândurile ei anterioare. Un semn de întrebare înseamnă că aplicația nu este sigură. Apasă pe un indicativ ca să îl corectezi.

**Jurnal de stație** adună singur stațiile, cu ora și frecvența, și le păstrează până le ștergi. **Salvează jurnalul** creează un fișier pentru Excel.

## Vizualizare avansată

![Vizualizare avansată](images/advanced.webp)

- **Sunet de la**: microfonul sau placa de sunet pe care o ascultă
- **Tipul radioului**: adaptează squelch-ul automat la FM sau SSB
- **Sensibilitate**: mai sus prinde vorbirea mai slabă, dar și mai mult zgomot
- **Filtru de voce**: elimină brumul și fâșâitul din afara vocii
- **Limba vorbită**: automat sau limba la care te aștepți. Alege greaca dacă vei auzi doar greacă
- **Frecvență (MHz)**: scrisă lângă fiecare rând nou
- **Tradu o înregistrare**: deschide un fișier audio, de exemplu WAV sau MP3
- **Salvează textul**: salvează toate rândurile într-un fișier text
- **Șterge rândurile**: golește ecranul

## Probleme

- **Microfonul nu funcționează:** în setările Windows, la confidențialitate, permite aplicațiilor desktop să folosească microfonul.
- **Nu apare text:** așteaptă o pauză, apoi crește **Sensibilitate**. Zgomotul singur nu produce text.
- **Textul este greșit:** apropie radioul sau folosește un cablu. Verifică după ureche numele, indicativele și numerele.
- **Merge încet:** primul rând durează mai mult, iar greaca cere mai multă muncă. Închide alte programe.
- **Descărcarea s-a oprit:** verifică internetul și spațiul liber pe disc, apoi apasă din nou butonul.

## Confidențialitate și internet

Sunetul, textul și traducerile rămân pe calculatorul tău. Aplicația își blochează propria conexiune la internet și o deschide doar pentru a descărca limbile și, când apeși **Caută actualizări** în **Setări**, pentru a căuta o versiune mai nouă.

Aplicația nu salvează niciodată sunet. Salvează text doar când apeși **Salvează textul**. Doar jurnalul de stație se păstrează singur, pe acest computer, până îl ștergi.

Ca să elimini totul, dezinstalează aplicația și șterge dosarul `%APPDATA%\Radio Translator`.
