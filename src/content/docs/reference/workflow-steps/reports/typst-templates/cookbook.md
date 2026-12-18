---
title: Report Cookbook
description: Short Typst recipes that follow PlaidCloud's report starters — statement, invoice, letter, tabular report, cover page and a page of charts and barcodes — each built on the report library.
sidebar:
  order: 9
---

Each recipe is based on a starter from **New template…** and uses only [the report library](/reference/workflow-steps/reports/typst-templates/library-reference/). The sources are named in the step: `customer` is a **Single Record** source, and `lines`, `sales` and `quarters` are **Multiple Records (Table)** sources. Every field is read with a `default:`, so a source with fewer columns still renders, and a missing field comes out blank.

To start from the real thing, create a template from a starter and edit it. The starters other than **Blank** also break any word wider than its column inside it with `break-long-words`, which these shorter recipes leave out.

## Statement

One customer for each PDF. Use it on a Reports Batch step whose batch rows are customers, with `lines` filtered to the row's customer.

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

## Invoice

Based on the Invoice starter, which lays out the step's fields with `key-value-grid` and adds up the columns named like money for you. This shorter recipe is a heading ruled with the theme's accent, then the lines with a total that stays with the last rows. Add the total in the source's query, since text amounts such as `1,240.00` read for display but don't add up in the template.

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

## Letter

A merged letter takes its parts from the data and sets its paragraphs justified. `signature` falls back to the theme's company name.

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

## Tabular Report

A titled table in landscape that takes its columns from the first row, aligns the numbers right, and repeats its header on every page.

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

## Cover Page

A title page for the front of a pack. The `1fr` and `2fr` spaces put the title a third of the way down.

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

## Charts and Barcodes

A page with a chart and a barcode, drawn by the library. Barcode width and height are the whole box, so [size it for your printer](/reference/workflow-steps/reports/typst-templates/library-reference/#sizing-for-a-300-dpi-printer).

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

## Blank and From This Step's Data

**Blank** is `#show: themed`, a heading and a line that shows how to read a field, so you start from the theme's page. **From this step's data** sets its own A4 page with 2 cm margins, not the theme's, and writes a first draft from the step's own sources: a table for each table source, with its columns as the header, and a row of label and value for each field.
