---
title: Zarządzanie tabelami i widokami
description: Zarządzaj tabelami i widokami w projektach PlaidCloud, w tym ich tworzeniem, konfiguracją, uprawnieniami i organizacją obiektów danych.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/projects/managing-tables-and-views.md
---

PlaidCloud umożliwia porządkowanie tabel i zarządzanie nimi, w tym etykietami. Tabele są dostępne dla wszystkich przepływów pracy w projekcie i mają wiele narzędzi i opcji.


Oprócz tabel PlaidCloud oferuje także widoki oparte na danych tabel. Korzystanie z widoków pozwala na natychmiastowe aktualizacje przy zmianach w tabelach źródłowych oraz oszczędza miejsce w magazynie danych.



Opcje obejmują:


* Ta sama tabela może istnieć w wielu ścieżkach hierarchii (hierarchie alternatywne)
* Tabele można oznaczać tagami, aby łatwiej je wyszukiwać i uwzględniać w procesach PlaidCloud
* Tabele można wersjonować
* Tabele można publikować, aby były dostępne dla wizualizacji pulpitów

PlaidCloud porządkuje tabele w systemie opartym na ścieżkach, podobnie jak nawigacja po serii folderów, co pozwala na elastyczniejszą i bardziej logiczną organizację tabel. W tym systemie tabele można przenosić w obrębie hierarchii albo tworzyć wiele odwołań do jednej tabeli z różnych miejsc hierarchii (hierarchie alternatywne). Zarządzanie tabelami tą metodą pozwala, aby struktura odzwierciedlała potrzeby operacyjne, raportowanie i kontrolę.



## Wyszukiwanie tabel


Użyj pola **Filtr** u dołu listy, obok liczby wierszy, aby przeszukiwać nazwy i etykiety tabel. Naciśnij **/** lub Ctrl/Cmd+F, aby do niego przejść. Ten sam filtr dotyczy drzewa i spłaszczonej listy. Przełącznik **Wszystkie | Opublikowane** obok filtra zawęża listę do opublikowanych tabel; domyślnie ustawiony jest na **Wszystkie** i działa zarówno w drzewie, jak i na liście płaskiej.


### Według przepływu pracy

Folder **Według przepływu pracy** na końcu karty **Tabele** grupuje tabele pod każdym przepływem pracy, który je odczytuje lub zapisuje. Otwórz przepływ pracy, aby zobaczyć jego tabele. Folder jest widokiem tych samych tabel, więc nie można z niego niczego przenieść ani skopiować.


### Według kolumny

Wybierz **Znajdź kolumnę** na pasku narzędzi karty **Tabele**, aby znaleźć tabele, które mają kolumnę o podanej nazwie. Wyszukiwanie obejmuje nazwy kolumn, a nie dane, więc jest szybkie, i znajduje tylko tabele, które zostały zbudowane. Okno otwiera się na ostatnim wyszukiwaniu uruchomionym w tym projekcie od jego otwarcia, jeśli jakieś uruchomiono.

Wpisz co najmniej dwa znaki, a wyniki będą się aktualizować w trakcie pisania, albo naciśnij Enter, aby wyszukać od razu. Gdy wyświetlane są wyniki dla wpisanego tekstu, Enter w polu wyszukiwania zaznacza podświetloną tabelę, tak jak w wierszu. Wybierz sposób dopasowania nazwy:

* **Dokładnie** — cała nazwa kolumny, bez rozróżniania wielkości liter
* **Zawiera** — część nazwy kolumny, bez rozróżniania wielkości liter. To ustawienie domyślne.
* **Przybliżone** — nazwy zbliżone, bez rozróżniania wielkości liter, spacji, podkreślników i innych separatorów, z tolerancją drobnych literówek. Najlepsze dopasowania są na początku.

Okno zapamiętuje ostatnio wybrany sposób dopasowania w tej przeglądarce. Gdy pole wyszukiwania jest puste, wyświetla Twoje pięć ostatnich wyszukiwań w projekcie w tej przeglądarce; wybierz jedno, aby uruchomić je ponownie. Wyszukiwanie jest uznawane za uruchomione i trafia na listę, gdy naciśniesz Enter, wybierzesz je z listy lub wykonasz akcję na jego wynikach.

Każda pasująca tabela to jeden wiersz z jej nazwą, ścieżką i pierwszymi trzema pasującymi kolumnami. Wiersz nad wynikami podaje liczbę dotychczas znalezionych tabel, gdy wyszukiwanie trwa. Gdy nic nie pasuje przy **Dokładnie** lub **Zawiera**, wybierz **Spróbować trybu Przybliżone?**, aby wyszukać ponownie w trybie **Przybliżone**. Jeśli wyszukiwanie się nie powiedzie lub zatrzyma się wcześniej, wybierz **Ponów**. Gdy nie udało się odczytać kolumn niektórych tabel, wyniki informują, że mogą być niekompletne.

Gdy wyniki zawierają więcej niż jedną nazwę kolumny, znaczniki nad listą wymieniają do 12 z nich, najczęstsze jako pierwsze, każdą wraz z liczbą tabel, które ją mają. Wybierz znacznik, aby wyświetlić tylko tabele z tą kolumną, i wybierz go ponownie, aby wyświetlić wszystkie.

Rozwiń wiersz, aby zobaczyć:

* **Pasujące kolumny** — każda pasująca kolumna wraz z jej typem, gdy jest to tekst, liczba całkowita, liczba, data, znacznik czasu lub wartość logiczna. Kolumna wyświetlona w kolorze ostrzeżenia ma inny typ w innych tabelach wyników; najedź na nią, aby zobaczyć typy.
* **Zasilana przez** — tabele odczytywane przez kroki, które zapisują tę tabelę, każda z nazwą kroku
* **Zasila** — tabele zapisywane przez kroki, które odczytują tę tabelę, każda z nazwą kroku

Wymienione są tylko kroki z tego samego projektu.

Aby działać na wynikach:

* Kliknij wiersz dwukrotnie lub naciśnij na nim Enter, aby zamknąć okno i zaznaczyć tę tabelę na karcie **Tabele**. Jeśli wyszukiwanie kolumn widoczne w drzewie lub przełącznik **Wszystkie | Opublikowane** ukrywa tabelę, zostaje ono wyczyszczone, a komunikat o tym informuje. Naciśnij Ctrl+Enter, a na komputerze Mac Cmd+Enter, aby zamiast tego otworzyć tabelę w Eksploratorze tabel. Klawisze strzałek w górę i w dół w polu wyszukiwania przechodzą między wierszami.
* Wybierz **Pokaż w drzewie**, aby zawęzić drzewo i spłaszczoną listę do tabel z wyników lub do tabel wybranego znacznika oraz otworzyć foldery drzewa, które je zawierają. Znacznik nad listą nazywa wyszukiwanie i podaje liczbę jego tabel. Wybierz znacznik, aby ponownie otworzyć wyszukiwanie, lub × na nim, aby pokazać wszystkie tabele. Odświeżenie karty **Tabele** uruchamia wyszukiwanie ponownie.
* Wybierz **Kopiuj**, aby skopiować wyświetlone tabele, po jednej w wierszu, z nazwą, ścieżką, pasującymi kolumnami i ich typami każdej tabeli rozdzielonymi tabulatorami.

**Pokaż w drzewie** i **Kopiuj** są dostępne, gdy wyszukiwanie zakończy się z co najmniej jedną tabelą.

Asystent AI połączony przez MCP znajduje te same tabele za pomocą `table_find(column=...)`. Dopasowuje całą nazwę, jej część, początek lub koniec albo zbliżone nazwy za pomocą `column_match='fuzzy'` i zwraca typy pasujących kolumn oraz, przy dopasowaniu przybliżonym, jak bliska jest najlepsza kolumna.


### Szukaj wartości

Aby sprawdzić, które tabele zawierają wartość, wybierz **Szukaj wartości w danych… (wolne)** z menu **Akcje** na karcie **Tabele** albo kliknij tabelę prawym przyciskiem myszy i wybierz tę opcję, aby przeszukać tylko tę tabelę. Wpisz wartość, wybierz **Zawiera**, aby dopasować część wartości, i kliknij **Szukaj**. Każda tabela zawierająca wartość jest wyświetlana wraz z kolumnami, w których występuje, i kilkoma pasującymi wartościami. Kliknij tabelę dwukrotnie lub naciśnij na niej Enter, aby otworzyć ją w **Eksplorator tabel**. Kolumna otwiera tabelę przefiltrowaną do pasujących wierszy.

Przed wyszukiwaniem warto wiedzieć, że:

* Wyszukiwanie odczytuje każdy wiersz każdej przeszukiwanej tabeli, więc może być bardzo wolne i zużywać dużo zasobów hurtowni danych. Okno ostrzega o tym, a przyciski wyszukiwania pozostają wyłączone do zakończenia wyszukiwania.
* Widzisz tylko wiersze, które możesz już otworzyć. Zabezpieczenia na poziomie wierszy obowiązują w każdym wyszukiwaniu.
* Historia zapytań Twojej hurtowni danych zapisuje wyszukiwane wartości.
* Wyszukiwanie obejmuje kolumny tekstowe tabel. Tabele, które nie zostały zbudowane, są pomijane i wymienione w ostrzeżeniu.
* Wyniki są zwracane stronami. Gdy wiersz stanu informuje, że wyszukiwanie zatrzymało się wcześniej, wybierz **Szukaj dalej**, aby kontynuować z tabelami, które nie zostały jeszcze przeszukane.

Asystent AI połączony przez MCP używa `table_value_search`. Zwraca tabele i kolumny, które zawierają wartość, a nigdy same wartości. Gdy w projekcie poprosisz asystenta AI o znalezienie wartości, Weave wysyła nazwy pasujących tabel i kolumn do dostawcy modelu językowego.



## Importuj plik CSV

**Aby zamienić plik CSV w nową tabelę w tym projekcie:**

1. Przeciągnij plik z komputera na listę **Tabele** projektu albo wybierz **Nowy** > **Tabela z pliku CSV** na pasku narzędzi i upuść plik w polu lub kliknij **Wybierz plik CSV**.
2. PlaidCloud przesyła plik na Twój **Personal Temp Drive** lub, jeśli go nie masz, na **Temp Drive** obszaru roboczego i importuje go do nowej tabeli na najwyższym poziomie listy, nazwanej od pliku: `Sales Data.csv` staje się `sales_data`. Jeśli projekt ma już tabelę o tej nazwie, nowa otrzymuje numer, na przykład `sales_data_2`.
3. Lista odświeża się z zaznaczoną nową tabelą, a **Twoje dane w skrócie** otwiera się na niej. To, co pokazuje panel, opisano w [Zacznij od własnego pliku CSV](/pl/get-started/quickstart/#zacznij-od-własnego-pliku-csv).

Akceptowane są tylko pliki z rozszerzeniem `.csv`. Potrzebujesz uprawnienia do tworzenia tabel i zapisu w magazynie dokumentów, a zablokowany projekt nie przyjmuje pliku CSV do czasu odblokowania. Jeśli import się nie powiedzie, okno podaje powód, a projekt pozostaje bez zmian. PlaidCloud usuwa przesłany plik z dysku tymczasowego po zakończeniu importu, niezależnie od tego, czy się powiódł; w przeciwnym razie dysk tymczasowy usuwa go po dobie. Import, który nie otrzymuje odpowiedzi, ponieważ połączenie zostało przerwane lub przekroczyło limit czasu albo zwrócony został błąd bramy bez własnego komunikatu PlaidCloud, zachowuje przesłany plik, ponieważ import może się jeszcze zakończyć; dysk tymczasowy usuwa go po dobie.

## Przenoszenie


**Aby przenieść tabelę:**


1. Przeciągnij ją do folderu, w którym ma się znajdować

Aby przenieść tabelę na najwyższy poziom projektu, przeciągnij ją na puste miejsce pod ostatnim wierszem. W selektorach folderów `/` oznacza najwyższy poziom projektu.

## Zmiana nazwy


**Aby zmienić nazwę tabeli:**


1. Kliknij tabelę prawym przyciskiem myszy
2. Wybierz opcję zmiany nazwy
3. Wpisz nową nazwę i zapisz
4. Tabela otrzymała nową nazwę, ale zachowuje swój pierwotny unikatowy identyfikator.

## Czyszczenie


**Aby wyczyścić tabelę:**


1. Kliknij tabelę prawym przyciskiem myszy
2. Wybierz **Wyczyść tabelę**



## Usuwanie


**Aby usunąć tabelę:**


1. Zaznacz tabele w hierarchii
2. Otwórz **Akcje** i wybierz **Usuń wybrane tabele**
3. Operacja usuwania sprawdzi, czy tabela jest używana przez kroki przepływu pracy lub widoki. Jeśli tak, pojawi się prośba o usunięcie tych powiązań, zanim usunięcie będzie możliwe.
4. Nieużywane tabele są wymienione w oknie **Potwierdź usunięcie tabeli**, każda z nazwy wraz z folderami, w których się znajduje, na przykład *Sales (lokalizacja: /Finance, /Archive)*. Tabela znajdująca się w kilku folderach jest wymieniona i usuwana jeden raz. Kliknij **Usuń tabele**, aby je usunąć.

*Uwaga: tabele można też usunąć w trybie wymuszonym. Wymuszone usunięcie tabel pozostawia uszkodzone odwołania, dlatego należy z niego korzystać oszczędnie.*


### Ostatni odczyt

Okno usuwania, które otwiera się dla tabeli będącej w użyciu, pokazuje, kiedy tabela była ostatnio odczytywana, na przykład **Last read 3 days ago by** osoba lub krok, dzięki czemu można odróżnić tabelę, której nikt nie używa, od takiej, która nadal jest w użyciu. PlaidCloud pobiera te informacje z historii zapytań Twojej hurtowni danych i pomija odczyty wykonywane przez własne działania porządkowe.

| Hurtownia danych | Co jest potrzebne |
| --- | --- |
| Snowflake | Odczyty pochodzą z Access History, które Snowflake rejestruje z opóźnieniem do około 3 godzin. Rola połączenia wymaga roli bazy danych `SNOWFLAKE.GOVERNANCE_VIEWER` (działa też `IMPORTED PRIVILEGES` w bazie danych `SNOWFLAKE`). Wersja Snowflake Standard nie ma Access History. |
| Databricks | Odczyty pochodzą z tabeli pochodzenia danych, którą Databricks również rejestruje z opóźnieniem, więc niedawny odczyt może jeszcze się nie pojawić. Tożsamość połączenia wymaga `USE CATALOG` w `system`, `USE SCHEMA` w `system.access` i `SELECT` w `system.access.table_lineage`. |
| PlaidCloud Lakehouse | Odczyty pochodzą z własnej historii zapytań lakehouse, przechowywanej przez 90 dni, i nie trzeba niczego przyznawać. Rejestrowanie zaczyna się w miarę aktualizacji poszczególnych obszarów roboczych, więc odczyt sprzed tego momentu nie jest liczony. Widok rejestruje tylko własną nazwę, więc odczyt przez widok nie jest liczony jako odczyt tabel, na których się opiera. |

Gdy łączysz hurtownię danych, [sprawdzenie połączenia](/pl/guides/connections/external-lakehouse/#3-sprawdź-a-następnie-użyj) zaleca każde z tych uprawnień, którego brakuje, wraz z instrukcją do uruchomienia. Są zalecane, a nie wymagane: bez nich hurtownia danych się łączy, a okno pokazuje **Read history incomplete**.

Gdy PlaidCloud nie może odczytać całej historii, wiersz mówi **Read history incomplete** i nigdy nie zgłasza w jego miejsce „brak odczytów”. Każdy, kto ma bezpośredni dostęp SQL do Twojej hurtowni danych, może ustawić tag sesji, który zmienia sposób oznaczania jego własnych odczytów.

Asystent AI połączony przez MCP otrzymuje tę samą odpowiedź z `table_describe(include=['last_read'])`.



## Wyświetlanie kolumn tabeli


Zaznaczenie tabeli otwiera jej panel szczegółów. Sekcja **Kolumny** wyświetla każdą kolumnę z jej **Typ** i **Opis**, przy czym opis pochodzi z **Właściwości kolumny**. Wskaż wiersz, aby przeczytać długi opis w całości.

Tabela, której w danej chwili nie ma w hurtowni danych, ponieważ jej dane wygasły lub żaden krok jej nie zbudował, nie ma kolumn do wyświetlenia. Sekcja informuje o tym i pokazuje, ile kolumn ma tabela. Uruchom krok, który zapisuje tabelę, aby wyświetlić kolumny.


## Sprawdzanie, gdzie tabela jest używana


Zaznaczenie tabeli otwiera jej panel szczegółów, który wyświetla kroki przepływu pracy mające z nią styczność:


* **Tabela utworzona przez** — kroki, które zapisują do tabeli
* **Tabela wnosi wkład do** — kroki, które z niej odczytują
* **Może odwoływać się do tej tabeli** — kroki, które docierają do tabeli przez zmienną, której nie można rozwiązać. Ta sekcja pojawia się tylko wtedy, gdy takie kroki istnieją.


Zaznaczenie innej tabeli od razu czyści te listy. Krok w innym projekcie, który współdzieli dane tego projektu, taki jak krok **Import: zewnętrzna tabela projektu** odczytujący tę tabelę, jest również wymieniony, bez nazwy i przepływu pracy, ponieważ możesz nie mieć dostępu do tego projektu. Takie kroki mogą pojawić się chwilę po pozostałych.


Krok może wskazywać tabelę wprost albo docierać do niej przez ścieżkę zawierającą zmienną, na przykład `/Periods/{period}/Sales`. Gdy ta zmienna ma bieżącą wartość, krok pojawia się na pierwszych dwóch listach z ikoną informacji obok. Najedź na wiersz, aby zobaczyć ścieżkę w postaci, w jakiej krok ją przechowuje.


Traktuj te wiersze jako słabszą odpowiedź, którą są. Opisują to, czego dotknęłoby uruchomienie rozpoczęte teraz — a nie wszystko, co kiedykolwiek miało styczność z tabelą. Zmień zmienną, a odczytana zostanie inna tabela.


Niektórych zmiennych nie można rozwiązać. Albo nic w ogóle nie ustawiło zmiennej, albo wartość używana przez uruchomienie nie pochodzi z tego, co jest zapisane — Worklow Loop pobiera zmienne z danych podczas iteracji, krok Set Variable przypisuje w trakcie uruchomienia, makro otrzymuje zmienne od dowolnego kroku, który je wywołuje, a uruchomienie rozpoczęte przez czujnik niesie własne szczegóły tego czujnika. W każdym z tych przypadków to, co jest zapisane między uruchomieniami, pozostaje po ostatnim, a nie jest wartością godną zaufania. Zamiast rozwiązywać je do tabeli, która może być niewłaściwa, PlaidCloud wymienia kroki z nazwy w sekcji **Może odwoływać się do tej tabeli**, wraz ze zmienną, której nie mógł rozwiązać, abyś mógł je otworzyć i sprawdzić.


Krok, którego Twoja rola nie może zobaczyć, jest nadal wymieniony, abyś wiedział, że tabela jest używana, ale bez nazwy i przepływu pracy, i nie możesz go otworzyć. Nadal liczy się przy usuwaniu tabeli. Krok, który możesz zobaczyć, jest wymieniony bez przepływu pracy ukrytego przed Twoją rolą. Przed Architektem nic nie jest ukryte.


*Uwaga: gdy usuwasz tabele z listy **Tabele**, krok docierający do tabeli przez ścieżkę, ze zmienną lub bez niej, jest uznawany za jej użytkownika, nawet gdy jego zmiennej nie można rozwiązać. Okno usuwania wymienia krok, a usunięcie przebiega tylko wtedy, gdy je wymusisz.*



## Tworzenie nowej struktury katalogów


**Aby dodać nowy folder:**


1. Kliknij przycisk Nowy folder na pasku narzędzi

**Aby dodać folder do istniejącego folderu:**


1. Kliknij folder prawym przyciskiem myszy
2. Wybierz Nowy folder

Gdy zaznaczenie znajduje się w folderze, okno z prośbą o nazwę nowego folderu zawiera także opcję **Utwórz na najwyższym poziomie**. Zaznacz ją, aby umieścić nowy folder na najwyższym poziomie projektu.


## Wyświetlanie danych (Eksplorator tabel)


Dane tabel wyświetla się za pomocą Eksploratora danych. Eksplorator danych udostępnia widok siatki danych oraz podsumowanie wartości i statystyk kolumna po kolumnie. Dostępne jest filtrowanie metodą wskaż i kliknij oraz eksport do znanych formatów plików. Wybrane filtry można też zapisać jako krok Extract do użycia w przepływie pracy.



## Publikowanie tabeli na potrzeby raportowania


Wizualizacje pulpitów są celowo ograniczone do tabel, które zostały opublikowane. Przy publikowaniu tabeli można podać unikatową nazwę, która może wyróżniać dane. Może to być przydatne, gdy tabela ma mniej czytelną nazwę w części przepływu pracy, która ją wygenerowała, a potrzebuje wyraźniejszej nazwy dla osób budujących pulpity.


Opublikowane tabele nie mają powiązanych ścieżek. Pojawiają się jako lista tabel do użycia w obszarze pulpitów.



## Oznaczanie tabeli dla ról przeglądających


Wyświetlanie tabel przez różne role można kontrolować, klikając pola wyboru Eksplorator lub Menedżer. Jeśli trzeba zaktualizować wiele tabel, zaznacz tabele w hierarchii i wybierz żądaną rolę przeglądającą z menu Akcje na górnym pasku narzędzi.



## Notatki opisujące zawartość tabeli


Dodaj notatkę do tabeli, aby ułatwić zrozumienie danych.



## Wyświetlanie kształtu, rozmiaru i czasu ostatniej aktualizacji tabeli


Liczba wierszy, kolumn i rozmiar danych każdej tabeli są pokazane w hierarchii tabel. W przypadku bardzo dużych tabel (wiele milionów wierszy) liczba wierszy może być szacowana i wyświetlany jest wskaźnik przybliżonej liczby wierszy.



## Wyświetlanie dodatkowych atrybutów tabeli


**Aby wyświetlić i edytować inne atrybuty tabeli:**


1. Zaznacz tabelę
2. Kliknij, aby wyświetlić formularz kontekstowy tabeli po prawej stronie.


## Ustawianie klucza klastrowania


Klucz klastrowania wskazuje kolumny, według których zorganizowane są dane tabeli, dzięki czemu zapytania filtrujące po nich działają szybciej. Klucz przyjmują tabele Snowflake, Databricks i Databend; w każdej innej hurtowni danych klucz jest odrzucany z komunikatem wskazującym hurtownię danych projektu. Tabela Databricks przyjmuje najwyżej cztery kolumny, ponieważ Databricks używa liquid clustering. W Snowflake klucz klastrowania włącza Automatic Clustering, który zużywa kredyty.

**Aby ustawić klucz klastrowania:**


1. Zaznacz tabelę na liście **Tabele** i wybierz **Wyświetl/edytuj szczegóły tabeli**.
2. W sekcji **Klucz klastrowania** wybierz kolumnę z listy i kliknij **Dodaj**. Powtórz dla każdej kolumny; kolejność kolumn ma znaczenie. Przyciski ze strzałkami obok kolumny przesuwają ją w górę lub w dół, a jej przycisk usuwania wyjmuje ją z klucza.
3. Kliknij **Aktualizuj**. Usunięcie wszystkich kolumn i kliknięcie **Aktualizuj** usuwa klucz.

**Klucz klastrowania** pojawia się tylko dla tabeli, która już istnieje i ma dane w hurtowni danych, a nie dla tworzonej ani dla widoku, w projekcie w Snowflake, Databricks lub Databend. Bez roli `analyze.table.write` jest tylko do odczytu. Jeśli tabela się zapisze, ale klucz nie, okno pozostaje otwarte z komunikatem *Tabela została zapisana, ale jej klucz klastrowania nie:* i przyczyną; kliknij **Aktualizuj**, aby spróbować ponownie.

Klucz jest ustawiany na tabeli w hurtowni danych od razu. Tabela, która nie ma jeszcze danych w hurtowni danych, nie pokazuje grupy **Klucz klastrowania**; nadaj jej klucz przez REST lub przez agenta AI, a zapisze klucz i zastosuje go, gdy tabela zostanie utworzona. PlaidCloud zachowuje klucz, gdy odtwarza lub kopiuje tabelę, także przy kopiowaniu projektu do innego w tej samej hurtowni danych. W Snowflake zachowuje klucz również po przywróceniu tabeli do wcześniejszej wersji lub przełączeniu jej gałęzi. Kolumna klucza, której nowa tabela już nie ma, jest pomijana.

Przez REST `PUT /rest/v1/analyze/table/cluster-by` przyjmuje `project_id`, `table_id` i `keys`, a pusta lista `keys` usuwa klucz; wymaga uprawnienia `analyze.table.write`. Utworzenie tabeli przez REST przyjmuje `cluster_by`. Agent AI ustawia klucz przez `cluster_by` w `table_upsert`, który tworzy tabelę z kluczem lub zmienia go w istniejącej tabeli. Widok jest odrzucany.

## Optymalizacja tabeli

W lakehouse StarRocks PlaidCloud zapisuje każdą tabelę jako skompresowany algorytmem zstd plik Parquet, który zajmuje mniej miejsca niż pliki nieskompresowane. Kompresja dotyczy nowych zapisów. Istniejące pliki tabeli zmieniają się, gdy przepływ pracy następnym razem nadpisze lub zastąpi tabelę albo gdy ją zoptymalizujesz.

Akcja `optimize` przepisuje wszystkie pliki danych tabeli w miejscu. Lista **Tabele** nie ma dla niej polecenia; użyj REST lub agenta AI. To nie jest **Optymalizacja…** w menu opublikowanej tabeli; zobacz [Wybór zasad optymalizacji tabeli](/pl/guides/data/publish/#wybór-zasad-optymalizacji-tabeli).

- `POST /rest/v1/analyze/table/table-action` z `project_id`, `table_id` i `action` ustawionym na `optimize`. Wymaga uprawnienia `analyze.table.write`, a Eksplorator projektu jest odrzucany.
- `table_optimize` z `action` ustawionym na `optimize`, dla agenta AI.

PlaidCloud sprawdza, czy nazwa jest tabelą projektu; widok lub nieistniejąca nazwa jest odrzucana z komunikatem *Nie można zoptymalizować „…”: to nie jest tabela w tym projekcie.* W przeciwnym razie od razu odpowiada `status` `started` i przepisuje pliki w tle, co w przypadku dużej tabeli trwa wiele godzin. Przepisywanie, które trwa dłużej niż 4 godziny, jest zatrzymywane i kończy się niepowodzeniem. Jeśli zoptymalizujesz tę samą tabelę ponownie, gdy jej przepisywanie trwa, odpowiedź brzmi `running` i nic więcej nie jest uruchamiane, niezależnie od tego, który serwer otrzymał żądanie. Każdy serwer wykonuje jedno przepisywanie naraz, więc przepisywanie innej tabeli może sprawić, że Twoje będzie czekać.

Tabela zachowuje swoją historię, blokady, gałęzie i właściwości.

Jeśli tabela zmieni się w trakcie przepisywania, nic nie zostanie przepisane, a wynikiem jest `changed`. Uruchom `optimize` ponownie, gdy w tabeli nic się nie dzieje.

Przez 7 dni po zakończeniu optymalizacji tabeli każda odpowiedź `optimize` dla tej tabeli zawiera `last_result`: jego `status` (`success`, `changed` lub `failed`) oraz `finished_at`, czyli czas zakończenia. Nieudane przepisywanie jest także zapisywane w dzienniku przez PlaidCloud. Ponowne zapytanie uruchamia kolejne przepisywanie, chyba że jedno już trwa.

Wcześniejsze pliki pozostają we wcześniejszych wersjach tabeli, więc tabela przechowuje oba zestawy do czasu wygaśnięcia tych wersji. Miejsce w magazynie najpierw rośnie, a maleje dopiero po ich wygaśnięciu, i nie wtedy, gdy zatrzymuje je blokada; zobacz [Historia i time travel](/pl/guides/projects/managing-storage/#historia-i-time-travel).

W projekcie Databend `optimize` kompaktuje tabelę, zanim odpowie, a dostępne są także `find_candidates` i `recluster`. W StarRocks nie są dostępne. W każdym innym magazynie danych `optimize` jest odrzucane; agent AI otrzymuje odpowiedź `not_supported_for_dialect`.

## Duplikowanie tabeli


**Aby zduplikować tabelę:**


1. Zaznacz tabelę.
2. Na pasku narzędzi kliknij **Akcje** › **Duplikuj wybrane tabele**.

Kopia jest niezależna od oryginału: nie przejmuje kroków oryginału ani jego opublikowanej nazwy.


## Tworzenie aplikacji Panel z tabeli


Zaznacz tabelę lub widok i wybierz **Utwórz aplikację Panel** z menu **Nowy** lub z menu prawego przycisku myszy. Otwiera się okno **Nowa aplikacja Studio** z już wybranym projektem i tabelą. Aplikacja przyjmuje nazwę tabeli; zmień ją, jeśli chcesz, a następnie wybierz **Utwórz**, a Panel Studio otworzy ją z Weave gotowym do zbudowania jej pierwszej strony. Polecenie jest dostępne, gdy zaznaczysz pojedynczą tabelę lub widok, masz dostęp do edycji projektu, a projekt nie jest tylko do odczytu. Zobacz [Tworzenie aplikacji Panel](/pl/guides/panel-apps/creating/#zacznij-od-tabeli).


## Co przechowują tabele


Lista **Tabele** pokazuje kolumny **Dane bieżące**, **Historia**, **Dni Time Travel** i **Uwaga** obok rozmiaru każdej tabeli. **Dni Time Travel** to własne ustawienie tabeli; **1** oznacza, że używa ustawienia domyślnego projektu. Pasek stanu pod listą podaje sumę dla projektu: ile przechowuje, w tym ile to dane bieżące, a ile historia. Rozmiary oznaczone jako **Szacunkowo** pochodzą z kształtu tabeli, dopóki PlaidCloud ich nie zmierzy.

Wybierz **Magazyn** z menu **Akcje**, aby otworzyć okno **Magazyn** projektu z sugestiami zwolnienia miejsca i ustawieniami time travel. Zobacz [Zarządzanie magazynem](/pl/guides/projects/managing-storage/#okno-magazyn-dla-projektu).


## Tworzenie edytora danych z tabeli


Tabelę można zamienić w skonfigurowany edytor danych w jednym kroku — zaznacz tabelę i wybierz **Utwórz edytor danych z tabeli** z menu **Nowy** lub z menu prawego przycisku myszy. PlaidCloud analizuje kolumny tabeli i wstępnie buduje kontrolki wprowadzania edytora. Szczegóły opisano w [Tworzenie edytora danych z tabeli](/pl/guides/projects/managing-data-editors/#tworzenie-edytora-danych-z-tabeli).
