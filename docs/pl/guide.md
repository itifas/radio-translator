[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | **Polski** | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Przewodnik

[Radio Translator](README.md)

## Instalacja

Potrzebujesz Windows 10 lub 11, mikrofonu, około 4 GB wolnego miejsca na dysku podczas pierwszego pobierania i najlepiej 8 GB pamięci.

Wybierz język i radio. Dla radia ręcznego lub samochodowego spoza listy wybierz **FM, ręczne lub w aucie**, a dla stacji krótkofalowej **HF z SSB**.

Pierwsze pobieranie obejmuje od razu wszystkie języki. Jeśli połączenie się zerwie, naciśnij przycisk ponownie: pobieranie ruszy od miejsca, w którym stanęło.

## Słuchanie

1. Postaw radio blisko mikrofonu i pogłośnij je.
2. Naciśnij **Słuchaj**. Jeśli Windows zapyta o mikrofon, zezwól.
3. Gdy ktoś skończy mówić, pojawią się słowa, a tłumaczenie dużymi literami. Morse pojawia się jako litery.

Nie masz radia pod ręką? Odtwórz z telefonu nagranie głosu lub Morse'a obok komputera.

## Podłącz radio

- **Mikrofon:** niczego nie trzeba kupować. Trzymaj głośnik w odległości jednej lub dwóch dłoni, głośno, ale bez zniekształceń.
- **Kabel audio:** z wyjścia głośnikowego lub słuchawkowego radia do wejścia liniowego karty dźwiękowej. Przed podłączeniem ścisz radio do zera, a potem powoli pogłaśniaj. Wybierz kartę w polu **Dźwięk z**.
- **USB:** radio z własnym dźwiękiem USB albo interfejs, na przykład Digirig lub SignaLink.
- **Kabel do programowania:** nie przenosi dźwięku, więc aplikacja nie może przez niego słuchać.

## Znaki i dziennik stacji

Każda linia zaczyna się od znaku stacji albo od **Stacja 1**, dopóki aplikacja go nie usłyszy. Gdy stacja poda znak, zmieniają się też jej wcześniejsze linie. Znak zapytania oznacza, że aplikacja nie ma pewności. Naciśnij znak, aby go poprawić.

**Dziennik stacji** sam zbiera stacje, z godziną i częstotliwością, i przechowuje je, dopóki ich nie usuniesz. **Zapisz dziennik** tworzy plik dla Excela.

## Widok zaawansowany

![Widok zaawansowany](images/advanced.webp)

- **Dźwięk z**: mikrofon lub karta dźwiękowa, której słucha aplikacja
- **Typ radia**: dopasowuje automatyczną blokadę szumów do FM lub SSB
- **Czułość**: wyżej wychwytuje słabszą mowę, ale też więcej szumu
- **Filtr głosu**: usuwa buczenie i syczenie poza głosem
- **Język mówiony**: automatycznie albo język, którego się spodziewasz. Wybierz grecki, jeśli usłyszysz tylko grecki
- **Częstotliwość (MHz)**: zapisywana obok każdej nowej linii
- **Przetłumacz nagranie**: otwiera plik dźwiękowy, na przykład WAV lub MP3
- **Zapisz tekst**: zapisuje wszystkie linie w pliku tekstowym
- **Wyczyść linie**: czyści ekran

## Problemy

- **Mikrofon nie działa:** w ustawieniach Windows, w części o prywatności, zezwól aplikacjom klasycznym na używanie mikrofonu.
- **Nie pojawia się tekst:** poczekaj na przerwę w mówieniu, a potem zwiększ **Czułość**. Sam szum nie daje tekstu.
- **Tekst jest błędny:** przysuń radio lub użyj kabla. Nazwy, znaki wywoławcze i liczby sprawdzaj ze słuchu.
- **Działa wolno:** pierwsza linia trwa dłużej, a grecki wymaga więcej pracy. Zamknij inne programy.
- **Pobieranie stanęło:** sprawdź internet i wolne miejsce na dysku, a potem naciśnij przycisk ponownie.

## Prywatność i internet

Dźwięk, tekst i tłumaczenia zostają na twoim komputerze. Aplikacja blokuje własne połączenie z internetem i otwiera je tylko po to, by pobrać języki oraz, gdy naciśniesz **Szukaj aktualizacji** w **Ustawienia**, by poszukać nowszej wersji.

Aplikacja nigdy nie zapisuje dźwięku. Tekst zapisuje tylko wtedy, gdy naciśniesz **Zapisz tekst**. Tylko dziennik stacji zapisuje się sam, na tym komputerze, dopóki go nie usuniesz.

Aby usunąć wszystko, odinstaluj aplikację i skasuj folder `%APPDATA%\Radio Translator`.
