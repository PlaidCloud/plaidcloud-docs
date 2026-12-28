---
title: Krok Convert Document Encoding
description: Konwertuj kodowanie pliku dokumentu między zestawami znaków w kroku przepływu pracy PlaidCloud, aby rozwiązać problemy ze zgodnością kodowania.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/document/convert-document-encoding.md
---

## Opis



Zmienia kodowanie znaków pliku tekstowego z jednego na inne. Przydatne, gdy pliki źródłowe docierają w starszych kodowaniach (Windows-1252, ISO-8859-1), a narzędzia docelowe potrzebują UTF-8, lub odwrotnie.

Przy opcji **Wykryj automatycznie**, gdy plik źródłowy nie jest w UTF-8, jego kodowanie jest ustalane na podstawie zawartości pliku. Plik, który jest czystym ASCII poza kilkoma znakami Windows — myślnikami, zakrzywionymi cudzysłowami lub literami z akcentami, nie więcej niż dwa obok siebie i poniżej 1% tekstu wokół pierwszego z nich — jest odczytywany jako Windows-1252, w dowolnym miejscu pliku. Bardzo krótki lub silnie powtarzalny plik dostarcza zbyt mało informacji i może zostać odczytany błędnie, więc sprawdź przekonwertowane dane wyjściowe takiego pliku.

**Kodowanie źródłowe** domyślnie ma wartość **Wykryj automatycznie**. Gdy znasz kodowanie pliku, wybierz je zamiast tego (UTF-8, UTF-16, stronę kodową Windows, ISO-8859 lub KOI8-R albo kodowanie wschodnioazjatyckie, takie jak Shift_JIS, GBK, Big5 lub EUC-KR), a cały plik zostanie odczytany w tym kodowaniu, bez wykrywania. Plik z bajtami, które nie są prawidłowe w wybranym kodowaniu, powoduje niepowodzenie kroku, z podaniem pliku, kodowania i pozycji bajtu.

**Kodowanie docelowe** oferuje **ASCII (bez akcentów)**, **UTF-8**, **UTF-16** oraz te same strony kodowe co **Kodowanie źródłowe**. **Kolejność bajtów** jest widoczna tylko wtedy, gdy celem jest UTF-16, i ustawia **Little-endian** lub **Big-endian**. **Najpierw zapisz znacznik kolejności bajtów (BOM)** jest widoczne tylko wtedy, gdy celem jest UTF-8 lub UTF-16; zaznacz je, aby plik zaczynał się od znacznika kolejności bajtów.

Znak, którego kodowanie docelowe nie może przechować, domyślnie powoduje niepowodzenie kroku. Zaznacz **Zastąp znakiem ? znaki, których kodowanie docelowe nie obsługuje**, aby zamiast tego zapisać w ich miejscu `?`, tak jak robi to moduł zapisu Javy, a krok zakończy się powodzeniem.

Plik skompresowany jest najpierw rozpakowywany, a każdy znajdujący się w nim plik jest konwertowany. W przypadku folderu każdy plik jest zapisywany w miejscu docelowym pod własną nazwą. Zaznacz **Zachowaj podfoldery**, aby zamiast tego zapisać plik z podfolderu w odpowiadającym mu podfolderze miejsca docelowego; zawartość pliku skompresowanego trafia wtedy do podfolderu, w którym znajdował się ten plik skompresowany. Pliki znajdujące się już w folderze, do którego trafiają wyniki, są pomijane, gdy ten folder leży wewnątrz folderu wejściowego. Jeśli dwa pliki miałyby zostać zapisane w tym samym miejscu, krok kończy się niepowodzeniem przed zapisaniem drugiego, zamiast pozwolić mu zastąpić pierwszy, i informuje, czy zaznaczenie **Zachowaj podfoldery** pozwoliłoby je rozdzielić.

Wybierz kodowanie docelowe w konfiguracji kroku. Skróty dla konkretnych kodowań znajdziesz w wariantach [UTF-8](/pl/reference/workflow-steps/document/convert-document-encoding-to-utf-8/), [UTF-16](/pl/reference/workflow-steps/document/convert-document-encoding-to-utf-16/) i [ASCII](/pl/reference/workflow-steps/document/convert-document-encoding-to-ascii/).


## Przykłady


Utwórz dane źródłowe, wybierz plik wejściowy i wskaż plik w tej lokalizacji. Wybierz żądaną lokalizację wyjściową i wskaż w niej miejsce dla pliku. Zapisz i uruchom.
