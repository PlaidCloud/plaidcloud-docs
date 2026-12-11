---
title: Dziennik zabezpieczeń
description: Sprawdź, kto dodał, zmienił, usunął lub wyświetlił członków, dostęp i obiekty w obszarze roboczym, zawężaj listę według kategorii, członka, akcji lub tekstu, czytaj dalej wstecz, otwieraj szczegóły zdarzenia i eksportuj okres do pliku CSV.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/administration/access/security-log.md
---

**Dziennik zabezpieczeń** wyświetla, kto dodał, zmienił, usunął lub wyświetlił członków, dostęp i obiekty w obszarze roboczym, od najnowszych, pogrupowane według dni. Otwórz go, wybierając **Dziennik zabezpieczeń** w sekcji **Zabezpieczenia** na pasku bocznym karty **Tożsamość**.

## Kto może go zobaczyć

Dziennik zabezpieczeń wymaga uprawnienia `identity.security_log.read`, tego samego co [Raporty użycia](/pl/administration/access/usage-reports/#kto-może-je-zobaczyć). Bez niego pozycja paska bocznego nie jest wyświetlana.

To samo uprawnienie pokazuje **Ostatnie zdarzenia zabezpieczeń** na **Przegląd** obszaru Tożsamość: pięć najnowszych zdarzeń z ostatnich 7 dni.

## Wybór okresu

Nagłówek strony zawiera okresy **7 dni**, **30 dni**, **90 dni**, **Ten rok** i **Niestandardowy…** oraz przycisk **Odśwież** (okrągłe strzałki).

- **7 dni**, **30 dni** i **90 dni** kończą się dziś i zaczynają o północy ich pierwszego dnia, w Twojej strefie czasowej.
- **Ten rok** to ostatnie 365 dni, wraz z dniem dzisiejszym. Ładuje się po trzy miesiące naraz, od najnowszych, a komunikat nad listą mówi, jak daleko sięgnęło ładowanie. Przycisk z nazwami miesięcy, na przykład **Wczytanie: czerwiec – sierpień**, ładuje trzy wcześniejsze miesiące. Aby uzyskać cały rok naraz, [wyeksportuj go](#eksport-do-pliku-csv).
- **Niestandardowy…** pokazuje **Od** i **Do**. Okres trwa od początku wcześniejszego dnia do końca późniejszego.

Dziennik zabezpieczeń otwiera się na ostatnich 7 dniach lub na ostatnim z okresów **7 dni**, **30 dni**, **90 dni** i **Ten rok**, który wybrano. **Odśwież** czyta okres ponownie, a okres wybrany jednym z tych czterech znów sięga do dziś.

Ekran czyta okres stronami i pokazuje zdarzenia w miarę ich napływania. Dopóki nie odczyta całego okresu, nagłówek listy liczy zdarzenia *w dotychczas wczytanych dniach*. Po odczytaniu całego okresu liczy zdarzenia okresu, a notatka obok licznika mówi *Od najnowszych · czasy w strefie czasowej użytkownika*. Jeśli strony nie można załadować, ekran zachowuje to, co ma, mówi, których zdarzeń nie udało się załadować, i pozwala spróbować ponownie.

## Czytanie dalej wstecz

Pasek pod listą mówi, jak daleko wstecz sięgnęło ładowanie, a po odczytaniu całego okresu — *To wszystko od … do …*.

- **Pokaż 7 poprzednich dni** dodaje siedem dni poprzedzających okres widoczny na ekranie, zachowując to, co jest już załadowane. Pojawia się po załadowaniu całego okresu oraz wtedy, gdy okres nie ma zdarzeń.
- **Przejdź do daty…** otwiera kalendarz. Wybrany dzień staje się ostatnim z siedmiu pokazanych dni, a filtry są czyszczone.

## Zawężanie listy

Rząd chipów sortuje zdarzenia na kategorie: **Wszystkie**, **Członkowie i administratorzy**, **Grupy**, **Dostęp i udostępnianie**, **Obiekty**, **Klienci API** i **Tabele i dane**. Każdy chip liczy załadowane zdarzenia, które pozostawiają pozostałe filtry, więc wybór chipa nie zmienia liczników.

| Chip | Czego dotyczą jego zdarzenia |
|---|---|
| **Członkowie i administratorzy** | Członków |
| **Grupy** | Grup zabezpieczeń |
| **Dostęp i udostępnianie** | Dostępu do projektu, udostępniania danych i dostępu do magazynu danych |
| **Klienci API** | Klientów API |
| **Tabele i dane** | Tabel, przestrzeni nazw, klonów tabel, użytkowników Lakehouse, zapytań, restartów obliczeń i przywróceń tabel |
| **Obiekty** | Projektów, scalań projektów, agentów, sond agentów, ustawień Weave, połączeń z danymi, środowisk, magazynów danych, raportów użycia, powiadomień, eksportów Dziennika zabezpieczeń i wszystkiego innego, co zapisuje dziennik |

Kolumna **Co** nazywa to, czego dotyczy każde zdarzenie.

Pod chipami:

- **Szukaj** znajduje tekst w komunikacie, nazwie lub adresie e-mail członka albo w rodzaju zapisanym w dzienniku, na przykład `lakehouse.table`, bez względu na wielkość liter.
- **Członek** to **Dowolna osoba** lub jeden z członków wymienionych w załadowanych zdarzeniach.
- **Akcja** to **Dowolna akcja**, **Dodano**, **Zmieniono**, **Usunięto** lub **Wyświetlono**.

Chipy, **Szukaj**, **Członek** i **Akcja** zawężają zdarzenia już załadowane. Gdy żadne nie pasuje po załadowaniu całego okresu, **Wyczyść filtry** pokazuje je ponownie wszystkie.

## Czytanie listy

Lista ma kolumny **Czas**, **Członek**, **Akcja**, **Co** i **Szczegóły**. Każdy dzień zaczyna się od swojej daty, z oznaczeniem *Dziś* lub *Wczoraj*, gdy ma zastosowanie, oraz liczbą zdarzeń. Dzień, w którym zatrzymało się ładowanie, liczy swoje zdarzenia *dotychczas*. Zdarzenie wykonane przez konto usługi wymienia je z nazwą tego, w czyim imieniu działa:

- Konto usługi projektu jest pokazane jako nazwa jego projektu i angielskiego oznaczenia *(project service account)*, na przykład *Budget (project service account)*. Używa bieżącej nazwy projektu.
- Konto usługi agenta jest pokazane jako nazwa, jaką agent miał w chwili utworzenia, i angielskie oznaczenie *(agent service account)*.
- Klient API członka jest pokazany jako nazwa klienta i angielskie oznaczenie z członkiem, który jest jego właścicielem, na przykład *Reporting (API client of Ada Lovelace)*.
- Każde inne konto usługi jest pokazane jako nazwa klienta i angielskie oznaczenie *(service account)*.

Plik CSV nazywa konta usługi w ten sam sposób. Członek lub konto usługi, którego PlaidCloud nie może znaleźć, na przykład konto usługi projektu po trwałym usunięciu projektu, jest pokazany jako *Nieznany członek*, a w pliku CSV jako `User "<id>" - Not Found`.

Gdy jeden członek wykonuje tę samą akcję na wielu elementach jednego rodzaju w ciągu tej samej minuty, są one jednym wierszem, na przykład *Usunięto – tabele: 104*. **Pokaż wszystkie (104)** wyświetla je pod nim, a **Ukryj** składa je z powrotem.

Lista pokazuje po 300 wierszy naraz. **Pokaż kolejne wiersze: 300**, lub tyle, ile zostało, pokazuje kolejne.

## Otwieranie zdarzenia

Wybierz wiersz, aby otworzyć **Szczegóły zdarzenia**. W przypadku wiersza, który reprezentuje wiele zdarzeń, wybierz jeden z wierszy wyświetlonych przez **Pokaż wszystko**.

**Szczegóły zdarzenia** pokazują:

- **Kiedy**: data i godzina w Twojej strefie czasowej, z godziną w UTC.
- **Członek**: kto to zrobił, wraz z adresem e-mail, jeśli go ma. W przypadku członka, którego PlaidCloud nie może znaleźć, pokazywany jest jego identyfikator.
- **Akcja**: akcja i to, na czym ją wykonano.
- **Szczegóły**: komunikat zdarzenia. Komunikat ustrukturyzowany jest rozłożony po jednej wartości w wierszu.

Gdy zdarzenie wymienia członka, **Zobacz zdarzenia tego członka** obok niego czyta tylko zdarzenia tego członka z okresu widocznego na ekranie, z wyczyszczonymi filtrami. Komunikat nad listą mówi o tym, a **Pokaż wszystkich** czyta ponownie zdarzenia wszystkich.

**Kopiuj jako tekst** kopiuje zdarzenie do schowka. **Pokaż zdarzenia z okolic tego czasu** otwiera okres od dnia przed zdarzeniem do dnia po nim, z wyczyszczonymi filtrami i zaznaczonym wierszem zdarzenia.

## Eksport do pliku CSV

**Eksportuj** w nagłówku strony otwiera **Eksport do pliku** obok listy, a na wąskim ekranie nad nią.

1. W obszarze **Okres** pozostaw **Okres na ekranie** albo wybierz **Wybór dat…** i ustaw **Od** i **Do**.
2. W obszarze **Zdarzenia** wybierz **Wszystkie zdarzenia** lub **Tylko to, co pokazują filtry**. **Tylko to, co pokazują filtry** jest dostępne, gdy wybrano chip inny niż **Wszystkie** albo ustawiono filtr **Członek**, **Akcja** lub **Szukaj**. Nie jest dostępne dla członka, który nie ma identyfikatora w dzienniku. Gdy włączone jest **Zobacz zdarzenia tego członka**, **Wszystkie zdarzenia** oznaczają wszystkie zdarzenia tego członka, a dodawane jest **Zdarzenia wszystkich**.
3. Wybierz **Eksportuj**.

Plik zawiera wybrane zdarzenia z całego okresu, także te, których ekran nie załadował. Możesz dalej pracować, gdy plik się tworzy, a pobierze się, gdy będzie gotowy. **Anuluj** zatrzymuje eksport. Gdy eksport zostanie anulowany lub zatrzyma się przed końcem, nic nie jest zapisywane, więc nigdy nie otrzymasz niepełnego pliku.

Eksport obejmuje najwyżej 366 dni. Dłuższy okres jest odrzucany: wyeksportuj go w częściach.

Plik jest w formacie CSV, od najnowszego zdarzenia, z kolumnami Time (w UTC), Member, Email, Action, Category, Kind i Message. Action, Category i Kind są takie, jak zapisuje je dziennik, na przykład `update`, `data` i `lakehouse.table`. Komórka, która zaczyna się jak formuła, na przykład od `=`, `+`, `-` lub `@`, zaczyna się od apostrofu, więc arkusz kalkulacyjny pokazuje ją jako tekst. Każdy eksport jest sam zapisywany w Dzienniku zabezpieczeń, wraz z okresem i filtrami.

## Logowania i sesje

Dziennik zabezpieczeń nie wyświetla logowań. Logowania każdego członka znajdują się na jego stronie w **Członkowie**, a aktualnie otwarte sesje w **Sesje**. **Otwórz Członków** i **Otwórz Sesje** pod listą przenoszą tam, gdy możesz je otworzyć.

## Przez REST API i MCP

Oba punkty końcowe wymagają uprawnienia `identity.security_log.read`.

| Żądanie | Co zwraca |
|---|---|
| `GET /rest/v1/identity/log/events` | Zdarzenia od teraz lub od `before` wstecz do `since`, od najnowszych, stronami. Każda strona czyta najwyżej 7 dni i zawiera do `limit` zdarzeń, domyślnie i najwyżej 5000; zdarzenia o tym samym znaczniku czasu pozostają razem na jednej stronie. Przekaż `next` strony jako `before`, aby uzyskać następną. `next` jest równe null po dojściu do `since`, a `through` mówi, jak daleko wstecz sięgnęła strona. |
| `GET /rest/v1/identity/log/export` | Zdarzenia od `since` do `until`, bez niego, jako plik CSV, od najnowszych. Okres dłuższy niż 366 dni jest odrzucany. |

Oba przyjmują filtry `member` (identyfikator członka), `action` (`add`, `update`, `delete` lub `view`), `category` (`members`, `groups`, `access`, `objects`, `api_clients` lub `data`) oraz `text` (do 200 znaków, dopasowywany tak jak **Szukaj**).

Narzędzie MCP `identity_log_search` zwraca jedną stronę najnowszych zdarzeń z ostatnich `days` dni (domyślnie 30) lub z okresu między `start_date` a `end_date`, domyślnie 25, a na żądanie więcej, do 100, z `next_cursor`, dopóki są starsze zdarzenia. Przekaż go z powrotem jako `cursor`, aby uzyskać następną stronę. Zdarzenia o tym samym znaczniku czasu mogą pojawić się ponownie w następnej odpowiedzi.

## Powiązane

- [Zarządzanie członkami](/pl/administration/access/member-management/)
- [Raporty użycia](/pl/administration/access/usage-reports/)
- [Zarządzanie grupami zabezpieczeń](/pl/administration/access/managing-security-groups-and-assignments/)
