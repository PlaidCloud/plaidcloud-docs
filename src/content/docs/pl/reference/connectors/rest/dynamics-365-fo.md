---
title: Konektor REST Dynamics 365 Finance & Operations
description: Skonfiguruj połączenie z Dynamics 365 Finance & Operations w PlaidCloud, aby importować encje OData/DMF i asynchronicznie księgować zapisy dziennika.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/connectors/rest/dynamics-365-fo.md
---

## Dokumentacja API

[Punkty końcowe OData v4](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/odata) oraz [Data Management Framework](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-import-export) w D365 F&O opisują punkty końcowe i ścieżkę zbiorczego wyodrębniania używane przez ten konektor.

## Jak działa uwierzytelnianie

Połączenie uwierzytelnia się jako aplikacja przy użyciu **poświadczeń klienta** Entra ID (Azure AD) — identyfikator klienta i klucz tajny rejestracji aplikacji są wymieniane na token dostępu z zakresem odpowiadającym zasobowi środowiska. Nie ma interaktywnego logowania.

## Konfiguracja

| Pole | Typ | Opis |
|---|---|---|
| Nazwa | Tekst | Wyświetlana nazwa tego połączenia. |
| Adres URL środowiska | Tekst | Adres URL Twojego środowiska D365 F&O, np. `https://yourorg.operations.dynamics.com`. |
| Identyfikator klienta | Tekst | Identyfikator aplikacji (klienta) rejestracji aplikacji Entra. |
| Klucz tajny klienta | Tekst | Klucz tajny klienta rejestracji aplikacji. Przechowywany w postaci zaszyfrowanej. |
| ID tenanta | Tekst | Identyfikator Twojego tenanta Azure AD. |
| Podmiot prawny / firma (dataAreaId) | Tekst | Firma, której używają księgowanie dzienników i eksporty zbiorcze, np. `USMF`. Pobranie OData jej nie używa. |

## Encje dostępne do importu

Krok **Import D365 F&O Entity** obejmuje 15 encji, od kont głównych i klientów po wiersze faktur klienta i transakcje magazynowe. Każde pobranie wywołuje OData bezpośrednio, z filtrami na polach swojej encji, lub uruchamia eksport zbiorczy przez Data Management Framework. Pełny opis pól znajdziesz w opisie kroku [Import D365 F&O Entity](/pl/reference/workflow-steps/dynamics-365-fo/import-d365fo-entity/).

## Księgowanie zapisów dziennika

Krok **D365 F&O: Post Journal Entry** księguje zapisy dziennika księgi głównej za pośrednictwem wspólnego potoku zapisu ERP w PlaidCloud: przesyła je do asynchronicznej akcji księgowania dziennika w usłudze niestandardowej D365 F&O, odpytuje do osiągnięcia stanu końcowego i potwierdza wynik, zanim zgłosi zapis jako zaksięgowany. Korekta księguje nowy zapis storno z zamienionymi stronami debetu i kredytu, zamiast edytować oryginał. Opis pól znajdziesz w opisie kroku [D365 F&O: Post Journal Entry](/pl/reference/workflow-steps/dynamics-365-fo/dynamics-365-fo-post/), a pełny opis księgowania w artykule [Połączenie z Dynamics 365 Finance & Operations](/pl/guides/connections/dynamics-365-fo/).

## Znane ograniczenia

| Ograniczenie | Co to oznacza |
|---|---|
| Eksport zbiorczy wolniej się rozpoczyna | Czeka na zadanie w D365 F&O, więc trwa znacznie dłużej niż pobranie OData o tym samym rozmiarze. |
| Nagłówków dziennika księgi głównej nie można filtrować według daty ani wymiaru finansowego | Przychodzą bez obu tych danych, więc przepływ pracy też nie może ich później według nich przefiltrować. |
## Powiązane

- [Połączenie z Dynamics 365 Finance & Operations (przewodnik)](/pl/guides/connections/dynamics-365-fo/) — krok po kroku: utwórz połączenie, przetestuj je, zaimportuj encję i zaksięguj dziennik.
- [Import D365 F&O Entity](/pl/reference/workflow-steps/dynamics-365-fo/import-d365fo-entity/)
- [D365 F&O: Post Journal Entry](/pl/reference/workflow-steps/dynamics-365-fo/dynamics-365-fo-post/)
- [Przegląd historii księgowań ERP](/pl/guides/connections/erp-post-history/)
