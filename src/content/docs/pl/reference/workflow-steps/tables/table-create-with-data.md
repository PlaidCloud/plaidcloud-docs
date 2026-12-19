---
title: Table Create with Data (krok)
description: Zapisz małą tabelę, którą wpisujesz lub wklejasz z arkusza kalkulacyjnego albo tekstu CSV, w kroku przepływu pracy PlaidCloud, bez importowania pliku.
sidebar:
  order: 48
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/tables/table-create-with-data.md
---

## Opis

Krok **Tabela: utwórz z danymi** zapisuje tabelę z wierszy przechowywanych w samym kroku. Użyj go do małej tabeli bez pliku źródłowego, na przykład listy kodów, zestawu stawek lub mapowania. Każde uruchomienie zastępuje tabelę docelową, zarówno jej kolumny, jak i wiersze, a jeśli tabela nie istnieje, tworzy ją.

Krok mieści do 500 wierszy i 96 KB danych. W przypadku większej tabeli użyj kroku [Importuj CSV](/pl/reference/workflow-steps/import/import-csv/) lub [Importuj Excel](/pl/reference/workflow-steps/import/import-excel/).

Każdy, kto może otworzyć krok, widzi jego dane, dlatego nie umieszczaj w nim haseł ani danych osobowych.

## Cel

**Tabela docelowa** to tabela, którą zapisuje krok. Musi to być tabela, a nie widok.

## Kolumny

Każdy wiersz w sekcji **Kolumny** to kolumna tabeli. Przyciski nad listą to **Dodaj kolumnę** i **Usuń zaznaczone kolumny i ich dane**. Każda kolumna musi mieć własną nazwę w polu **Nazwa kolumny**, a nazwy różniące się tylko wielkością liter są traktowane jako ta sama nazwa.

**Typ danych** określa, co mogą zawierać komórki kolumny:

| Typ danych | Co wpisać |
| --- | --- |
| Tekst | Dowolny tekst. |
| Liczbowy | Liczba, na przykład `-1234.56`, mająca do 28 cyfr przed separatorem dziesiętnym. Jest zaokrąglana do 10 miejsc po przecinku. |
| Waluta | Kwota, na przykład `-1234.56`, mająca do 14 cyfr przed separatorem dziesiętnym. Jest zaokrąglana do 4 miejsc po przecinku. |
| Liczba całkowita | Liczba całkowita od -2147483648 do 2147483647. |
| Big Integer | Liczba całkowita od -9223372036854775808 do 9223372036854775807. |
| Boolean | `true` lub `false`. |
| Data | Data, na przykład `2026-12-31`. |
| Znacznik czasu | Data i godzina, na przykład `2026-12-31 17:30:00`. |

Pusta komórka jest zapisywana jako null.

## Dane

Uzupełnij wiersze w sekcji **Dane**. Przyciski nad nimi to **Dodaj wiersz** i **Usuń zaznaczone wiersze**, a licznik po prawej pokazuje, ile z 500 wierszy zostało wykorzystanych.

Komórka niezgodna z typem danych swojej kolumny jest oznaczona, a jej podpowiedź mówi, co wpisać.

## Wklejanie wierszy

1. Kliknij **Wklej…** nad wierszami.
2. Wklej komórki skopiowane z arkusza kalkulacyjnego lub tekst CSV. Opcje są ustawiane zgodnie z tekstem, a podgląd pokazuje, co trafi do kroku.
3. Zmień opcję, jeśli podgląd nie wygląda zgodnie z oczekiwaniami.
4. Kliknij **Zastosuj**.

| Opcja | Działanie |
| --- | --- |
| Zawiera nagłówki w pierwszym wierszu | Odczytuje pierwszy wiersz jako nazwy kolumn, a nie dane. |
| Wykryj typy danych | Ustawia typ danych każdej kolumny na podstawie wklejonych danych. Kolumna kodów z zerami na początku, takich jak `007`, pozostaje typu **Tekst**. Opcja jest początkowo zaznaczona, gdy wklejone dane ustawiają kolumny, i nie można jej używać z opcją **Dodaj do istniejących wierszy**. |
| Istniejące wiersze | **Zastąp wiersze** zachowuje kolumny kroku, **Dodaj do istniejących wierszy** zachowuje także jego wiersze, a **Zastąp kolumny i wiersze** zaczyna od nowa z wklejonych danych. Widoczna, gdy krok ma kolumny. |
| Separator | Co oddziela komórki. Wybierz **Brak (jedna kolumna)**, gdy każdy wiersz tekstu to jedna komórka. |
| Separator dziesiętny | Czy liczby są zapisane jako 1,234.56, czy 1.234,56. |
| Format daty | Czy najpierw występuje dzień, czy miesiąc. Widoczny, gdy wklejona data nie zaczyna się od roku, i wymagany, aby można było kliknąć **Zastosuj**. |

Gdy krok ma już kolumny, wklejone komórki trafiają do kolumn wskazanych przez ich nagłówki. Wielkość liter, spacje i znaki interpunkcyjne nie mają znaczenia, więc nagłówek *Cost Center* wypełnia kolumnę `cost_center`. Wklejona kolumna, której nagłówek nie pasuje do żadnej kolumny, jest pomijana, a okno podaje jej nazwę. Gdy wklejone dane nie mają nagłówków albo żaden z nich nie wskazuje kolumny, komórki trafiają według pozycji. Puste wiersze są pomijane.

Znaki walut, separatory tysięcy i kwoty ujemne w nawiasach są rozpoznawane, więc `(£1,234.50)` staje się -1234.50. Komórki, które nadal nie pasują do typu danych swojej kolumny, są oznaczone w podglądzie, a następnie w kroku, do poprawienia.

## Co jest sprawdzane przy zapisie

Krok można zapisać dopiero wtedy, gdy ma tabelę docelową i co najmniej jedną kolumnę, każda kolumna ma własną nazwę, żadna komórka nie jest oznaczona, a dane mieszczą się w limitach. Krok sprawdza swoje kolumny i dane ponownie przy każdym uruchomieniu, zanim zmieni tabelę docelową.

## Powiązane

- [Importuj CSV](/pl/reference/workflow-steps/import/import-csv/)
- [Importuj Excel](/pl/reference/workflow-steps/import/import-excel/)
- [Table Faker (krok)](/pl/reference/workflow-steps/tables/table-faker/): wypełnij tabelę wygenerowanymi danymi testowymi
