---
title: The Report Library
description: Dokumentacja biblioteki Typst /plaid/v1, którą importują szablony raportów — dane i motyw, formatowanie liczb i dat, elementy strony, keep-table, qr, barcode i wykresy.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/library-reference.md
---

Każdy szablon zaczyna się od zaimportowania biblioteki, którą PlaidCloud dostarcza razem z rendererem. Nie jest pobierana i nie można jej edytować ani zastąpić z repozytorium raportów.

```typ
#import "/plaid/v1/lib.typ": *
```

Tam, gdzie poniższy parametr ma wartość domyślną, jest ona pokazana. Wartość danych, której funkcja nie może użyć, nie powoduje niepowodzenia dokumentu: funkcja pokazuje ją tak, jak podano, lub rysuje pusty obszar, a renderer wymienia ostrzeżenie. Nieznane `ec` lub `kind` zatrzymuje renderowanie. Komunikaty wymienia [Fonts, Limits and Warnings](/pl/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#ostrzeżenia).

## Dane, pliki i motyw

| Nazwa | Co to jest |
|---|---|
| `data` | Słownik przekazywany przez krok. Zobacz [What a Template Receives](/pl/reference/workflow-steps/reports/typst-templates/what-a-template-receives/). |
| `files` | Ścieżki w repozytorium raportów, które renderer dotąd umieścił, aby szablon mógł sprawdzić istnienie pliku zamiast zawieść na brakującym. |
| `theme` | [Motyw obszaru roboczego](/pl/reference/workflow-steps/reports/typst-templates/workspace-theme/) nałożony na wartości domyślne. |
| `themed` | Używaj jako `#show: themed`: rozmiar strony, marginesy, nagłówek, stopka i czcionki z motywu. |
| `img(path, missing: none, ..args)` | `image`, które łagodnie się degraduje. `path` jest liczona od katalogu głównego repozytorium. Gdy pliku nie ma, rysuje `missing` i ostrzega; `none` lub pusta ścieżka rysuje `missing` bez ostrzeżenia. `args` trafiają do `image`. |

## Formatowanie

Wartość, która nie jest jednoznacznie liczbą lub prawdziwą datą, jest pokazywana tak, jak podano, a renderowanie ostrzega *not a number or date, shown as given*. Arytmetyka jest dziesiętna, więc `2.675` do dwóch miejsc to `2.68`: połówki zaokrągla się od zera.

| Funkcja | Wynik |
|---|---|
| `number(x, decimals: 0, group: ",", point: ".", negative: "minus", empty: "")` | `1,234.57` dla `1234.567` z `decimals: 2`. `negative: "parens"` zapisuje `(1,234)`. `x` równe `none` lub puste daje `empty`. Odczytuje liczby i tekst liczbowy, w tym `1,234.50`, `(12.5)` i `1.5e3`. |
| `money(x, currency: "", decimals: 2, ..)` | `number` z walutą: jednoznakowy symbol, taki jak `$`, `£`, `€` lub `¥`, albo `US$` lub `R$`, trafia na początek (`-$12.00`); kod, taki jak `EUR`, trafia na koniec, po spacji niełamliwej. Przyjmuje pozostałe parametry `number`. |
| `percent(x, decimals: 1, ..)` | `0.256` jako `25.6%`. |
| `date(x, format: "[day padding:none] [month repr:long] [year]", empty: "")` | `"2026-12-03"` jako `3 December 2026`. `x` to tekst `YYYY-MM-DD`, opcjonalnie z godziną po nim, i musi być prawdziwą datą kalendarzową. `format` to [format daty i godziny Typst](https://typst.app/docs/reference/foundations/datetime/). |

## Elementy strony

| Funkcja | Wynik |
|---|---|
| `page-x-of-y(prefix: "Page ", sep: " of ")` | *Page 2 of 3*, do stopki. |
| `page-number()` | Numer strony. |
| `three-slot(lead: none, mid: none, trail: none)` | Wiersz z trzema miejscami na nagłówek lub stopkę: lewe, środkowe i prawe, gdzie lewe i prawe dzielą szerokość, a środkowe zajmuje tyle, ile potrzebuje. |

```typ
#set page(footer: three-slot(lead: [Acme Co], trail: page-x-of-y()))
```

## Tabele, które trzymają się razem

`keep-table(columns: (), header: (), rows: (), footer: (), keep: 3, ..style)` rysuje tabelę, której ostatnie `keep` wierszy treści i wiersze `footer` nigdy nie rozdzielają się na granicy stron, więc suma nigdy nie stoi sama na górze strony. Nagłówek powtarza się na każdej stronie.

- `rows` to tablica tablic wierszy. `header` i `footer` to tablice komórek; komórką stopki może być `table.cell(colspan: 2, ..)`.
- `keep: 0` lub `none` nie trzyma niczego razem. Gdy zachowywane wiersze są wyższe niż strona pomniejszona o nagłówek, przepływają przez strony jak zwykła tabela.
- `style` przyjmuje argumenty [`table`](https://typst.app/docs/reference/model/table/) z Typst, takie jak `align`, `inset` i `stroke`.

```typ
#keep-table(
  columns: (1fr, auto),
  header: (strong[Item], strong[Amount]),
  rows: lines.map(l => (l.description, money(l.amount, currency: "$"))),
  footer: ([Total], [#money(total, currency: "$")]),
  align: (left, right),
)
```

## Pomocniki tekstowe

Używają ich szablony startowe. `break-long-words`, `break-long-word`, `ellipsized` i `key-value-grid` mierzą tekst, więc wywołuj je tam, gdzie Typst ma kontekst, na przykład wewnątrz `layout(size => ..)`. Pozostałe działają wszędzie.

| Funkcja | Wynik |
|---|---|
| `break-long-words(s, room, look: text)` | `s` z każdym słowem szerszym niż `room` złamanym wewnątrz, aby długi identyfikator lub adres e-mail nie wypchnął kolumny poza stronę. `look` rysuje fragment tak, jak jest pokazywany, na przykład `strong`. Wszystko, co nie jest tekstem, wraca jako zawartość. |
| `break-long-word(word, room, look: text)` | To samo dla jednego słowa. |
| `ellipsized(s, room, look: text)` | `s` ucięte do jednego wiersza o szerokości `room` z wielokropkiem lub w całości, gdy się mieści. |
| `sentence-case(key)` | `unit_price` jako *Unit price*, na etykietę kolumny. |
| `table-rows(v)` | Wiersze źródła tabelarycznego, z których można zbudować wiersz tabeli; pusta tablica dla czegokolwiek innego. |
| `is-numeric(v)`, `formatted(v)` | Czy `v` jest liczbą; liczba z grupowaniem, bez miejsc dziesiętnych dla liczby całkowitej i z dwoma dla zmiennoprzecinkowej (także `5.0`), cokolwiek innego tak, jak podano. |
| `key-value-grid(fields, width, format: v => v)` | `fields`, tablica par `(key, value)`, jako siatka etykiet i pogrubionych wartości na szerokości `width`. |
| `bold(t)` | Pogrubiony tekst. |

## Kody QR

`qr(data, size: 20mm, ec: "M", quiet: true, fill: black)` rysuje kwadratowy kod QR. `size` to cały obszar, wraz z czteromodułową strefą ciszy, gdy `quiet` jest włączone. `ec` to korekcja błędów: `"L"`, `"M"`, `"Q"` lub `"H"`. Tekst jest kodowany jako UTF-8, a liczba jako jej cyfry. `ec` inne niż jedna z tych czterech wartości zatrzymuje renderowanie. Kod mieści najwyżej 2953 bajty przy **L**, 2331 przy **M**, 1663 przy **Q** i 1273 przy **H**; powyżej tego lub bez danych `qr` rysuje pusty obszar i ostrzega.

## Kody kreskowe

`barcode(data, kind: "code128", width: 40mm, height: 12mm, hrt: true, hrt-size: 7pt, quiet: true, fill: black)` rysuje kod kreskowy 1D lub 2D. `width` i `height` to cały obszar, wraz ze strefą ciszy i podpisem. Dla rodzaju 1D kreski wypełniają wysokość obszaru, a `hrt` dodaje poniżej tekst czcionką o stałej szerokości w rozmiarze `hrt-size`; rodzaj 2D zachowuje swój kształt wewnątrz obszaru.

| `kind` | Przyjmuje |
|---|---|
| `code128` | Do 101 drukowalnych znaków ASCII lub 40 bajtów, gdy występują inne. |
| `gs1-128` | `"(01)09501101530003(10)ABC123"`: każdy identyfikator aplikacji w nawiasach, o dozwolonej dla niego długości. |
| `code39` | Do 86 znaków spośród `0-9`, `A-Z`, `a-z`, spacji i `. $ / + % -`. |
| `ean13` | 12 lub 13 cyfr. 12 cyfr otrzymuje cyfrę kontrolną; błędna trzynasta cyfra jest odrzucana. |
| `upca` | 11 lub 12 cyfr, sprawdzanych tak samo. |
| `itf14` | 13 lub 14 cyfr, sprawdzanych tak samo. |
| `i25` | Od 1 do 125 cyfr. |
| `datamatrix` | Do 1500 bajtów, symbol kwadratowy. |
| `pdf417` | Do 900 bajtów. |

`ean13` i `upca` przyjmują też spację lub `+`, a następnie dodatek z 2 lub 5 cyframi. Wartość, której dany rodzaj nie potrafi zakodować, rysuje pusty obszar i ostrzega *barcode: ean13 cannot encode this value, an empty box was drawn*; nieznany `kind` zatrzymuje renderowanie i wymienia istniejące rodzaje.

### Dopasowanie do drukarki 300 dpi

Przy 300 dpi jeden punkt to 0,085 mm, a kreska drukuje się czysto tylko wtedy, gdy ma kilka punktów szerokości. Ponieważ `width` obejmuje strefę ciszy, dłuższa wartość zwęża każdą kreskę w tym samym obszarze, więc dobierz obszar do wartości. Kod kreskowy 1D, którego najwęższa kreska ma poniżej 0,17 mm, ostrzega *Make the barcode wider.*:

- **Code 128.** Wartość o *n* znakach zajmuje około 11 × *n* + 35 modułów, plus po 10 z każdej strony na strefę ciszy. Utrzymuj każdy moduł na poziomie co najmniej 0,19 mm, czyli około dwóch punktów. *Szerokość* ≥ 0,19 mm × (11 × *n* + 55): 55 mm dla 21 znaków `PLAID-INV-2026-000123` i 95 mm dla 40.
- **Krótsze jest łatwiejsze.** EAN-13, UPC-A i ITF-14 są na tyle krótkie, że drukują się czysto przy 38 do 60 mm. Gdy obszaru nie można poszerzyć, skróć wartość lub użyj `datamatrix`.
- **Kody QR.** Przewidź około 30 mm dla wartości o 300 znakach. Zostaw `quiet: true`; Data Matrix nie skanuje się bez strefy ciszy.
- **Drukuj prosto.** Czarny na białym, w skali 100%.

## Wykresy

Wykresy rysuje biblioteka, czcionką szablonu w rozmiarze `size` (8 pt) i z tym samym kształtem danych dla każdego. `width` to długość lub część dostępnego miejsca, domyślnie `100%`. Wykres nigdy nie jest wyższy niż miejsce, w którym się znajduje, a szerszy od niego jest obcinany przez stronę, z ostrzeżeniem podającym szerokości. Etykieta zbyt długa jak na swoje miejsce kończy się wielokropkiem, legenda zajmuje tyle wierszy, ile potrzebują jej nazwy, a puste dane rysują `empty-label`, *No data*. Wartość, która nie jest liczbą, jest pomijana w wykresie liniowym lub punktowym, z ostrzeżeniem; brakująca wartość (`none`) jest pomijana bez ostrzeżenia. W wykresie słupkowym lub kołowym obie są rysowane jako 0, z ostrzeżeniem.

| Funkcja | Dane | Uwagi |
|---|---|---|
| `bar-chart(categories: (), series: (), ..)` | `series` to `((name: "Sales", values: (..)), ..)`, po jednej wartości na kategorię. | `stacked: false`, `horizontal: false`, `height: 170pt`, `colors` (kolory motywu, zobacz `palette`), `value-labels: auto`, `format: fmt-compact` dla osi, `label-format: fmt-compact` dla etykiet wartości, `prefix: ""`, `legend: auto`, `empty-label: "No data"`. W wykresie pionowym `overlay: (name: "Margin", values: (..))` dodaje linię na drugiej osi po prawej, której podziałki `line-format` zapisuje jako procenty. |
| `line-chart(x: (), series: (), ..)` | `x` to liczby lub tekst `YYYY-MM-DD`; `series` jak w `bar-chart`. | `height: 170pt`, `colors`, `format`, `prefix`, `legend: auto`, `markers: auto`. |
| `pie-chart(labels: (), values: (), ..)` | Jedna wartość na każdą etykietę. | `donut: false`, `height: 150pt`, `colors`, `format: fmt-full`. Wartość ujemna jest rysowana jako 0. |
| `scatter-chart(series: (), ..)` | `series` to `((name: "A", points: ((x, y), ..)), ..)`. | `height: 170pt`, `colors`, `format`, `legend: auto`. |
| `sparkline(values, ..)` | Tablica liczb, na tyle mała, by zmieścić się w komórce tabeli lub wierszu tekstu. | `width: 60pt`, `height: 12pt`, `color`, `dot: true`, `bars: false`. |
| `fmt-compact(x, digits: 1)`, `fmt-full(x)` | Jedna liczba. | `48.2M`, `-2.5M`, `12.3K`, `1,200` i `48,200,000`: formaty używane przez wykresy. `fmt-compact` zapisuje K od 10 000, M od miliona i B od miliarda, a mniejszą liczbę w całości. |
| `palette` | Tablica ośmiu stałych kolorów. | Domyślne `colors` wykresu to kolory podstawowy i akcentowy motywu, a następnie ostatnie sześć z `palette`, więc domyślne kolory podążają za [motywem obszaru roboczego](/pl/reference/workflow-steps/reports/typst-templates/workspace-theme/); `sparkline` rysuje kolorem podstawowym motywu. Przekazane `colors` (`color` dla `sparkline`) są używane bez zmian: przekaż `palette` lub własną tablicę. |

```typ
#bar-chart(
  categories: sales.map(r => r.quarter),
  series: ((name: "Sales", values: sales.map(r => r.amount)),),
  prefix: "$",
  height: 180pt,
)
```
