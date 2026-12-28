---
title: The Workspace Theme
description: Ustaw logo, nazwę firmy, kolory, czcionki, rozmiar papieru, marginesy i stopkę, które współdzieli każdy szablon raportu Typst z motywem w Twoim obszarze roboczym, oraz sposób, w jaki szablon je odczytuje.
sidebar:
  order: 6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/workspace-theme.md
---

Motyw obszaru roboczego to jeden plik, `_theme/theme.json`, w repozytorium raportów. Każdy szablon, który zaczyna się od `#show: themed`, bierze z niego nagłówek, stopkę, czcionki, papier i marginesy, więc zmiana trafia do każdego takiego raportu przy jego następnym renderowaniu. Robi tak każdy szablon startowy z wyjątkiem **Etykieta** i **Z danych tego kroku**, które ustawiają własną stronę.

Otwórz go w edytorze szablonu przyciskiem **Motyw workspace**. Okno **Motyw raportów workspace** pokazuje pola po lewej i **Strona przykładowa** po prawej. *Used by 4 templates. They pick up changes on their next render.* zlicza foldery szablonów, które zawierają `main.typ`, z `themed` lub bez. W polu **Pokaż z** wybierz **Wbudowany przykład** lub jeden z folderów, jako *statement (with no data)*, aby zobaczyć motyw na swoim szablonie.

## Pola

| Grupa | Pole | Klucz w `theme.json` | Wartość domyślna |
|---|---|---|---|
| **Marka** | **Logo** | `logo` | Brak. Nazwa pliku obrazu w folderze `_theme`. |
| **Marka** | **Nazwa firmy** | `company` | Puste. Pokazywana po prawej stronie nagłówka. |
| **Kolory** | **Podstawowy** | `primary` | `#1f4e79`. Nagłówki i nazwa firmy. |
| **Kolory** | **Akcent** | `accent` | `#c55a11`. Dla linii i wyróżnień, które rysuje szablon. |
| **Kolory** | **Kolory wykresu** | Brak | Nie pole: rząd ośmiu próbek, podgląd kolorów, których używają wykresy biblioteki, po jednym dla każdej serii. Serie 1 i 2 podążają za **Podstawowy** i **Akcent** podczas ich zmiany; serie od 3 do 8 są stałe. |
| **Kolory** | **Tekst** | `text` | `#222222`. Tekst podstawowy. |
| **Typ i strona** | **Nagłówki** | `heading_font` | DejaVu Sans |
| **Typ i strona** | **Treść** | `body_font` | DejaVu Sans |
| **Typ i strona** | **Papier** | `paper` | `a4`. Edytor oferuje `a4`, `us-letter`, `us-legal`, `a3` i `a5`. |
| **Typ i strona** | **Marginesy** | `margins` | `20mm` |
| **Stopka** | **Tekst stopki** | `footer_text` | Puste. Pokazywany po lewej stronie stopki. |
| **Stopka** | **Numery stron** | `page_numbers` | Włączone: *Page 2 of 3* po prawej stronie stopki. |

- Wykres w szablonie rysuje pierwszą serię kolorem **Podstawowy**, a drugą kolorem **Akcent**, a potem sześcioma stałymi kolorami, więc zmiana motywu przekolorowuje także wykresy. Wykres, który przekazuje własne `colors`, zachowuje je; zobacz [Wykresy](/pl/reference/workflow-steps/reports/typst-templates/library-reference/#wykresy).
- **Prześlij logo** od razu dodaje obraz do `_theme` jako wersję i wypełnia pole **Logo** jego nazwą. *Save the theme to use it.*
- **Edytuj theme.json bezpośrednio** przełącza na tekst pliku, dla kluczy bez pola, i z powrotem. `page_label` i `page_of` go nie mają: to słowa `Page` i `of` w *Page 2 of 3*, dla obszaru roboczego, który zapisuje je w innym języku. Plik otwiera się jako tekst, gdy nie jest prawidłowym JSON, nie jest obiektem lub ma wartość, której pole nie potrafi pokazać.
- **Odrzuć** porzuca Twoje edycje. **Zapisz motyw** zatwierdza `theme.json` jako jedną wersję.
- Kolory zapisuje się jako `#rgb` lub `#rrggbb`. **Papier** to nazwa rozmiaru papieru znana Typst. **Marginesy** to jedna długość, taka jak `20mm` lub `0.75in`. Klucz o innym typie niż domyślny, na przykład liczba dla `company`, jest odrzucany przy zapisie: *theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter.* Klucze, których biblioteka nie zna, są zachowywane i ignorowane.
- Tekst chiński, japoński i koreański korzysta z czcionki zapasowej Noto Sans CJK niezależnie od czcionek, a lista czcionek jest w [Fonts, Limits and Warnings](/pl/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#czcionki).
- Zapisywanie motywu wymaga tego samego uprawnienia co zapisywanie szablonu, jak opisuje [Template Files in Git](/pl/reference/workflow-steps/reports/typst-templates/files-in-git/#kto-może-odczytywać-i-zapisywać).

Gdy nie zapisano motywu, obowiązują wartości domyślne. Motyw wypchnięty do repozytorium z błędną wartością nie powoduje niepowodzenia raportu: renderowanie pomija tę wartość i ostrzega, jak w *_theme/theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter, so the default is used*. Plik, który nie jest obiektem JSON, ostrzega *_theme/theme.json is not a JSON object, so the default theme is used*.

## Jak szablon używa motywu

`#show: themed` układa każdą stronę na podstawie motywu:

- Nagłówek zawiera logo po lewej, o wysokości 10 mm, i nazwę firmy po prawej w kolorze podstawowym.
- Stopka zawiera tekst stopki po lewej i, gdy **Numery stron** są włączone, numer strony po prawej, w rozmiarze 8 pt.
- Tekst podstawowy używa czcionki treści, a nagłówki czcionki nagłówków w kolorze podstawowym, obie z czcionką zapasową Noto Sans CJK. Tekst podstawowy ma 10 pt w kolorze tekstu.
- Nazwa firmy lub tekst stopki szerszy niż jego miejsce jest łamany wewnątrz niego. Margines rośnie, aby zmieścić nagłówek lub stopkę; gdy jeden zająłby więcej niż jedną trzecią wysokości strony, jest ucinany do jednego wiersza, z wielokropkiem. Ustawienie **Marginesy** jest ograniczone do jednej trzeciej krótszego boku strony.

`theme` jest też dostępny dla szablonu jako słownik z zapisanymi wartościami nałożonymi na wartości domyślne, więc szablon może rysować tymi samymi kolorami:

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

#text(size: 22pt, weight: "bold", fill: rgb(theme.primary))[Statement]
#line(length: 100%, stroke: 1.5pt + rgb(theme.accent))
```

Szablon, który nie wywołuje `themed`, ustawia własne strony i nadal odczytuje `theme`. Aby zastąpić jedną część, umieść własne `#set page(...)` po `#show: themed`, jak robi to szablon startowy **Raport tabelaryczny** za pomocą `#set page(flipped: true)`.
