---
title: Przewodnik dla twórców raportów
description: Napisz szablon Typst dla kroku Report Single lub Reports Batch, przechowuj go w repozytorium Git raportów obszaru roboczego i rysuj go za pomocą biblioteki raportów oraz motywu PlaidCloud.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/index.md
---

Krok [Report Single](/pl/reference/workflow-steps/reports/report-single/) lub [Reports Batch](/pl/reference/workflow-steps/reports/reports-batch/) renderuje każdy plik PDF z szablonu napisanego w [Typst](https://typst.app/), języku znaczników do dokumentów. Szablon jest folderem w repozytorium Git **reports** Twojego obszaru roboczego, więc każdy zapis jest wersją, którą można porównać i przywrócić.

Ten przewodnik opisuje tylko to, co dodaje PlaidCloud: edytor, dane, które otrzymuje szablon, pliki w Git, motyw obszaru roboczego i bibliotekę `/plaid/v1`. PlaidCloud renderuje za pomocą Typst 0.15. Sam język opisuje dokumentacja Typst: [samouczek](https://typst.app/docs/tutorial/), [dokumentacja](https://typst.app/docs/reference/) oraz jej strony o [skryptach](https://typst.app/docs/reference/scripting/) i [tabelach](https://typst.app/docs/reference/model/table/). Witryna Typst pokazuje jego najnowsze wydanie, więc gdy strona tam nie zgadza się z tym, co widzisz, przeczytaj [listę zmian](https://typst.app/docs/changelog/0.15.1/).

- [What a Template Receives](/pl/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) — `data`, zmienne, stałe i selektor wierszy.
- [Template Files in Git](/pl/reference/workflow-steps/reports/typst-templates/files-in-git/) — folder, importy, obrazy, historia i to, kto może zapisywać.
- [The Workspace Theme](/pl/reference/workflow-steps/reports/typst-templates/workspace-theme/) — logo, kolory, czcionki, papier i stopka.
- [The Report Library](/pl/reference/workflow-steps/reports/typst-templates/library-reference/) — formatowanie, elementy strony, `keep-table`, `qr`, `barcode` i wykresy.
- [Fonts, Limits and Warnings](/pl/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/) — co ma renderer, gdzie się zatrzymuje i co oznacza każde ostrzeżenie.
- [Report Cookbook](/pl/reference/workflow-steps/reports/typst-templates/cookbook/) — przepis na każdy szablon startowy.

Brak szablonu lub pliku, który szablon odczytuje, nigdy nie jest błędem: krok renderuje to, co może, i kończy się ostrzeżeniem wskazującym ścieżkę. Pomyłka w samym szablonie, na przykład błędnie zapisane pole, jest błędem pokazywanym w edytorze wraz z jego wierszem.

## Pierwsze kroki

1. W kroku Report Single lub Reports Batch otwórz kartę **Dane wyjściowe**. Grupa **Szablon raportu** zawiera listę **Szablon raportu** oraz przyciski **Edycja szablonu** i **Nowy szablon…** obok niej.
2. Wybierz **Nowy szablon…**. Przycisk jest wyłączony, z podpowiedzią *Changing report templates needs permission to contribute to the workspace's Git.*, gdy nie masz tego uprawnienia.
3. W oknie **Nowy szablon raportu** wybierz szablon startowy w polu **Zacznij od**, wpisz folder do utworzenia w polu **Folder w repozytorium raportów workspace** i wybierz **Utwórz i otwórz**. Okno pokazuje plik, który utworzy, jako *Will create statement/main.typ*. Folder, który już zawiera szablon, najpierw pyta *Replace it?*, a **Zastąp** usuwa jego pozostałe pliki.
4. Edytuj `main.typ`. Podgląd rysuje się ponownie chwilę po tym, jak przestaniesz pisać; **Odśwież podgląd** rysuje go natychmiast.
5. Wybierz **Zapisz**, aby zatwierdzić zmienione pliki jako jedną wersję pod Twoim nazwiskiem.
6. Wybierz **Renderowanie testowe**, aby pobrać jeden prawdziwy plik PDF, albo **Wyślij mi test**, aby wysłać go sobie e-mailem.
7. Po powrocie do kroku wybierz folder w polu **Szablon raportu**.

### Szablony startowe

Każdy szablon startowy używa motywu obszaru roboczego, więc logo, kolory i stopka są już właściwe. [Report Cookbook](/pl/reference/workflow-steps/reports/typst-templates/cookbook/) pokazuje ideę każdego z nich.

| Szablon startowy | Co daje |
|---|---|
| **Zestawienie** | Jeden klient na plik PDF: pozycje, saldo, warunki. |
| **Faktura** | Nabywca, pozycje, podatek i kwota do zapłaty. |
| **List** | Papier firmowy, blok adresowy, scalone akapity. |
| **Raport tabelaryczny** | Tabela z tytułem, która powtarza nagłówek na każdej stronie. |
| **Strona tytułowa** | Strona tytułowa do umieszczenia przed dowolnym pakietem. |
| **Pusty** | Sam motyw, nic więcej. |
| **Z danych tego kroku** | Rozmieszcza każde pole danych kroku jako pierwszy szkic. |

**Z danych tego kroku** pojawia się tylko wtedy, gdy otworzysz okno z poziomu kroku, ponieważ odczytuje źródła, zmienne i stałe tego kroku.

### Otwieranie szablonu lub wpisywanie jego ścieżki

**Edycja szablonu** otwiera szablon pokazany na liście. **Wybór szablonu** wyświetla foldery repozytorium raportów, które zawierają `main.typ`. **Wpisz ścieżkę…** otwiera **Ścieżka szablonu**, w której wpisujesz folder szablonu lub jego plik główny, na przykład `statement/main.typ`, i wybierasz **Użyj tej ścieżki**. Ścieżka może zawierać zmienne `{name}`, uzupełniane przy uruchomieniu kroku, na przykład `{year}/statement`. Taka ścieżka nie jest jednym szablonem, więc **Edycja szablonu** prosi o edycję folderu, na który się rozwiązuje.

## Edytor

Okno **Szablon raportu** zawiera Twoje pliki, pola kroku, podgląd i znalezione problemy.

| Element | Co robi |
|---|---|
| **Zapisz**, **Historia** | **Zapisz** zatwierdza zmienione pliki. [**Historia**](/pl/reference/workflow-steps/reports/typst-templates/files-in-git/#historia-porównywanie-i-przywracanie) wyświetla wersje. |
| **Renderowanie testowe**, **Wyślij mi test** | Renderują dane kroku do pliku PDF, który pobierasz lub który jest wysyłany e-mailem tylko do Ciebie. |
| **Motyw workspace** | Otwiera [edytor motywu](/pl/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| **Pliki** | Folder szablonu, z przyciskami **Nowy plik** i **Prześlij obraz**. Wyświetlane są także pliki motywu obszaru roboczego, jako *_theme/theme.json (workspace theme)*. |
| **Pola** | Źródła kroku, **Zmienne** i **Stałe**, z polem **Szukaj pól**. Kliknij pole, aby wstawić je w miejscu kursora. |
| **Podgląd** | Pierwsze strony renderu, z selektorem wierszy. |
| **Problemy i ostrzeżenia** | Jeden wiersz na każdy **Błąd** lub **Ostrzeżenie**, z jego **Lokalizacja** i **Komunikat**. Otwórz wiersz, aby przejść do jego miejsca w pliku. |

### Podgląd, renderowanie testowe i Wyślij mi test

Wszystkie trzy uruchamiają niezapisane edycje i odczytują ustawienia kroku takie, jakie są w formularzu, zapisane lub nie.

- Podgląd rysuje do pięciu pierwszych stron, z komunikatem *Showing the first 3 of 12 pages.*, gdy jest ich więcej.
- **Renderowanie testowe** renderuje jeden prawdziwy plik PDF i go pobiera. Nic nie jest zapisywane na koncie dokumentów.
- **Wyślij mi test** renderuje wiersz tak, jak zrobi to krok, i wysyła plik PDF e-mailem tylko do Ciebie, na adres z Twojego konta PlaidCloud. Temat brzmi *Test: statement, row 1*, a ostrzeżenia są wymienione w e-mailu. Bez adresu e-mail na koncie to polecenie nie zadziała.

Podgląd, **Renderowanie testowe** i **Wyślij mi test** odczytują pierwsze 100 wierszy każdej tabeli i zatrzymują się na interaktywnym limicie czasu opisanym w [Fonts, Limits and Warnings](/pl/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#limity). Uruchomienie kroku odczytuje każdy wiersz.

### Zapis

**Zapisz** zatwierdza każdy zmieniony plik jako jedną wersję. Zapis jest odrzucany z komunikatem *The template changed since you opened it.*, gdy ktoś zapisał folder po jego otwarciu u Ciebie; **Przeładuj, zachowując moje zmiany** odczytuje jego wersję i zachowuje Twoje edycje w edytorze. Zapis obejmuje najwyżej 200 plików i 5 MB.
