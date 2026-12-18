---
title: Report Cookbook
description: Kurze Typst-Rezepte, die den Starter-Vorlagen von PlaidCloud folgen – Kontoauszug, Rechnung, Brief, Tabellenbericht, Deckblatt und eine Seite mit Diagrammen und Barcodes –, jeweils auf der Berichtsbibliothek aufgebaut.
sidebar:
  order: 9
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/cookbook.md
---

Jedes Rezept basiert auf einem Starter aus **Neue Vorlage…** und verwendet nur [die Berichtsbibliothek](/de/reference/workflow-steps/reports/typst-templates/library-reference/). Die Quellen sind im Schritt benannt: `customer` ist eine Quelle vom Typ **Einzelner Datensatz**, und `lines`, `sales` und `quarters` sind Quellen vom Typ **Mehrere Datensätze (Tabelle)**. Jedes Feld wird mit `default:` gelesen, sodass eine Quelle mit weniger Spalten trotzdem gerendert wird und ein fehlendes Feld leer bleibt.

Um mit dem echten Ergebnis zu beginnen, erstellen Sie eine Vorlage aus einem Starter und bearbeiten Sie sie. Die Starter außer **Leer** brechen außerdem jedes Wort, das breiter als seine Spalte ist, mit `break-long-words` innerhalb der Spalte um; diese kürzeren Rezepte lassen das weg.

## Kontoauszug

Ein Kunde pro PDF. Verwenden Sie ihn in einem Reports-Batch-Schritt, dessen Stapelzeilen Kunden sind, wobei `lines` auf den Kunden der Zeile gefiltert ist.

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

## Rechnung

Basiert auf dem Starter **Rechnung**, der die Felder des Schritts mit `key-value-grid` anordnet und die Spalten, die wie Geldbeträge benannt sind, für Sie addiert. Dieses kürzere Rezept besteht aus einer Überschrift, mit dem Akzent des Designs unterstrichen, dann die Positionen mit einer Summe, die bei den letzten Zeilen bleibt. Berechnen Sie die Summe in der Abfrage der Quelle, denn Textbeträge wie `1,240.00` lassen sich zwar anzeigen, in der Vorlage aber nicht addieren.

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

## Brief

Ein Serienbrief bezieht seine Teile aus den Daten und setzt seine Absätze im Blocksatz. `signature` greift auf den Firmennamen des Designs zurück.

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

## Tabellenbericht

Eine Tabelle mit Titel im Querformat, die ihre Spalten aus der ersten Zeile übernimmt, Zahlen rechtsbündig ausrichtet und ihre Kopfzeile auf jeder Seite wiederholt.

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

## Deckblatt

Eine Titelseite für den Anfang eines Pakets. Die Abstände `1fr` und `2fr` setzen den Titel ein Drittel der Seite weit nach unten.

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

## Diagramme und Barcodes

Eine Seite mit einem Diagramm und einem Barcode, von der Bibliothek gezeichnet. Breite und Höhe eines Barcodes bezeichnen das ganze Feld, daher [bemessen Sie es für Ihren Drucker](/de/reference/workflow-steps/reports/typst-templates/library-reference/#bemessung-für-einen-300-dpi-drucker).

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

## Leer und Aus den Daten dieses Schritts

**Leer** besteht aus `#show: themed`, einer Überschrift und einer Zeile, die zeigt, wie Sie ein Feld lesen, sodass Sie mit der Seite des Designs beginnen. **Aus den Daten dieses Schritts** legt eine eigene A4-Seite mit 2 cm Rändern fest, nicht die des Designs, und schreibt aus den eigenen Quellen des Schritts einen ersten Entwurf: eine Tabelle für jede Tabellenquelle, mit ihren Spalten als Kopfzeile, und eine Zeile aus Bezeichnung und Wert für jedes Feld.
