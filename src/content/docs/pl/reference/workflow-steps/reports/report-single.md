---
title: Report Single
description: Generuj pojedynczy raport PDF z kroku przepływu pracy PlaidCloud, używając szablonów, źródeł danych i konfigurowalnych opcji układu.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/report-single.md
---

## Opis



Renderuje raport PDF z szablonu Typst, wypełnionego danymi z jednej lub kilku tabel PlaidCloud. Używaj go do formalnych, sformatowanych raportów — faktur, sprawozdań finansowych, zgłoszeń regulacyjnych, markowych zestawień.

Szablon jest folderem w repozytorium Git raportów obszaru roboczego. Definiuje układ (rozmiar strony, czcionki, stały tekst, rozmieszczenie tabel); tabele wejściowe dostarczają dane zmienne. Porównaj z [Reports Batch](/pl/reference/workflow-steps/reports/reports-batch/), gdy jeden szablon ma wygenerować wiele raportów (na przykład po jednym na klienta).

Wybierz szablon w polu **Szablon raportu** na karcie **Dane wyjściowe** albo wybierz **Nowy szablon…**, aby zacząć od szablonu startowego. **Edycja szablonu** otwiera edytor z podglądem, renderowaniem testowym i historią wersji. Zasady pisania szablonów opisuje [Przewodnik dla twórców raportów](/pl/reference/workflow-steps/reports/typst-templates/), a dane przekazywane przez krok — [What a Template Receives](/pl/reference/workflow-steps/reports/typst-templates/what-a-template-receives/).

Brak pliku, który szablon odczytuje, jest ostrzeżeniem, a nie błędem: krok renderuje to, co może, i kończy się ostrzeżeniem wskazującym ścieżkę. Brak szablonu też jest ostrzeżeniem, ale wtedy krok niczego nie renderuje. Ścieżka pliku budowana przez szablon w trakcie działania jest zastępowana w ten sam sposób. Renderowanie przerywa tylko ścieżka, której żaden dysk nie może przechowywać, na przykład zbyt długa nazwa pliku, a także szablon, który czyta zawartość pustego zastępnika pliku danych tak, jakby zawierał dane.


## Nazwy odczytywane przez szablon

Szablon odczytuje według nazwy każde źródło na karcie **Źródło** oraz każdą stałą w sekcji **Stałe raportu (wartości stałe)**. Nowe źródła mają nazwy `new_source`, `new_source_2` itd., które szablon może odczytać bez zmian; zmień je tak, aby mówiły, co zawierają.

Filtry i wyrażenia kolumn źródła mogą też wskazywać stałą w nawiasach klamrowych, według tych samych zasad co kolumnę wsadu. Zobacz [Używanie wartości wiersza w filtrach i wyrażeniach](/pl/reference/workflow-steps/reports/reports-batch/#używanie-wartości-wiersza-w-filtrach-i-wyrażeniach).


## Co jest sprawdzane przy zapisie

Każda nazwa źródła i stałej musi być:

- **Podana** — pusta nazwa jest odrzucana.
- **Unikatowa** — dwa źródła, dwie stałe ani źródło i stała nie mogą mieć tej samej nazwy, ponieważ szablon zobaczyłby tylko jedną z nich: *Source name 'sales' is also a constant name; rename one of them.*
- **Możliwa do odczytania przez szablon** — litery, cyfry i podkreślenia, zaczynając od litery lub podkreślenia: *Constant name 'fiscal year' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*
- **Nie słowem zastrzeżonym przez szablon** — `True`, `False`, `None`, `true`, `false`, `none`, `not` i `self` są odczytywane jako coś innego niż Twoje dane: *Source name 'self' is a word the template reserves, so it can't be read as a name.*


## Czego szablon nie może uruchomić

Szablon jest renderowany we własnym prywatnym folderze, więc nie sięga poza swój raport: odczytuje tylko pliki z repozytorium raportów obszaru roboczego, nie może zapisać pliku i nie może pobrać pakietu. Ładuje się tylko to, co dostarcza PlaidCloud, na przykład pakiet kodów kreskowych stojący za `qr` i `barcode`.

Plik, o który prosi szablon, a którego nie ma w repozytorium, albo ścieżka, której żaden dysk nie pomieści, jest ostrzeżeniem wskazującym ją, a w jej miejsce używany jest pusty zastępnik. Zobacz [Template Files in Git](/pl/reference/workflow-steps/reports/typst-templates/files-in-git/#importy-obrazy-i-pliki-danych).

## Każde uruchomienie zastępuje poprzedni plik PDF

Przed renderowaniem raportu krok usuwa plik, który poprzednie uruchomienie zostawiło pod tym samym adresem. Raport, który się nie powiedzie lub w ogóle się nie rozpocznie, nie zostawia starego pliku PDF, który kolejny krok mógłby dostarczyć jako wynik tego uruchomienia. Plik, którego nie można usunąć, jest nadpisywany nowym. [Reports Batch](/pl/reference/workflow-steps/reports/reports-batch/) robi to samo dla każdego wiersza.

Krok bez szablonu do wyrenderowania również usuwa stary plik: nie wybrano szablonu, nie można ustalić jego ścieżki na podstawie zmiennych tego uruchomienia, nie jest to szablon Typst albo nie ma go w repozytorium. Krok niczego nie renderuje i kończy się ostrzeżeniem. Nowy plik PDF nie nadpisze wtedy starego, więc jeśli starego pliku nie można usunąć, krok kończy się niepowodzeniem.

## Gdy uruchomienie zatrzyma się przed zakończeniem

Gdy uruchomienie kroku zatrzyma się przed zakończeniem i zatrzyma się ponownie przy ponownej próbie, na przykład z powodu braku pamięci, błąd podaje przyczynę, tak jak w [Reports Batch](/pl/reference/workflow-steps/reports/reports-batch/#gdy-wiersz-się-nie-powiedzie).


## Przykłady

Brak przykładów...
