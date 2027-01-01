---
title: Kroki importu
description: Kroki przepływu pracy, które wprowadzają dane z zewnętrznych źródeł do tabel projektu.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/import/index.md
---

Kroki przepływu pracy, które wprowadzają dane z zewnętrznych źródeł do tabel projektu.

Import pliku sprawdza zapytanie, które ładuje jego tabelę docelową, zanim zostanie uruchomione. Zapytanie zawierające cokolwiek innego niż zwykła instrukcja SQL na typowanych kolumnach jest odrzucane, zanim tabela docelowa zostanie utworzona, zastąpiona lub załadowana, więc tabela pozostaje dokładnie taka, jaka była.

Większość importów, które zastępują wiersze swojej tabeli, najpierw ładuje nowe wiersze, a zajmują one miejsce wierszy tabeli dopiero po załadowaniu wszystkich. Taki import, jeśli kończy się niepowodzeniem, niezależnie od tego, czy jest to import pliku, czy pobranie danych z bazy danych lub innego systemu, pozostawia tabelę i jej wiersze bez zmian. [Import Access](/pl/reference/workflow-steps/import/import-access/) nie zastępuje żadnej ze swoich tabel, dopóki nie załadują się wszystkie. Niektóre kroki opróżniają swoją tabelę przed jej załadowaniem, więc krok, który kończy się niepowodzeniem podczas ładowania, pozostawia ją pustą: na przykład krok [Importuj XML](/pl/reference/workflow-steps/import/import-xml/), który odczytuje **Jeden wiersz na element**, krok [Import Project Variables](/pl/reference/workflow-steps/import/import-project-variables/) z niezaznaczoną opcją **Dołącz do istniejących danych**, krok [Import Fusion Bulk Extract](/pl/reference/workflow-steps/oracle-fusion/import-fusion-bulk-extract/) i krok [Import D365 F&O Entity](/pl/reference/workflow-steps/dynamics-365-fo/import-d365fo-entity/) z eksportem zbiorczym. Zapytanie, które nie zwraca wierszy, w [Importuj SQL](/pl/reference/workflow-steps/import/import-sql/) pozostawia tabelę pustą, a krok zgłasza ostrzeżenie *Zapytanie nie zwróciło żadnych wierszy.* W [Importuj zewnętrzne tabele bazy danych](/pl/reference/workflow-steps/import/import-external-database-tables/) takie zapytanie pozostawia swoją tabelę pustą. Pobranie, które nie znajduje niczego przygotowanego w ścieżce, z której ładuje, pozostawia tabelę bez zmian, a krok taki jak Importuj SQL lub import REST API zgłasza ostrzeżenie z tą ścieżką.

Brakujący plik źródłowy nie jest błędem. Import wyświetla ostrzeżenie ze ścieżką i pozostawia tabelę docelową pustą, z zadeklarowanymi kolumnami, dzięki czemu kolejne kroki odczytują zero wierszy. Dotyczy to importów CSV, Excel, JSON, plików o stałej szerokości, YXDB, dBASE, ORC, Avro, Parquet, XML oraz wyodrębnień Db2. Import XML ze znacznikami tworzy pustą tabelę tylko dla każdego znacznika, który deklaruje pola. Importy archiwów i Access również wyświetlają ostrzeżenie, ale nie deklarują kolumn, więc nie tworzą tabeli. Import archiwum, który znajduje pliki przez wyszukiwanie dokumentów, nie wyświetla ostrzeżenia o brakującym pliku.

Import pliku, który odczytuje swój plik, ale nie ładuje żadnych rekordów, kończy się ostrzeżeniem wskazującym ścieżkę pliku.

To samo dotyczy czasu przed uruchomieniem kroku. **Wypełnij** w mapowaniu importu pliku oraz odczyt kolumn pliku przez REST API lub asystenta AI odpowiadają *Brak danych do wypełnienia* (pusta lista kolumn w API) z ostrzeżeniem wskazującym ścieżkę, gdy plik nie istnieje lub jest pusty, zamiast błędu. Import brakującego pliku do nowej tabeli lub kroku z Dokumentów niczego nie tworzy, oznacza plik jako **pominięto** i wyświetla ostrzeżenie wskazujące ścieżkę.

## Kroki

- [Importuj Access](/pl/reference/workflow-steps/import/import-access/)
- [Importuj Alteryx YXDB](/pl/reference/workflow-steps/import/import-alteryx-yxdb/)
- [Importuj archiwum](/pl/reference/workflow-steps/import/import-archive/)
- [Importuj Avro](/pl/reference/workflow-steps/import/import-avro/)
- [Importuj CSV](/pl/reference/workflow-steps/import/import-csv/)
- [Importuj Delta Lake](/pl/reference/workflow-steps/import/import-delta/)
- [Importuj wyodrębnienie DB2](/pl/reference/workflow-steps/import/import-db2-extract/)
- [Krok Import dBASE](/pl/reference/workflow-steps/import/import-dbf/)
- [Importuj Excel](/pl/reference/workflow-steps/import/import-excel/)
- [Krok Import Delimited](/pl/reference/workflow-steps/import/import-delimited/)
- [Importuj zewnętrzne tabele bazy danych](/pl/reference/workflow-steps/import/import-external-database-tables/)
- [Importuj plik o stałej szerokości](/pl/reference/workflow-steps/import/import-fixed-width/)
- [Importuj Arkusz kalkulacyjny Google](/pl/reference/workflow-steps/import/import-google-spreadsheet/)
- [Krok Import HDF](/pl/reference/workflow-steps/import/import-hdf/)
- [Importuj JSON](/pl/reference/workflow-steps/import/import-json/)
- [Importuj Kafka](/pl/reference/workflow-steps/import/import-kafka/)
- [Importuj Monday](/pl/reference/workflow-steps/import/import-monday/)
- [Importuj MongoDB](/pl/reference/workflow-steps/import/import-mongodb/)
- [Importuj ORC](/pl/reference/workflow-steps/import/import-orc/)
- [Importuj Parquet](/pl/reference/workflow-steps/import/import-parquet/)
- [Krok Import Project Table](/pl/reference/workflow-steps/import/import-project-table/)
- [Krok Import Project Variables](/pl/reference/workflow-steps/import/import-project-variables/)
- [Krok Import Quandl](/pl/reference/workflow-steps/import/import-quandl/)
- [Krok Import Singer Source](/pl/reference/workflow-steps/import/import-singer/)
- [Krok Import SPSS](/pl/reference/workflow-steps/import/import-spss/)
- [Importuj SQL](/pl/reference/workflow-steps/import/import-sql/)
- [Krok Import Stata](/pl/reference/workflow-steps/import/import-stata/)
- [Importuj XML](/pl/reference/workflow-steps/import/import-xml/)
- [Przywróć tabele](/pl/reference/workflow-steps/import/restore-tables/)
