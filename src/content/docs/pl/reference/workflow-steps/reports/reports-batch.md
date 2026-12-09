---
title: Reports Batch
description: Generuj wsadowo raporty PDF z kroku przepływu pracy PlaidCloud, aby tworzyć wiele raportów z szablonów przy zmiennych danych wejściowych.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/reports-batch.md
---

## Opis



Renderuje wiele raportów PDF z jednego szablonu RML, sterowanych tabelą kontrolną. Dla każdego wiersza tabeli kontrolnej powstaje jeden raport, a wartości kolumn tego wiersza są używane jako parametry jego renderowania.

Typowe zastosowania: wyciągi klientów (jeden PDF na klienta), sprawozdania finansowe jednostek (jeden PDF na jednostkę biznesową), faktury (jeden PDF na zamówienie). Porównaj z [Report Single](/pl/reference/workflow-steps/reports/report-single/) do jednorazowego generowania raportów.


## Nazwy odczytywane przez szablon

Szablon odczytuje według nazwy każde źródło na karcie **Dane raportu** oraz każdą kolumnę docelową mapowania **Źródło danych wartości rekordów partii**. Nie ma sekcji stałych: każdy wiersz partii dostarcza szablonowi wartości dla swojego raportu. Nowe źródła mają nazwy `new_source`, `new_source_2` itd., które szablon może odczytać bez zmian.


## Co jest sprawdzane przy zapisie

Każda nazwa źródła i kolumny partii musi być podana, unikatowa i możliwa do odczytania przez szablon — obowiązują te same reguły co w [Report Single](/pl/reference/workflow-steps/reports/report-single/), z kolumnami partii zamiast stałych: *Batch column name 'unit id' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*

Zapis z wybraną tabelą źródłową partii, ale pustym mapowaniem partii, wypełnia mapowanie na podstawie tej tabeli, tak jak zrobiłoby to Populate.


## Czego szablon nie może uruchomić

Szablon nie może uruchamiać kodu, zapisywać plików ani odczytywać zewnętrznych encji: krok pomija te części i kończy się ostrzeżeniem, tak jak w [Report Single](/pl/reference/workflow-steps/reports/report-single/#czego-szablon-nie-może-uruchomić).


## Pusta tabela partii

Gdy tabela źródłowa partii nie ma wierszy, krok kończy się powodzeniem z ostrzeżeniem wskazującym tabelę partii, a żadne raporty nie są tworzone.


## Gdy wiersz się nie powiedzie

Wiersz, którego raport się nie powiedzie, nie przerywa renderowania plików PDF przez pozostałe wiersze. Krok kończy się wtedy błędem, który wymienia każdy wiersz, który się nie powiódł, podając jego numer, nazwę pliku, jeśli można ją zbudować, i przyczynę, jak w *1 report rows not rendered: row 3 (…): …; 2 report rows not rendered: row 14 (…): …; row 39 (…): …*. Krok renderuje partię w częściach, a każda liczba w błędzie dotyczy jednej części, a nie całej partii. Wiersze są numerowane od 0, w kolejności, w jakiej krok odczytuje tabelę partii. Długi błąd może zostać skrócony, więc nie musi wymieniać każdego wiersza, który się nie powiódł.

Gdy część uruchomienia zatrzyma się przed zakończeniem i zatrzyma się ponownie przy ponownej próbie, na przykład z powodu braku pamięci lub niemożności uruchomienia, błąd podaje tę przyczynę, a przy braku pamięci także limit pamięci. Podaje też, ile wierszy ta część uruchomienia renderowała, oraz do trzech pierwszych z ich numerów. Niektóre z tych wierszy mogą już mieć swój plik PDF.


## Przykłady

Brak przykładów...
