---
title: Deactivate Workspace Members
description: Dezaktywuj członków obszaru roboczego wymienionych w tabeli projektu, dopasowanych według adresu e-mail lub nazwy użytkownika.
sidebar:
  order: 12
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/general/deactivate-workspace-members.md
---

import { Aside } from '@astrojs/starlight/components';

## Opis

Dezaktywuje członków obszaru roboczego wskazanych w tabeli źródłowej. Używaj go do automatyzacji odejść z organizacji na podstawie wiarygodnej listy — wyciągu z HR lub przeglądu dostępów — zamiast dezaktywować osoby ręcznie.

Połącz go z krokiem [Get Workspace Members](/pl/reference/workflow-steps/general/get-workspace-members/), aby zbudować listę osób, które nie powinny już mieć dostępu.

<Aside type="caution" title="Odbiera dostęp">
  Każdy dopasowany członek traci dostęp po uruchomieniu kroku. Przed
  zaplanowaniem tego kroku sprawdź, czy tabela źródłowa zawiera tylko te osoby, które zamierzasz dezaktywować.
</Aside>

## Dla kogo działa krok

Krok dezaktywuje członków tylko dla osoby, która ma uprawnienie do zarządzania członkami. Jest to osoba, która rozpoczęła uruchomienie. W przypadku uruchomienia, którego nie rozpoczęła żadna osoba, na przykład zaplanowanego, jest to osoba, która ostatnio zapisała krok. Gdy nie ma ona tego uprawnienia, krok zatrzymuje się, zanim zdezaktywuje kogokolwiek, z błędem informującym, czyjego uprawnienia brakuje.

## Administratorzy obszaru roboczego na liście

[Administratora obszaru roboczego może dezaktywować tylko administrator obszaru roboczego](/pl/administration/access/member-management/#zmiana-administratora-obszaru-roboczego). Krok działa jako konto usługi swojego projektu, które nigdy nie jest administratorem obszaru roboczego, więc gdy jego lista zawiera administratorów, pozostawia ich aktywnych, bez względu na to, kto uruchomił wykonanie, dezaktywuje wszystkich pozostałych, a następnie kończy się błędem z komunikatem podającym, ilu członków zdezaktywował, i wymieniającym każdego pozostawionego jako aktywnego administratora. Członkowie, których zdezaktywował, pozostają zdezaktywowani. Aby zdezaktywować administratora, poproś administratora obszaru roboczego, aby zrobił to w Identity.

## Konfiguracja

### Parametr wyszukiwania elementów

Sposób dopasowania wierszy tabeli źródłowej do członków. Wybierz jedną z opcji:

- **E-mail** (domyślnie)
- **Nazwa użytkownika**

## Powiązane

- [Kroki ogólne](/pl/reference/workflow-steps/general/)
- [Get Workspace Members](/pl/reference/workflow-steps/general/get-workspace-members/)
- [Zarządzanie członkami](/pl/administration/access/)
