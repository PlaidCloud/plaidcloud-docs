---
title: Krok Convert Document Encoding to ASCII
description: Konwertuj kodowanie pliku dokumentu na ASCII w kroku przepływu pracy PlaidCloud, aby zapewnić zgodność z systemami wymagającymi tekstu ASCII.
sidebar:
  order: 4
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/convert-document-encoding-to-ascii.md
---

## Opis

Zapisuje plik tekstowy od nowa jako zwykły ASCII. Jest to szczególnie przydatne, gdy źródło informacji ma mieszane kodowania lub inne narzędzia nie obsługują niektórych kodowań.

## Jak to działa

- Wykrywane jest kodowanie źródła. Plik UTF-8 jest odczytywany jako UTF-8, a znaki Windows wklejone do takiego pliku — na przykład zakrzywione cudzysłowy z Worda lub Excela — są zachowywane bez zmian, niezależnie od ich liczby. Plik, który jest czystym ASCII poza kilkoma znakami Windows — myślnikami, zakrzywionymi cudzysłowami lub literami z akcentami, nie więcej niż dwa obok siebie i poniżej 1% tekstu wokół pierwszego z nich — jest odczytywany jako Windows-1252, w dowolnym miejscu pliku. Plik w innym kodowaniu jest odczytywany w kodowaniu wykrytym na podstawie jego pierwszej części, która nie jest poprawnym UTF-8.
- Litery z akcentami zachowują literę bazową (`café` staje się `cafe`), a znaki bez odpowiednika w ASCII są pomijane.
- Wiersz zawierający tylko cudzysłów jest dołączany do końca poprzedniego wiersza.
- Plik, którego kodowania nie można wykryć, powoduje niepowodzenie kroku z podaniem pliku.
- Jeśli ścieżka wejściowa nie istnieje lub nie zawiera plików, krok kończy się ostrzeżeniem wskazującym ścieżkę, nic nie przetwarza, a przepływ pracy jest kontynuowany.
- Plik skompresowany — na przykład plik zip, gzip lub bzip2 — jest najpierw rozpakowywany, a każdy znajdujący się w nim plik jest konwertowany.
- W przypadku folderu każdy plik jest konwertowany i zapisywany w miejscu docelowym pod własną nazwą. Zaznacz **Zachowaj podfoldery**, aby zamiast tego zapisać plik z podfolderu w odpowiadającym mu podfolderze miejsca docelowego; zawartość pliku skompresowanego trafia wtedy do podfolderu, w którym znajdował się ten plik skompresowany. Pliki znajdujące się już w folderze, do którego trafiają wyniki, są pomijane, gdy ten folder leży wewnątrz folderu wejściowego.
- Jeśli dwa pliki miałyby zostać zapisane w tym samym miejscu docelowym, krok kończy się niepowodzeniem przed zapisaniem drugiego, zamiast pozwolić mu zastąpić pierwszy. Komunikat podaje oba pliki, lub plik skompresowany, z którego pochodzą oba, oraz to miejsce; jeśli zaznaczenie **Zachowaj podfoldery** zapisałoby je w osobnych miejscach, komunikat o tym informuje.

## Przykłady

Wybierz plik wejściowy i wskaż plik w tej lokalizacji. Wybierz żądaną lokalizację wyjściową i wskaż w niej miejsce dla pliku. Zapisz i uruchom.
