---
title: Numeruj dokumenty
description: Nadawaj każdemu dokumentowi w tabeli numer z serii bez luk, zwalniaj numery dokumentów, które się nie powiodły, lub oddawaj serię systemowi, z którego pochodzi.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/number-documents.md
---

## Opis

**ERP: numeruj dokumenty** nadaje każdemu dokumentowi w tabeli kolejny numer jego serii, bez luk i bez numeru nadanego dwa razy. Dokument zachowuje swój numer: gdy ten sam dokument przechodzi ponownie, w tym uruchomieniu lub w późniejszym, dostaje numer, który już ma. Użyj go przed księgowaniem, gdy dokumenty potrzebują numerów, których ERP nie przypisuje, takich jak numery faktur, które muszą biec bez luk.

Seria jest identyfikowana przez swój klucz w całym obszarze roboczym, więc nadawaj klucz każdej serii osobno dla spółki i środowiska, na przykład `PROD:1000`. Seria należy do projektu, który jako pierwszy ją zainicjuje albo nadaje, zwalnia lub cofa z niej numery, i tylko kroki tego projektu ją zmieniają:

- W innym projekcie krok pozostawia serię bez zmian. Jej dokumenty dostają status `not_owned`, ziarno dla niej nie jest stosowane, cofnięcie ją pomija, a ostrzeżenie mówi, że seria należy do innego projektu.
- Gdy projekt, do którego należy seria, zostanie usunięty, seria należy do następnego projektu, który jej użyje. Seria, która została cofnięta, należy do następnego projektu, który ją zainicjuje.
- Seria utworzona przed uaktualnieniem obszaru roboczego do tego wydania należy do pierwszego projektu, który użyje jej po uaktualnieniu.

## Konfiguracja

Karta **Ustawienia** ma cztery sekcje.

- **Co zrobić** — **Akcja**: **Nadaj numery**, **Zwolnij numery dokumentów, które się nie powiodły** lub **Cofnij serię**.
- **Dokumenty** — **Tabela** dokumentów, jej **Kolumna serii** (`series_key`, gdy pozostawiona pusta) i **Kolumna dokumentu** (`document_key`, gdy pozostawiona pusta). Klucz dokumentu identyfikuje dokument między uruchomieniami: wiersze, które go współdzielą, dostają jeden numer. Wiersze bez serii lub bez klucza dokumentu są pomijane, z ostrzeżeniem, które je zlicza.
- **Ziarno** — **Tabela wartości początkowych**, z kolumnami `series_key` i `last_value`.
- **Dane wyjściowe** — **Tabela wyników**, z jednym wierszem na dokument: `series_key`, `document_key`, `number` i `status`.

### Nadawanie numerów

Każdy dokument, który nie ma jeszcze numeru, dostaje kolejny numer swojej serii, w kolejności klucza dokumentu. Dokument, który już ma numer, zachowuje go, ze statusem `kept`; nowy numer ma status `issued`.

Seria zaczyna się od wartości początkowej. Dopóki seria nie ma wartości początkowej, nie nadaje niczego: jej dokumenty dostają status `not_seeded`, a ostrzeżenie mówi, aby dodać serię do tabeli wartości początkowych. W tabeli wartości początkowych `last_value` to ostatnio wydany numer, więc pierwszym nadanym numerem jest następny po nim, a `0` zaczyna serię od 1. Wartość początkowa przesuwa serię tylko do przodu:

- Seria, która nadała już numery poza wartość początkową, pozostaje tam, gdzie jest, z ostrzeżeniem.
- Wartość początkowa powyżej miejsca, w którym seria stoi, przesuwa ją do wartości początkowej, z ostrzeżeniem: numery pomiędzy nimi wydał inny system i nigdy nie są tu nadawane.

Wiersz wartości początkowej bez `last_value` lub z wartością, która nie jest liczbą całkowitą, jest pomijany z ostrzeżeniem, tak samo jak seria, która występuje w tabeli wartości początkowych więcej niż raz.

### Zwalnianie numerów dokumentów, które się nie powiodły

Zwolnienie odbiera numery dokumentów, które się nie powiodły i nie będą przedstawione ponownie, aby następne wydawane dokumenty użyły ich ponownie. Odebrać można tylko koniec serii:

- Spośród dokumentów w tabeli zwalniany jest ten, który ma ostatni numer serii, ze statusem `released`, potem ten z numerem poniżej, i tak dalej w dół, dopóki każdy ma ostatni pozostały numer.
- Numer poniżej numeru innego dokumentu pozostaje przy swoim dokumencie, ze statusem `not_tail`, a ostrzeżenie zlicza te dokumenty. Ponowne przedstawienie tego dokumentu używa jego numeru; jeśli nigdy nie zostanie przedstawiony ponownie, jego numer jest luką.
- Numer równy wartości początkowej serii lub niższy nigdy nie jest zwalniany.
- Dokument bez numeru ma status `not_issued`.
- Jeśli ostatni numer serii [mógł zostać zaksięgowany](#numery-które-mogły-zostać-zaksięgowane), nie jest zwalniany: jego dokument go zachowuje, ze statusem `posted`, a ostrzeżenie je zlicza. Dokumenty poniżej niego zachowują swoje numery, ze statusem `not_tail`.

Zwalniaj te same dokumenty za każdym razem, gdy krok jest uruchamiany: numer, który pozostał, bo inne miały numery po nim, jest zwalniany, gdy tamte zostaną zwolnione. Nigdy nie zwalniaj dokumentu, który mógł jeszcze zostać zaksięgowany, ani takiego, który raz się nie powiódł, a później został zaksięgowany. Zwolnienie nie odczytuje tabeli wartości początkowych.

### Cofanie serii

Cofnięcie oddaje serię systemowi, z którego pochodzi. Odczytuje tylko **Tabelę wartości początkowych**, w której `last_value` to najwyższy numer, który został zaksięgowany. Każdy numer powyżej niego jest unieważniany, ze statusem `voided`, chyba że [mógł zostać zaksięgowany](#numery-które-mogły-zostać-zaksięgowane), a seria jest usuwana, więc nie nadaje niczego, dopóki nie zostanie ponownie zainicjowana wartością początkową. Numery do `last_value` pozostają w zapisie.

Numer powyżej `last_value`, który [mógł zostać zaksięgowany](#numery-które-mogły-zostać-zaksięgowane), nie jest unieważniany: pozostaje w zapisie ze statusem `posted`, a każdy inny numer poniżej niego pozostaje ze statusem `kept`. Ostrzeżenie wskazuje najwyższy zachowany numer, a system, któremu oddajesz serię, powinien kontynuować po nim.

- Pusta `last_value` cofa serię do jej wartości początkowej.
- `last_value` poniżej wartości początkowej serii jest pomijana, z ostrzeżeniem, ponieważ wartość początkowa została ustawiona lub podniesiona po zaksięgowaniu ostatniego numeru.
- Seria, której ten obszar roboczy nie ma, jest pomijana.

Zatrzymaj każde uruchomienie, które używa serii, zanim ją cofniesz.

### Numery, które mogły zostać zaksięgowane

Zwolnienie i cofnięcie zachowują każdy numer, który mógł zostać zaksięgowany, więc żaden numer nie jest nadany dwa razy; numer, który jest zachowany, ale nigdy nie został zaksięgowany, jest luką. Numer mógł zostać zaksięgowany, gdy niesie go księgowanie Rzeczywiste w [Rejestrze księgowań](/pl/guides/connections/posting-register/) albo gdy księgowanie Rzeczywiste bez numeru, które nie zostało odrzucone, zapisano lub zaktualizowano w dowolnym miejscu obszaru roboczego po nadaniu tego numeru.

Aby zwolnienie i wycofanie mogły rozpoznać, które numery zostały zaksięgowane, zachowaj kolumny `series_key`, `number` i `document_key` **Tabeli wyników** tego kroku w tabeli, którą odczytuje krok [Księgowanie dokumentów](/pl/reference/workflow-steps/export/post-documents/). Każde jego księgowanie niesie wtedy numer swojego dokumentu, a księgowanie Live jest odrzucane, jeśli ten numer nie został dokumentowi nadany (zobacz [Dokumenty numerowane](/pl/guides/connections/post-documents/#dokumenty-numerowane)).

## Tryb księgowania

Krok stosuje się do [trybu księgowania](/pl/guides/workflows/run-a-workflow/#wybór-trybu-księgowania) uruchomienia:

- **Rzeczywiste** nadaje, zwalnia lub cofa naprawdę.
- **Symuluj** wylicza ten sam wynik i niczego z niego nie zachowuje. Nadany numer jest pokazany jako `would_issue`, z numerem, który nadałoby uruchomienie Live, a numer, który zwolnienie by odebrało, pozostaje `kept`. Cofnięcie wypisuje numery, które by unieważniło, jako `voided`, a jego ostrzeżenie mówi, że zostałyby unieważnione. Ostrzeżenia o tym, co zmieniłoby uruchomienie Live, zaczynają się od `Simulate:`.
- **Wyłączone** pomija krok.

## Brakujące tabele

**Tabela** lub **Tabela wartości początkowych**, której nie ma albo której brakuje jednej z kolumn odczytywanych przez krok, nie jest błędem: krok ją pomija z ostrzeżeniem, które ją wskazuje, i niczego dla niej nie nadaje. Tabela bez dokumentów również kończy się ostrzeżeniem.

## Powiązane

- [Dostarcz dokumenty](/pl/reference/workflow-steps/export/deliver-documents/) — wysyłanie ponumerowanych dokumentów e-mailem lub kopiowanie ich na konto dokumentów, każdy raz.
- [Księgowanie dokumentów](/pl/reference/workflow-steps/export/post-documents/) — księgowanie tabeli dokumentów w skonfigurowanych systemach ERP.
- [Wybór trybu księgowania](/pl/guides/workflows/run-a-workflow/#wybór-trybu-księgowania)
- [Kroki eksportu](/pl/reference/workflow-steps/export/)
