[Български](../bg/README.md) | [Čeština](../cs/README.md) | [Dansk](../da/README.md) | [Deutsch](../de/README.md) | [Eesti](../et/README.md) | [Ελληνικά](../el/README.md) | [English](../../README.md) | [Español](../es/README.md) | [Français](../fr/README.md) | [Hrvatski](../hr/README.md) | [Italiano](../it/README.md) | [Latviešu](../lv/README.md) | [Lietuvių](../lt/README.md) | [Magyar](../hu/README.md) | [Nederlands](../nl/README.md) | [Polski](../pl/README.md) | [Português](../pt/README.md) | **Română** | [Русский](../ru/README.md) | [Slovenčina](../sk/README.md) | [Slovenščina](../sl/README.md) | [Suomi](../fi/README.md) | [Svenska](../sv/README.md) | [Українська](../uk/README.md)

# Radio Translator

Pune radioul lângă calculator și citește ce spune, în limba ta.

Aplicația înțelege 25 de limbi vorbite și codul Morse. Totul rulează pe calculatorul tău: fără cont, fără cloud, iar sunetul nu îl părăsește niciodată.

![Ecranul tău](images/simple.webp)

> [!NOTE]
> Aceasta este o versiune timpurie pentru Windows 10 și 11. Așteaptă-te la greșeli și [spune-ne ce găsești](https://github.com/itifas/radio-translator/issues).
>
> Nimeni care vorbește această limbă nu a verificat încă traducerea. [Textul în engleză](../../README.md) este cel de referință, iar corecturile sunt [binevenite](https://github.com/itifas/radio-translator/issues).

## Începe în patru pași

1. **Descarcă** `Radio-Translator-Setup` din [Releases](https://github.com/itifas/radio-translator/releases) și deschide-l. Windows te poate avertiza, pentru că aplicația nu este încă semnată: alege **Mai multe informații**, apoi **Executare oricum**.
2. **Alege** limba în care vrei să citești și radioul tău. Dacă nu este în listă, scrie-i numele.
3. **Așteaptă** prima descărcare, de aproximativ 1,5 GB. Are loc o singură dată.
4. Apasă **Ascultă** și dă radioul mai tare.

[Ghidul](guide.md) explică fiecare ecran.

## Indicative și jurnal de stație

Fiecare rând începe cu indicativul stației sau cu **Stația 1** cât timp aplicația nu l-a auzit. Când stația îl spune, se schimbă și rândurile ei anterioare.

**Jurnal de stație** adună singur stațiile, cu ora și frecvența, și le păstrează până le ștergi. **Salvează jurnalul** creează un fișier pentru Excel.

## Cum funcționează

![Cum funcționează: Radioul tău → Microfon / Placă de sunet → Găsește transmisia → Morse sau voce? → Citește literele / Scrie cuvintele, Traduce în limba ta → Ecranul tău](images/how-it-works.svg)

Fiecare pas are loc pe calculatorul tău. Aplicația doar recepționează: nu poate face niciodată radioul să emită.

## Limite cunoscute

- Nu a fost încă testată cu un radio adevărat, ci doar cu difuzorul unui telefon, înregistrări și voci de calculator.
- Engleza și rusa au mers bine în aceste teste. Majoritatea celorlalte limbi au fost testate puțin sau deloc.
- Greaca folosește un al doilea model, mai lent. Încă face greșeli.
- O traducere poate spune chiar opusul a ceea ce s-a spus. Cuvintele originale sunt afișate mereu.

## Ascultă responsabil

Folosește-o pentru radioamatorism și emisiuni publice. În multe țări este ilegal să asculți, să înregistrezi sau să distribui comunicațiile private ale altora. Verifică regulile din țara ta și nu te baza niciodată pe un text automat într-o urgență.

Planurile, sursele, licența și notele pentru dezvoltatori sunt în [README-ul în engleză](../../README.md).
