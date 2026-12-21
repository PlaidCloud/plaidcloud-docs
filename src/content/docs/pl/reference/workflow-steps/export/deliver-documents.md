---
title: Dostarcz dokumenty
description: Wysyłaj dokumenty wskazane w tabeli e-mailem lub kopiuj je na konto dokumentów, każdy dokument raz, z zapisem każdego dostarczenia i każdego niepowodzenia.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/deliver-documents.md
---

## Opis

**Eksport: Dostarczanie dokumentów** wysyła dokumenty wskazane w tabeli: e-mailem jako załącznik lub jako kopię do folderu konta dokumentów. Każdy dokument trafia do każdego celu raz. Możesz uruchamiać krok tak często, jak chcesz: dokument już dostarczony do celu nie jest tam wysyłany ponownie, a dokument, którego dostarczenie się nie powiodło, jest ponawiany przy następnym uruchomieniu.

## Konfiguracja

Karta **Ustawienia** ma cztery sekcje.

- **Co zrobić** — **Akcja**: **Dostarcz dokumenty** lub **Rozstrzygnij dokumenty w niepewnym stanie**.
- **Dokumenty** — **Tabela**, która wskazuje dokumenty, jeden wiersz na dostarczenie. **▸ Nazwy kolumn (tylko jeśli inne)** otwiera pole dla każdej kolumny, dla tabeli, której kolumny mają inne nazwy.
- **E-mail** — **Temat** (*PlaidCloud document*, gdy pozostawiony pusty) i **Komunikat** (temat, gdy pozostawiony pusty) każdego e-maila. Oba mogą używać zmiennych.
- **Dane wyjściowe** — **Tabela wyników**, z jednym wierszem na każdy wiersz tabeli: `key`, `document_account`, `document_path`, `channel`, `target`, `status`, `attempts`, `last_error` i `delivered_at`.

### Kolumny tabeli

| Kolumna | Zawiera |
|---|---|
| `document_account` | Konto dokumentów, na którym znajduje się dokument. `project-default` oznacza domyślne konto dokumentów projektu, które krok wyszukuje raz. |
| `document_path` | Ścieżka dokumentu na tym koncie. |
| `channel` | `email` lub `account`. Puste oznacza `email`. |
| `target` | Dla `email` adres, na który wysłać. Dla `account` konto dokumentów, do którego skopiować. |
| `target_path` | Dla `account` folder na koncie docelowym. Wiersz bez folderu dostarcza do folderu głównego konta, a ostrzeżenie kroku wskazuje to konto. |
| Klucz | Opcjonalnie: własny klucz dostarczenia, z kolumny wskazanej w polu **Kolumna klucza** w sekcji **▸ Nazwy kolumn (tylko jeśli inne)**. Przy dostarczaniu żadna kolumna nie jest odczytywana jako klucz, jeśli nie wskażesz jej tam, a pole pokazuje *(brak)*, dopóki tego nie zrobisz. Przy rozstrzyganiu pokazuje `key`, kolumnę odczytywaną, jeśli nie wskażesz innej. |

Aby dostarczać na konto dokumentów, potrzebujesz dostępu do zapisu na tym koncie.

## Każdy dokument raz

Każde dostarczenie ma klucz. O ile nie wskażesz **Kolumny klucza**, lub dla wiersza bez wartości w niej, klucz powstaje z projektu, dokumentu, jego zawartości, kanału i celu, więc zmieniony dokument to nowe dostarczenie, a niezmieniony nigdy nie jest wysyłany ponownie do tego samego celu. Gdy wskażesz **Kolumnę klucza**, a wiersz ma w niej wartość, kluczem jest ta wartość wraz z projektem, kanałem i celem, więc zawartość nie ma znaczenia: wiersz, którego klucz i cel zostały już dostarczone, nie jest wysyłany ponownie, nawet dla innego dokumentu, a ostrzeżenie wskazuje dokument, który został dostarczony.

Każdy wiersz dostaje w tabeli wyników `status`:

- `delivered` — wysłano w tym uruchomieniu.
- `kept` — dostarczono już we wcześniejszym uruchomieniu, więc nie jest wysyłany ponownie.
- `failed` — wysłanie się nie powiodło. `last_error` podaje przyczynę, a następne uruchomienie próbuje ponownie. Gdy jakiekolwiek dostarczenie się nie powiedzie, krok kończy się błędem z ich liczbą, więc zasady ponawiania kroku uruchamiają go ponownie; ponowne uruchomienie nigdy nie wysyła dostarczonego dokumentu po raz drugi.
- `not_found` — pod ścieżką dokumentu nie ma pliku, z ostrzeżeniem wskazującym ścieżkę.
- `sending` — w niepewnym stanie (zobacz niżej).

### Wiersze, których krok nie może użyć

Wiersz bez konta dokumentów, ścieżki lub celu, z kanałem innym niż `email` lub `account`, ze zbyt długim kluczem, z kontem dokumentów `project-default`, gdy projekt nie ma żadnego, którego możesz użyć, albo, dla `account`, z kolumną folderu, którą wskazano, a której tabela nie ma, jest oznaczany jako `failed`, a krok podaje kilka pierwszych takich wierszy i liczbę pozostałych: w ostrzeżeniu lub w błędzie, gdy nie powiodło się także dostarczenie. Ponowne uruchomienie kroku ich nie zmienia; popraw tabelę.

## Dostarczenia w niepewnym stanie

Dostarczenie jest zapisywane jako `sending` przed wysłaniem. Uruchomienie, które zatrzymuje się między wysłaniem dokumentu a zapisaniem wyniku, zostawia je jako `sending`, ponieważ PlaidCloud nie może stwierdzić, czy dokument dotarł. Dostarczenie w niepewnym stanie nigdy nie jest samo wysyłane ponownie: krok ostrzega przy każdym uruchomieniu, dopóki go nie rozstrzygniesz, podając kilka pierwszych wstrzymanych kluczy i liczbę pozostałych.

Aby rozstrzygnąć, sprawdź, czy dokument dotarł, a następnie uruchom krok z **Rozstrzygnij dokumenty w niepewnym stanie** na tabeli z dwiema kolumnami, nazwanymi jak poniżej, chyba że wskażesz inne w polach **Kolumna klucza** i **Kolumna statusu** w sekcji **▸ Nazwy kolumn (tylko jeśli inne)**:

- `key` — klucz dostarczenia, z tabeli wyników lub z ostrzeżenia.
- `status` — `delivered`, jeśli dotarło, lub `failed`, aby wysłać ponownie przy następnym uruchomieniu dostarczania.

Zmieniane jest tylko dostarczenie, które nadal ma `sending`, w tym projekcie. Klucz, którego nie znaleziono, lub dostarczenie w innym stanie, pozostaje bez zmian, z ostrzeżeniem, a wiersz bez klucza lub ze statusem innym niż `delivered` lub `failed` jest oznaczany jako `failed`, z ostrzeżeniem.

## Tryb księgowania

Krok stosuje się do [trybu księgowania](/pl/guides/workflows/run-a-workflow/#wybór-trybu-księgowania) uruchomienia:

- **Rzeczywiste** dostarcza lub rozstrzyga naprawdę.
- **Symuluj** niczego nie wysyła i niczego nie zapisuje. Dostarczenie, które zostałoby wykonane, jest pokazane jako `would_deliver`, a krok kończy się ostrzeżeniem *Simulate: nothing was sent.* (lub *Simulate: nothing was settled.*).
- **Wyłączone** pomija krok.

## Brakujące tabele

**Tabela**, której nie ma albo która nie ma kolumn lub wierszy, nie jest błędem: krok kończy się ostrzeżeniem i niczego nie dostarcza. Tabela, której brakuje kolumny potrzebnej dla akcji, kończy krok błędem wskazującym kolumnę. Kolumna klucza lub kanału, którą wskazano, a której tabela nie ma, kończy krok ostrzeżeniem i nic nie jest dostarczane.

## Powiązane

- [Numeruj dokumenty](/pl/reference/workflow-steps/export/number-documents/) — nadawanie każdemu dokumentowi numeru z serii bez luk.
- [Notify via Email](/pl/reference/workflow-steps/notifications/notify-via-email/) — wysyłanie e-maila z przepływu pracy, z załącznikami.
- [Wybór trybu księgowania](/pl/guides/workflows/run-a-workflow/#wybór-trybu-księgowania)
- [Kroki eksportu](/pl/reference/workflow-steps/export/)
