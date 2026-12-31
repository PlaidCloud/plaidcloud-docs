---
title: Reports Batch
description: Generuj wsadowo raporty PDF z kroku przepływu pracy PlaidCloud, aby tworzyć wiele raportów z szablonów przy zmiennych danych wejściowych.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/reports-batch.md
---

## Opis



Renderuje wiele raportów PDF z jednego szablonu Typst, sterowanych tabelą kontrolną. Dla każdego wiersza tabeli kontrolnej powstaje jeden raport, a wartości kolumn tego wiersza są używane jako parametry jego renderowania.

Typowe zastosowania: wyciągi klientów (jeden PDF na klienta), sprawozdania finansowe jednostek (jeden PDF na jednostkę biznesową), faktury (jeden PDF na zamówienie). Porównaj z [Report Single](/pl/reference/workflow-steps/reports/report-single/) do jednorazowego generowania raportów.

Szablon jest folderem w repozytorium Git raportów obszaru roboczego. Wybierz go w polu **Szablon raportu** na karcie **Dane wyjściowe** albo wybierz **Nowy szablon…**, aby zacząć od szablonu startowego. **Edycja szablonu** otwiera edytor, w którym menu wiersza pokazuje podgląd dowolnego wiersza partii. Zasady pisania szablonów opisuje [Przewodnik dla twórców raportów](/pl/reference/workflow-steps/reports/typst-templates/), a to, jak wiersz partii trafia do szablonu — [What a Template Receives](/pl/reference/workflow-steps/reports/typst-templates/what-a-template-receives/#jeden-raport-dla-każdego-wiersza-partii).

Brak pliku, który szablon odczytuje, jest ostrzeżeniem, a nie błędem: każdy wiersz renderuje to, co może, a krok kończy się ostrzeżeniem wskazującym ścieżkę. Brak szablonu też jest ostrzeżeniem, ale wtedy krok niczego nie renderuje. Ścieżka pliku budowana przez szablon w trakcie działania jest zastępowana w ten sam sposób. Renderowanie przerywa tylko ścieżka, której żaden dysk nie może przechowywać, na przykład zbyt długa nazwa pliku, a także szablon, który czyta zawartość pustego zastępnika pliku danych tak, jakby zawierał dane.


## Nazwy odczytywane przez szablon

Szablon odczytuje według nazwy każde źródło na karcie **Kolumny** oraz każdą kolumnę docelową mapowania **Źródło danych wartości rekordów partii** na karcie **Źródło**. Nie ma sekcji stałych: każdy wiersz partii dostarcza szablonowi wartości dla swojego raportu. Nowe źródła mają nazwy `new_source`, `new_source_2` itd., które szablon może odczytać bez zmian.


## Używanie wartości wiersza w filtrach i wyrażeniach

Filtry i wyrażenia kolumn źródła mogą wskazywać kolumnę wsadu w nawiasach klamrowych, aby każdy raport odczytywał własne wiersze, jak w `table.customer == "{customer}"`. To, czym może być wartość, zależy od miejsca jej symbolu zastępczego:

- **W cudzysłowie** może to być dowolny tekst, także zawierający cudzysłowy i ukośniki odwrotne. Brakująca wartość (NULL) jest wstawiana jako słowo `None`.
- **Poza cudzysłowem** musi to być jedna liczba zapisana tak, jak zapisuje ją Python (`5`, a nie `05` ani `5,000`), `True`, `False`, `None` albo lista tekstów i liczb. Brakująca wartość (NULL) jest wstawiana jako `None`, a pusty tekst jest odrzucany. Datę i każdy inny tekst umieść w cudzysłowie.
- **Aby wybrać kolumnę po nazwie**, napisz `get_column(table, "{measure}")`, a nie `table.{measure}`.

Wiersz z wartością, która nie może stać w danym miejscu, kończy się błędem z komunikatem podającym źródło, kolumnę i wartość. Pozostałe wiersze i tak są renderowane.


## Co jest sprawdzane przy zapisie

Każda nazwa źródła i kolumny partii musi być podana, unikatowa i możliwa do odczytania przez szablon — obowiązują te same reguły co w [Report Single](/pl/reference/workflow-steps/reports/report-single/), z kolumnami partii zamiast stałych: *Batch column name 'unit id' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*

Zapis z wybraną tabelą źródłową partii, ale pustym mapowaniem partii, wypełnia mapowanie na podstawie tej tabeli, tak jak zrobiłoby to Populate.


## Czego szablon nie może uruchomić

Szablon odczytuje tylko pliki z repozytorium raportów obszaru roboczego, nie może zapisać pliku i nie może pobrać pakietu, tak jak w [Report Single](/pl/reference/workflow-steps/reports/report-single/#czego-szablon-nie-może-uruchomić).


## Pusta tabela partii

Gdy tabela źródłowa partii nie ma wierszy, krok kończy się powodzeniem z ostrzeżeniem wskazującym tabelę partii, a żadne raporty nie są tworzone.


## Gdy wiersz się nie powiedzie

Wiersz, którego raport się nie powiedzie, nie przerywa renderowania plików PDF przez pozostałe wiersze. Krok kończy się wtedy błędem, który wymienia każdy wiersz, który się nie powiódł, podając jego numer, nazwę pliku, jeśli można ją zbudować, i przyczynę, jak w *1 report rows not rendered: row 3 (…): …; 2 report rows not rendered: row 14 (…): …; row 39 (…): …*. Krok renderuje partię w częściach, a każda liczba w błędzie dotyczy jednej części, a nie całej partii. Wiersze są numerowane od 0, w kolejności, w jakiej krok odczytuje tabelę partii. Długi błąd może zostać skrócony, więc nie musi wymieniać każdego wiersza, który się nie powiódł.

Przed wyrenderowaniem raportu wiersza krok usuwa plik, który poprzednie uruchomienie tego wiersza zostawiło pod tym samym adresem, więc wiersz, który zawiedzie, nie zostawia starego pliku PDF, który kolejny krok dostarczyłby jako wynik tego uruchomienia. Gdy nie ma szablonu do wyrenderowania, stary plik każdego wiersza jest usuwany i nic nie jest renderowane. Zobacz [Każde uruchomienie zastępuje poprzedni plik PDF](/pl/reference/workflow-steps/reports/report-single/#każde-uruchomienie-zastępuje-poprzedni-plik-pdf).

Gdy część uruchomienia zatrzyma się przed zakończeniem i zatrzyma się ponownie przy ponownej próbie, na przykład z powodu braku pamięci lub niemożności uruchomienia, błąd podaje tę przyczynę, a przy braku pamięci także limit pamięci. Podaje też, ile wierszy ta część uruchomienia renderowała, oraz do trzech pierwszych z ich numerów. Niektóre z tych wierszy mogą już mieć swój plik PDF.


## Przykłady

Brak przykładów...
