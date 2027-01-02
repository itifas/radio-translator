[Български](../bg/README.md) | [Čeština](../cs/README.md) | [Dansk](../da/README.md) | [Deutsch](../de/README.md) | [Eesti](../et/README.md) | [Ελληνικά](../el/README.md) | [English](../../README.md) | [Español](../es/README.md) | [Français](../fr/README.md) | [Hrvatski](../hr/README.md) | [Italiano](../it/README.md) | [Latviešu](../lv/README.md) | [Lietuvių](../lt/README.md) | [Magyar](../hu/README.md) | [Nederlands](../nl/README.md) | **Polski** | [Português](../pt/README.md) | [Română](../ro/README.md) | [Русский](../ru/README.md) | [Slovenčina](../sk/README.md) | [Slovenščina](../sl/README.md) | [Suomi](../fi/README.md) | [Svenska](../sv/README.md) | [Українська](../uk/README.md)

# Radio Translator

Postaw radio obok komputera i czytaj, co mówi, w swoim języku.

Aplikacja rozumie 25 języków mówionych i alfabet Morse'a. Wszystko działa na twoim komputerze: bez konta, bez chmury, a dźwięk nigdy go nie opuszcza.

![Twój ekran](images/simple.webp)

> [!NOTE]
> To wczesna wersja dla Windows 10 i 11. Spodziewaj się błędów i [zgłoś, co znajdziesz](https://github.com/itifas/radio-translator/issues).
>
> Nikt, kto mówi w tym języku, nie sprawdził jeszcze tego tłumaczenia. Obowiązuje [tekst angielski](../../README.md), a poprawki są [mile widziane](https://github.com/itifas/radio-translator/issues).

## Zacznij w czterech krokach

1. **Pobierz** `Radio-Translator-Setup` z [Releases](https://github.com/itifas/radio-translator/releases) i otwórz plik. Windows może ostrzec, bo aplikacja nie jest jeszcze podpisana: wybierz **Więcej informacji**, a potem **Uruchom mimo to**.
2. **Wybierz** język, w którym chcesz czytać, i swoje radio. Jeśli nie ma go na liście, wpisz nazwę.
3. **Poczekaj** na pierwsze pobieranie, około 1,5 GB. Odbywa się tylko raz.
4. Naciśnij **Słuchaj** i pogłośnij radio.

[Przewodnik](guide.md) objaśnia każdy ekran.

## Znaki i dziennik stacji

Każda linia zaczyna się od znaku stacji albo od **Stacja 1**, dopóki aplikacja go nie usłyszy. Gdy stacja poda znak, zmieniają się też jej wcześniejsze linie.

**Dziennik stacji** sam zbiera stacje, z godziną i częstotliwością, i przechowuje je, dopóki ich nie usuniesz. **Zapisz dziennik** tworzy plik dla Excela.

## Jak to działa

![Jak to działa: Twoje radio → Mikrofon / Karta dźwiękowa → Wykrycie nadawania → Morse czy głos? → Odczytanie liter / Zapisanie słów, Tłumaczenie na twój język → Twój ekran](images/how-it-works.svg)

Każdy krok odbywa się na twoim komputerze. Aplikacja tylko odbiera: nigdy nie może uruchomić nadawania w twoim radiu.

## Znane ograniczenia

- Nie była jeszcze sprawdzana z prawdziwym radiem, tylko z głośnikiem telefonu, nagraniami i głosami komputerowymi.
- Angielski i rosyjski działały w tych próbach dobrze. Większość innych języków sprawdzono mało lub wcale.
- Grecki korzysta z drugiego, wolniejszego modelu. Wciąż popełnia on błędy.
- Tłumaczenie może nawet mówić coś przeciwnego niż powiedziano. Oryginalne słowa są zawsze widoczne.

## Słuchaj odpowiedzialnie

Używaj jej do krótkofalarstwa i publicznych audycji. W wielu krajach podsłuchiwanie, nagrywanie lub udostępnianie prywatnej łączności innych osób jest nielegalne. Sprawdź przepisy w swoim kraju i nigdy nie polegaj na automatycznym tekście w sytuacji zagrożenia.

Plany, źródła, licencja i uwagi dla programistów są w [angielskim README](../../README.md).
