---
title: Galeria aplikacji
description: Dodaj aplikację Studio lub pulpit do galerii albo usuń je z niej oraz utwórz nową aplikację lub nowy pulpit na podstawie wystawionych.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/gallery.md
---

Galeria to półka, na której Twój obszar roboczy przechowuje gotowe aplikacje Panel, aplikacje Dash i pulpity. Każdy, kto może wyświetlać projekt wystawionej aplikacji, może utworzyć własną kopię w projekcie, który może edytować, i ją zmieniać, dzięki czemu dobra aplikacja staje się punktem wyjścia, zamiast być budowana od nowa.

## Tworzenie aplikacji z galerii

1. W **Aplikacje** wybierz **Nowa aplikacja** > **Studio**.
2. W polu **Zacznij od** wybierz **Z galerii**.
3. Wybierz aplikację w polu **Aplikacja z galerii**. Jej opis jest wyświetlany pod selektorem.
4. Nadaj aplikacji nazwę, wybierz jej **Projekt** i wybierz **Utwórz**.

Możesz też wybrać **Nowa aplikacja** > **Z galerii…**, aby przeglądać samą galerię. Wyświetla każdą aplikację z jej nazwą, projektem i opisem oraz przyciskiem **Użyj szablonu…**. Galeria wyświetla tylko aplikacje w projektach, które możesz wyświetlać.

Nowa aplikacja jest kopią plików wystawionej aplikacji. Twoja kopia i oryginał są odrębne: zmiana jednej nigdy nie zmienia drugiej.

## Tworzenie pulpitu z galerii

1. W **Aplikacje** wybierz **Nowa aplikacja** > **Z galerii…** lub **Galeria** u góry strony.
2. Wybierz **Pulpity** nad listą albo przeszukaj galerię. Wybierz pulpit.
3. Wybierz **Użyj szablonu…**.
4. W oknie **Nowy pulpit z galerii** wybierz **Projekt**, do którego ma zostać skopiowany pulpit, i wybierz **Utwórz pulpit**.

Potrzebujesz dostępu do edycji tego projektu i musisz mieć możliwość wyświetlania projektu szablonu. Kopia zawiera wykresy pulpitu, jesteś jej właścicielem, jest udostępniona domyślnym odbiorcom projektu i nosi [styl obszaru roboczego](/pl/guides/dashboards/dashboard-styles/#styl-obszaru-roboczego). Jest odrębna od oryginału.

Kopiowane są tylko wykresy znajdujące się na pulpicie, i to tylko te zbudowane na tabelach projektu szablonu. Każdy z nich jest połączony z tabelą o tej samej nazwie w Twoim projekcie. Wykres, którego tabeli brakuje w Twoim projekcie lub który odczytuje zapytanie, jest pomijany, podobnie jak filtr na takim wykresie. **Pulpit utworzony z ostrzeżeniami** wyświetla listę pominiętych elementów, a **Otwórz pulpit** otwiera kopię.

## Wystawianie aplikacji

Potrzebujesz dostępu do edycji projektu aplikacji. Wystawić można tylko aplikacje utworzone w [Panel Studio](/pl/guides/panel-apps/studio/), które należą do projektu; aplikacji serwerowych i WASM nie można.

1. Otwórz aplikację w Studio i wybierz **Galeria…**. Przycisk jest dostępny tylko dla aplikacji, która należy do projektu.
2. W galerii wybierz **Wystaw tę aplikację…**.
3. Wprowadź **Opis (wyświetlany na karcie w galerii)**.
4. Wybierz **Wyświetlaj w galerii** i potwierdź.

Aby zmienić opis, wybierz **Zaktualizuj wpis**. Aby usunąć aplikację z galerii, otwórz **Galeria…**, wybierz **Zarządzaj wystawieniem…**, a następnie **Usuń z galerii**. Przeniesienie aplikacji do innego projektu również usuwa ją z galerii.

## Wystawianie pulpitu

Właściciele pulpitu i administratorzy obszaru roboczego mogą go wystawić, jeśli należy do projektu. Pulpitu zarządzanego przez generator, takiego jak pulpity zamknięcia i konsolidacji, nie można wystawić.

1. W sekcji **Wnioski** otwórz **Pulpity** i wybierz **Wystaw w galerii…** w wierszu pulpitu.
2. Wprowadź **Opis (wyświetlany na karcie w galerii)**, do 500 znaków.
3. Wybierz **Wyświetlaj w galerii** i potwierdź.

Okno wyświetla wtedy komunikat **Ten pulpit jest wystawiony w galerii.** Wybierz **Zaktualizuj wpis**, aby zmienić opis, lub **Usuń z galerii**, aby go usunąć. W samej galerii wybierz kartę i wybierz **Zarządzaj wystawieniem…**.

## Kto co widzi

Każdy, kto może wyświetlać projekt wystawionego pulpitu, może skopiować go wraz z wykresami do własnych projektów. Każdy, kto może wyświetlać projekt wystawionej aplikacji, może odczytać kod źródłowy aplikacji, w tym zmiany publikowane później. Nie umieszczaj haseł ani prywatnych notatek w plikach wystawionej aplikacji. Wybranie wystawienia aplikacji najpierw prosi o potwierdzenie tego, a wystawienie jest rejestrowane w dzienniku audytu.

Osoby tworzące z galerii otrzymują kopię plików tylko z własnego folderu aplikacji. Nigdy nie widzą szczegółów repozytorium aplikacji, połączeń ani ustawień webhooków.

## Następne kroki

- [Panel Studio](/pl/guides/panel-apps/studio/) — edytuj i publikuj utworzoną kopię.
- [Zestaw Panel App Kit](/pl/guides/panel-apps/app-kit/) — komponenty, z których zbudowana jest większość aplikacji z galerii.
