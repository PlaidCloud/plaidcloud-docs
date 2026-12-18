---
title: Report Cookbook
description: De courtes recettes Typst qui suivent les modèles de départ de rapport de PlaidCloud — relevé, facture, lettre, rapport tabulaire, page de couverture et page de graphiques et de codes-barres — chacune construite sur la bibliothèque de rapports.
sidebar:
  order: 9
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/cookbook.md
---

Chaque recette s'appuie sur un modèle de départ proposé par **Nouveau modèle…** et utilise uniquement [la bibliothèque de rapports](/fr/reference/workflow-steps/reports/typst-templates/library-reference/). Les sources sont nommées dans l'étape : `customer` est une source **Enregistrement unique**, et `lines`, `sales` et `quarters` sont des sources **Plusieurs enregistrements (table)**. Chaque champ est lu avec un `default:` : une source qui compte moins de colonnes est donc tout de même générée, et un champ absent sort vide.

Pour partir du modèle réel, créez un modèle à partir d'un modèle de départ et modifiez-le. Les modèles de départ autres que **Vide** coupent aussi tout mot plus large que sa colonne à l'intérieur de celle-ci avec `break-long-words`, ce que ces recettes plus courtes omettent.

## Relevé

Un client pour chaque PDF. Utilisez-le dans une étape Reports Batch dont les lignes de lot sont des clients, avec `lines` filtré sur le client de la ligne.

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

## Facture

Elle s'appuie sur le modèle de départ Facture, qui dispose les champs de l'étape avec `key-value-grid` et additionne pour vous les colonnes dont le nom évoque un montant. Cette recette plus courte est un titre souligné d'un filet de la couleur d'accent du thème, puis les lignes avec un total qui reste avec les dernières lignes. Ajoutez le total dans la requête de la source, car des montants sous forme de texte comme `1,240.00` se lisent pour l'affichage mais ne s'additionnent pas dans le modèle.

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

## Lettre

Une lettre fusionnée tire ses parties des données et justifie ses paragraphes. `signature` se replie sur le nom de l'entreprise du thème.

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

## Rapport tabulaire

Une table titrée en paysage qui tire ses colonnes de la première ligne, aligne les nombres à droite et répète son en-tête sur chaque page.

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

## Page de couverture

Une page de titre pour le début d'un dossier. Les espaces `1fr` et `2fr` placent le titre au tiers de la hauteur.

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

## Graphiques et codes-barres

Une page avec un graphique et un code-barres, dessinés par la bibliothèque. La largeur et la hauteur du code-barres correspondent à la boîte entière ; [dimensionnez-le pour votre imprimante](/fr/reference/workflow-steps/reports/typst-templates/library-reference/#dimensionner-pour-une-imprimante-300-dpi).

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

## Vide et À partir des données de cette étape

**Vide** se réduit à `#show: themed`, un titre et une ligne qui montre comment lire un champ : vous partez donc de la page du thème. **À partir des données de cette étape** définit sa propre page A4 avec des marges de 2 cm, et non celle du thème, et rédige une première ébauche à partir des propres sources de l'étape : une table pour chaque source de type table, avec ses colonnes comme en-tête, et une ligne de libellé et de valeur pour chaque champ.
