---
title: Fonts, Limits and Warnings
description: Czcionki, których może używać szablon raportu Typst, w tym zapasowa czcionka dla chińskiego, japońskiego i koreańskiego, limity czasu i pamięci podglądu oraz uruchomienia, a także znaczenie każdego ostrzeżenia.
sidebar:
  order: 8
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings.md
---

## Czcionki

Renderer ma te rodziny czcionek, w podglądzie edytora i w uruchomieniu kroku:

| Rodzina | Uwagi |
|---|---|
| Liberation Sans, Liberation Serif, Liberation Mono | Te same metryki co Arial, Times New Roman i Courier New. |
| DejaVu Sans, DejaVu Serif, DejaVu Sans Mono | Domyślną czcionką motywu jest DejaVu Sans. |
| Noto Sans CJK SC, JP, KR i TC | Chiński (uproszczony i tradycyjny), japoński i koreański. |
| Amiri | Arabski. |
| Libertinus Serif, New Computer Modern | Domyślne kroje tekstu i matematyki w Typst. |

Cały zestaw podstawowych czcionek Microsoft, w tym Arial, Times New Roman i Courier New, jest zainstalowany tylko na potrzeby uruchomienia kroku. W podglądzie zastępuje je inna czcionka, więc strona może się tam zawijać inaczej; użyj rodziny Liberation, aby uzyskać ten sam układ w obu.

Rodzina, której renderer nie ma, jest zastępowana inną czcionką, a edytor to zgłasza: *The font "…" is not installed on the server, so a fallback font is used.* wraz z powyższą listą.

### Chiński, japoński i koreański

`themed` ustawia czcionki treści i nagłówków z motywu, każdą z następującą po niej Noto Sans CJK SC, więc znak, którego brakuje w czcionce motywu, jest rysowany z niej. Szablon, który nie używa `themed`, wymienia własną czcionkę zapasową:

```typ
#set text(font: ("Liberation Sans", "Noto Sans CJK SC"))
```

Typst sięga po czcionkę zapasową znak po znaku. Użyj `"Noto Sans CJK JP"`, `"KR"` lub `"TC"` zamiast `"SC"` dla tekstu, który ma mieć japońskie, koreańskie lub tradycyjne chińskie formy wspólnych znaków. Krok [Export to PDF](/pl/reference/workflow-steps/export/export-to-pdf/) i kroki składanych raportów ustawiają tę samą czcionkę zapasową.

## Limity

| | Podgląd, **Renderowanie testowe** lub **Wyślij mi test** | Uruchomienie kroku |
|---|---|---|
| Czas | 20 sekund na renderowanie; żądanie poddaje się po 45 | 10 minut na każdy raport |
| Pamięć | Około 1 GiB | Limit pamięci poda raportów pomniejszony o 1 GiB, nigdy poniżej 1 GiB, a domyślnie około 6 GiB |
| Odczytane wiersze | Pierwsze 100 z każdej tabeli | Każdy wiersz |
| Strony | Podgląd rysuje pierwsze 5; testowy plik PDF ma je wszystkie | Wszystkie |

- Renderowanie po przekroczeniu limitu zatrzymuje się z komunikatem *render stopped: time limit* lub *render stopped: memory limit*. Zajęty renderer zgłasza *render stopped: the renderer was busy for too long, try again*, a taki, który zawiódł, *render stopped: the renderer failed, try again*. Podgląd, który zajmuje całe 45 sekund, zgłasza *The render did not finish in 45 seconds. Look for a loop over a very large table.*
- Wiersz kroku, który zatrzymuje się w ten sposób, kończy się niepowodzeniem tylko ten wiersz i jest wymieniony w błędzie kroku, jak opisuje [Gdy wiersz się nie powiedzie](/pl/reference/workflow-steps/reports/reports-batch/#gdy-wiersz-się-nie-powiedzie).
- Pętla po bardzo dużej tabeli jest tym, na co wskazuje renderer, gdy renderowanie jest wolne. Sumy i filtrowanie wykonuj w zapytaniu źródła, a nie w szablonie.
- Zapis obejmuje najwyżej 200 plików i 5 MB. **Pokaż zmiany** nie pokazuje porównania tekstowego dla pliku powyżej 200 000 znaków ani dla plików po tym, gdy porównania łącznie osiągną tyle znaków.
- **Export to PDF** układa dużą tabelę w częściach, z których każda mieści się w pamięci renderera, i je łączy. Każda część powtarza nagłówek i zaczyna się na nowej stronie, więc krótka może być tylko strona na granicy części.

## Ostrzeżenia

Ostrzeżenie nigdy nie zatrzymuje raportu. Edytor wymienia każde w sekcji **Problemy i ostrzeżenia** jako **Ostrzeżenie**, a krok kończy się z nimi. **Błąd** go zatrzymuje: szablon, który się nie kompiluje, na przykład z błędnie zapisanym polem odczytanym bez wartości domyślnej, pokazuje swój plik, wiersz i kolumnę, a w uruchomieniu powoduje niepowodzenie swojego wiersza.

| Ostrzeżenie | Co oznacza |
|---|---|
| *missing file: statement/logo.png* | Szablon odczytał plik, którego nie ma w repozytorium raportów. Użyto pustego zastępnika, więc raport nadal się wyrenderował. Dodaj plik lub rysuj go za pomocą `img(.., missing: ..)`. |
| *missing file (named in the template, this render may not read it): …* | Szablon wymienia w tekście ścieżkę obrazu, a pliku nie ma. Renderowanie mogło go nie odczytać. |
| *file not usable: … (…)* | Nazwa, która nie może być plikiem: zbyt długa lub będąca folderem. |
| *not a number or date, shown as given: abc* | `number`, `money`, `percent` lub `date` otrzymało wartość, której nie potrafi odczytać, i wypisało ją bez zmian. |
| *barcode: ean13 cannot encode this value, an empty box was drawn* | Wartość `barcode` lub `qr`, której dany rodzaj nie przyjmuje, albo brak danych. Zobacz [tabelę kodów kreskowych biblioteki](/pl/reference/workflow-steps/reports/typst-templates/library-reference/#kody-kreskowe). |
| *a chart drew an empty or non-numeric value as 0* | Wykres słupkowy lub kołowy otrzymał wartość, która nie jest liczbą. |
| *a pie chart drew a negative value as 0* | Wycinek koła nie może być ujemny. |
| *_theme/theme.json: "paper" must be a paper size Typst knows, …, so the default is used* | Wartość motywu, której biblioteka nie może użyć. Zobacz [The Workspace Theme](/pl/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| *unknown font family: …* | Własne ostrzeżenie Typst o czcionce, której renderer nie ma. Zobacz [Czcionki](#czcionki). |
| *no PDF written: template not found: statement/main.typ* | Ścieżka szablonu kroku wskazuje plik, którego nie ma w repozytorium. Nic nie zapisano, a krok kończy się ostrzeżeniem. |
| *This step has no template picked yet, so nothing was rendered.* | Pole **Szablon raportu** jest puste. |
| *The template … is not a Typst template (.typ), so no report was rendered.* | Ścieżka nie kończy się na `.typ`. |
| *The template path '…' could not be resolved with this run's variables, so no report was rendered.* | `{name}` w ścieżce nie ma wartości w tym uruchomieniu. |
| *The workspace's repository … doesn't exist yet; it is created on the workspace's next platform update.* lub *This workspace has no PlaidCloud Git.* | Nie ma repozytorium raportów do odczytu. |
| *The batch table … has no rows; no reports were generated.* | Tylko Reports Batch: jego źródło partii jest puste. |
