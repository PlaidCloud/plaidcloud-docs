---
title: Zarządzanie zmiennymi przepływu pracy
description: Zarządzaj zmiennymi przepływu pracy w PlaidCloud, aby przechowywać i przekazywać dynamiczne wartości między krokami w elastycznej logice przetwarzania danych.
sidebar:
  order: 14
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/manage-workflow-variables.md
---

PlaidCloud umożliwia stosowanie zmiennych zarówno w zakresie projektu, jak i przepływu pracy. Pozwala to ustawiać zmienne obowiązujące w całym projekcie lub łatwo przekazywać informacje między przepływami pracy. Zmienne przepływu pracy i ich wartości znajdują się na karcie **Zmienne** jego okna: zaznacz przepływ pracy na karcie **Przepływy pracy** projektu i wybierz **Akcje** → **Otwórz przepływ pracy**. Zmienne projektu znajdują się na stronie **Zmienne** [strony głównej projektu](/pl/guides/projects/project-home/#zmienne).



W tabeli zmiennych możesz przeglądać zmienne i ich bieżące wartości oraz edytować te wartości. Możesz też dodawać nowe zmienne lub usuwać istniejące.

## Zmienne zastępujące zmienną projektu

Zmienna przepływu pracy o tej samej nazwie co zmienna projektu zastępuje ją: uruchomienia przepływu pracy używają wartości zmiennej przepływu pracy. Na karcie **Zmienne** przepływu pracy ikona wykrzyknika oznacza każdą taką zmienną, a jej podpowiedź, podobnie jak podpowiedź nagłówka kolumny ikony, brzmi *Zastępuje zmienną projektu o tej samej nazwie*. Jeśli nie można odczytać zmiennych projektu, karta wyświetla zmienne przepływu pracy bez ikon.

## Zmienne wbudowane

Ustawienia kroków i wyrażenia mogą korzystać z tych zmiennych wbudowanych bez ich definiowania:

| Zmienna | Wartość |
|---|---|
| `{project}`, `{model}` | Identyfikatory projektu i przepływu pracy, w których działa krok. |
| `{cloud}` | Nazwa obszaru roboczego. |
| `{date}` | Bieżący czas UTC uruchomienia w formie długiej, na przykład `Wednesday, 11 November 2026 10:30PM UTC +0`. |
| `{date_iso}` | Ta sama chwila w formacie ISO 8601, na przykład `2026-11-12T22:49:56+00:00`. |

Użyj `{date_iso}`, gdy wyrażenie musi odczytać część daty. Pierwsze 7 znaków daje miesiąc (`2026-11`), a pierwsze 10 daje dzień (`2026-11-12`). `{date_iso}` działa wszędzie tam, gdzie `{date}`, w tym w szablonach wiadomości e-mail z powiadomieniami oraz w krokach Forecast, Parity i Solver.

## Zmienne w ustawieniach

Zapisz nazwę zmiennej w nawiasach klamrowych, na przykład `{region}`, w większości tekstowych ustawień kroków, takich jak nazwy, ścieżki i SQL, a krok użyje wartości zmiennej podczas uruchomienia. [Krok Żądanie REST](/pl/guides/workflows/rest-request-step/#podstawianie-zmiennych) jest inny: używa własnej składni `{{name}}`.

- Zmienna może używać zwykłego formatu, takiego jak `{entity:0>4}`, aby uzupełnić liczbę zerami do czterech cyfr.
- Konwersja, wyszukiwanie atrybutu lub indeksu, pole zagnieżdżone oraz szerokość lub precyzja powyżej 999 są odrzucane.
- `{{` i `}}` zapisują dosłowny nawias klamrowy, więc `{{region}}` zapisuje `{region}` jako tekst.
- Samo `{}` jest pomijane.

Te same reguły wypełniają nazwę, jaką każda tabela otrzymuje przy podziale tabeli przez API.

Gdy krok używający połączenia odczytuje zmienną w swoich ustawieniach, osoba, która wybrała wartość zmiennej, również musi móc korzystać z tego połączenia. Zobacz [Jako kto krok używa połączenia](/pl/guides/connections/create-connection/#jako-kto-krok-używa-połączenia).
