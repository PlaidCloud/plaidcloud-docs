---
title: Report Cookbook
description: Recetas breves de Typst que siguen los modelos iniciales de informes de PlaidCloud (extracto, factura, carta, informe tabular, portada y una página de gráficos y códigos de barras), todas basadas en la biblioteca de informes.
sidebar:
  order: 9
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/cookbook.md
---

Cada receta se basa en un modelo inicial de **Nueva plantilla…** y usa únicamente [la biblioteca de informes](/es/reference/workflow-steps/reports/typst-templates/library-reference/). Los orígenes se nombran en el paso: `customer` es un origen de **Un solo registro**, y `lines`, `sales` y `quarters` son orígenes de **Varios registros (tabla)**. Cada campo se lee con un `default:`, de modo que un origen con menos columnas se genera igualmente, y un campo que falta queda en blanco.

Para comenzar desde el modelo real, cree una plantilla a partir de un modelo inicial y edítela. Los modelos iniciales distintos de **En blanco** también dividen dentro de su columna cualquier palabra más ancha que ella con `break-long-words`, algo que estas recetas más breves omiten.

## Extracto

Un cliente por cada PDF. Úselo en un paso Reports Batch cuyas filas de lote sean clientes, con `lines` filtrado por el cliente de la fila.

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

## Factura

Se basa en el modelo inicial de factura, que dispone los campos del paso con `key-value-grid` y suma por usted las columnas cuyo nombre sugiere un importe. Esta receta más breve es un encabezado subrayado con el color de acento del tema y, después, las líneas con un total que permanece junto a las últimas filas. Agregue el total en la consulta del origen, ya que los importes de texto como `1,240.00` se leen para mostrarse, pero no se suman en la plantilla.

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

## Carta

Una carta combinada toma sus partes de los datos y compone sus párrafos justificados. `signature` recurre al nombre de la empresa del tema.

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

## Informe tabular

Una tabla con título en horizontal que toma sus columnas de la primera fila, alinea los números a la derecha y repite su encabezado en cada página.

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

## Portada

Una página de título para el frente de un paquete de informes. Los espacios `1fr` y `2fr` colocan el título a un tercio de la altura de la página.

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

## Gráficos y códigos de barras

Una página con un gráfico y un código de barras, dibujados por la biblioteca. El ancho y el alto del código de barras son los de todo el cuadro, así que [ajuste su tamaño a su impresora](/es/reference/workflow-steps/reports/typst-templates/library-reference/#dimensionamiento-para-una-impresora-de-300-ppp).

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

## En blanco y A partir de los datos de este paso

**En blanco** es `#show: themed`, un encabezado y una línea que muestra cómo leer un campo, de modo que comienza desde la página del tema. **A partir de los datos de este paso** define su propia página A4 con márgenes de 2 cm, no la del tema, y escribe un primer borrador a partir de los orígenes del propio paso: una tabla para cada origen de tabla, con sus columnas como encabezado, y una fila de etiqueta y valor para cada campo.
