[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | **Română** | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Ghid

[Radio Translator](README.md)

## Instalare

Ai nevoie de Windows 10 sau 11, un microfon, aproximativ 4 GB liberi pe disc în timpul primei descărcări și, de preferat, 8 GB de memorie.

Alege limba și radioul. Pentru o stație portabilă sau auto care nu este în listă, alege **FM handheld or mobile**, iar pentru o stație pe unde scurte, **HF with SSB**.

Prima descărcare aduce toate limbile odată. Dacă se întrerupe conexiunea, apasă din nou butonul: continuă de unde a rămas.

## Ascultare

1. Pune radioul aproape de microfon și dă-l mai tare.
2. Apasă **Listen**. Dacă Windows întreabă de microfon, permite accesul.
3. Când cineva termină de vorbit, apar cuvintele, iar traducerea cu litere mari. Codul Morse apare ca litere.

Nu ai un radio la îndemână? Redă de pe telefon o înregistrare cu voce sau Morse, lângă calculator.

## Conectează radioul

- **Microfon:** nu trebuie să cumperi nimic. Ține difuzorul la una sau două palme distanță, tare, dar fără distorsiuni.
- **Cablu audio:** de la ieșirea de difuzor sau căști a radioului la intrarea de linie a unei plăci de sunet. Dă volumul la minimum înainte de conectare, apoi crește-l încet. Alege placa la **Sound from**.
- **USB:** un radio cu sunet USB propriu sau o interfață precum Digirig ori SignaLink.
- **Cablu de programare:** nu transportă sunet, deci aplicația nu poate asculta prin el.

## Vizualizare avansată

![Vizualizare avansată](images/advanced.webp)

Aplicația este în engleză și greacă, de aceea numele de mai jos sunt în engleză.

- **Sound from**: microfonul sau placa de sunet pe care o ascultă
- **Radio type**: adaptează squelch-ul automat la FM sau SSB
- **Sensitivity**: mai sus prinde vorbirea mai slabă, dar și mai mult zgomot
- **Voice filter**: elimină brumul și fâșâitul din afara vocii
- **Spoken language**: automat sau limba la care te aștepți. Alege greaca dacă vei auzi doar greacă
- **Frequency (MHz)**: scrisă lângă fiecare rând nou
- **Translate a recording**: deschide un fișier audio, de exemplu WAV sau MP3
- **Save log**: salvează toate rândurile într-un fișier text
- **Clear lines**: golește ecranul

## Probleme

- **Microfonul nu funcționează:** în setările Windows, la confidențialitate, permite aplicațiilor desktop să folosească microfonul.
- **Nu apare text:** așteaptă o pauză, apoi crește **Sensitivity**. Zgomotul singur nu produce text.
- **Textul este greșit:** apropie radioul sau folosește un cablu. Verifică după ureche numele, indicativele și numerele.
- **Merge încet:** primul rând durează mai mult, iar greaca cere mai multă muncă. Închide alte programe.
- **Descărcarea s-a oprit:** verifică internetul și spațiul liber pe disc, apoi apasă din nou butonul.

## Confidențialitate și internet

Sunetul, textul și traducerile rămân pe calculatorul tău. Aplicația își blochează propria conexiune la internet și o deschide doar pentru a descărca limbile și, când apeși **Check for updates** în **Settings**, pentru a căuta o versiune mai nouă.

Aplicația nu salvează niciodată sunet. Salvează text doar când apeși **Save log**.

Ca să elimini totul, dezinstalează aplicația și șterge dosarul `%APPDATA%\Radio Translator`.
