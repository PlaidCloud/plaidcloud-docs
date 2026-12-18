---
title: Report Cookbook
description: Krótkie przepisy Typst oparte na szablonach startowych raportów PlaidCloud — zestawienie, faktura, list, raport tabelaryczny, strona tytułowa oraz strona z wykresami i kodami kreskowymi — każdy zbudowany na bibliotece raportów.
sidebar:
  order: 9
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/cookbook.md
---

Każdy przepis opiera się na szablonie startowym z **Nowy szablon…** i używa wyłącznie [biblioteki raportów](/pl/reference/workflow-steps/reports/typst-templates/library-reference/). Źródła są nazwane w kroku: `customer` to źródło **Pojedynczy rekord**, a `lines`, `sales` i `quarters` to źródła **Wiele rekordów (tabela)**. Każde pole jest odczytywane z `default:`, więc źródło z mniejszą liczbą kolumn nadal się renderuje, a brakujące pole daje pustą wartość.

Aby zacząć od prawdziwego szablonu, utwórz szablon z szablonu startowego i edytuj go. Szablony startowe inne niż **Pusty** łamią też każde słowo szersze niż jego kolumna wewnątrz niej za pomocą `break-long-words`, czego te krótsze przepisy nie zawierają.

## Zestawienie

Jeden klient na plik PDF. Użyj go w kroku Reports Batch, którego wiersze partii to klienci, z `lines` przefiltrowanym do klienta danego wiersza.

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

= Statement

#let customer = data.at("customer", default: (:))
#let lines = table-rows(data.at("lines", default: ()))

*#customer.at("name", default: "")* \
#date(data.at("statement_date", default: ""))

#if lines.len() == 0 [
  No lines this period.
] else [
  #table(
    columns: (1fr, auto, auto),
    align: (left, right, right),
    table.header([*Description*], [*Date*], [*Amount*]),
    ..lines.map(l => (
      l.at("description", default: ""),
      date(l.at("posted", default: "")),
      money(l.at("amount", default: none), currency: "$"),
    )).flatten(),
  )
]
```

## Faktura

Oparty na szablonie startowym Faktura, który układa pola kroku za pomocą `key-value-grid` i sam sumuje kolumny nazwane jak kwoty pieniężne. Ten krótszy przepis to nagłówek podkreślony akcentem motywu, a następnie pozycje z sumą, która pozostaje razem z ostatnimi wierszami. Dodaj sumę w zapytaniu źródła, ponieważ kwoty w postaci tekstu, takie jak `1,240.00`, są odczytywane do wyświetlenia, ale nie sumują się w szablonie.

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

#text(size: 26pt, weight: "bold", fill: rgb(theme.primary))[INVOICE]
#line(length: 100%, stroke: 1.5pt + rgb(theme.accent))

Invoice #data.at("invoice_number", default: "") for #data.at("customer", default: (:)).at("name", default: "")

#let rows = table-rows(data.at("lines", default: ()))
#keep-table(
  columns: (1fr, auto, auto),
  header: ([*Item*], [*Qty*], [*Amount*]),
  rows: rows.map(r => (
    [#r.at("item", default: "")],
    [#r.at("qty", default: "")],
    [#money(r.at("amount", default: none), currency: "$")],
  )),
  footer: ([*Total due*], [], [*#money(data.at("total", default: none), currency: "$")*]),
  keep: 3,
  align: (left, right, right),
)

#align(right, qr("https://example.com/pay/" + data.at("invoice_number", default: ""), size: 22mm))
```

## List

List seryjny pobiera swoje części z danych i ustawia akapity wyjustowane. `signature` przyjmuje domyślnie nazwę firmy z motywu.

```typ
#import "/plaid/v1/lib.typ": *
#show: themed
#set par(justify: true, leading: 0.7em)

#align(right, data.at("date", default: ""))
#v(8mm)
#data.at("recipient", default: "") \
#data.at("address", default: "")
#v(8mm)
#strong(data.at("subject", default: ""))

#data.at("salutation", default: "Dear Sir or Madam,")

#data.at("body", default: "")

#data.at("closing", default: "Sincerely,")
#v(16mm)
#data.at("signature", default: theme.company)
```

## Raport tabelaryczny

Tabela z tytułem w orientacji poziomej, która bierze kolumny z pierwszego wiersza, wyrównuje liczby do prawej i powtarza nagłówek na każdej stronie.

```typ
#import "/plaid/v1/lib.typ": *
#show: themed
#set page(flipped: true)
#set text(size: 8.5pt)

= #data.at("title", default: "Report")

#let rows = table-rows(data.at("sales", default: ()))
#if rows.len() > 0 {
  let columns = rows.first().keys()
  table(
    columns: columns.map(_ => 1fr),
    align: columns.map(c => if rows.all(r => is-numeric(r.at(c, default: none))) { right } else { left }),
    table.header(..columns.map(c => strong(sentence-case(c)))),
    ..rows.map(r => columns.map(c => formatted(r.at(c, default: "")))).flatten(),
  )
} else [No rows to show.]
```

## Strona tytułowa

Strona tytułowa na początek pakietu. Odstępy `1fr` i `2fr` umieszczają tytuł w jednej trzeciej wysokości strony.

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

#v(1fr)
#block(inset: (left: 14pt), stroke: (left: 4pt + rgb(theme.accent)))[
  #text(size: 34pt, weight: "bold", fill: rgb(theme.primary))[#data.at("title", default: "Report")]
  #if data.at("subtitle", default: "") != "" [
    \ #text(size: 15pt)[#data.subtitle]
  ]
]
#v(2fr)
```

## Wykresy i kody kreskowe

Strona z wykresem i kodem kreskowym, rysowanymi przez bibliotekę. Szerokość i wysokość kodu kreskowego to cały jego obszar, więc [dobierz rozmiar do swojej drukarki](/pl/reference/workflow-steps/reports/typst-templates/library-reference/#dopasowanie-do-drukarki-300-dpi).

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

= Sales by Quarter

#let rows = table-rows(data.at("quarters", default: ()))
#bar-chart(
  categories: rows.map(r => r.at("quarter", default: "")),
  series: ((name: "Sales", values: rows.map(r => r.at("sales", default: none))),),
  height: 180pt,
)

#grid(columns: (1fr, 1fr), gutter: 12pt,
  pie-chart(labels: rows.map(r => r.at("quarter", default: "")), values: rows.map(r => r.at("sales", default: none))),
  barcode(data.at("order_id", default: ""), kind: "code128", width: 60mm, height: 14mm))
```

## Pusty i Z danych tego kroku

**Pusty** to `#show: themed`, nagłówek i wiersz pokazujący, jak odczytać pole, więc zaczynasz od strony motywu. **Z danych tego kroku** ustawia własną stronę A4 z marginesami 2 cm, a nie stronę motywu, i zapisuje pierwszy szkic na podstawie własnych źródeł kroku: tabelę dla każdego źródła tabelarycznego, z jego kolumnami jako nagłówkiem, oraz wiersz z etykietą i wartością dla każdego pola.
