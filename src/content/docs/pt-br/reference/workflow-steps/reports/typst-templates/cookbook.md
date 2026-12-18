---
title: Report Cookbook
description: Receitas curtas em Typst que seguem os modelos iniciais de relatório do PlaidCloud — extrato, fatura, carta, relatório tabular, página de capa e uma página de gráficos e códigos de barras —, todas construídas sobre a biblioteca de relatórios.
sidebar:
  order: 9
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/cookbook.md
---

Cada receita se baseia em um modelo inicial de **Novo modelo…** e usa apenas [a biblioteca de relatórios](/pt-br/reference/workflow-steps/reports/typst-templates/library-reference/). As origens são nomeadas na etapa: `customer` é uma origem de **Registro único**, e `lines`, `sales` e `quarters` são origens de **Vários registros (tabela)**. Todo campo é lido com um `default:`, de modo que uma origem com menos colunas ainda renderiza, e um campo ausente sai em branco.

Para começar com o modelo real, crie um modelo a partir de um modelo inicial e edite-o. Os modelos iniciais, exceto **Em branco**, também quebram, com `break-long-words`, qualquer palavra mais larga que a coluna dentro dela, o que estas receitas mais curtas deixam de fora.

## Extrato

Um cliente para cada PDF. Use-o em uma etapa Reports Batch cujas linhas do lote são clientes, com `lines` filtrado pelo cliente da linha.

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

## Fatura

Baseada no modelo inicial **Fatura**, que organiza os campos da etapa com `key-value-grid` e soma para você as colunas com nome de valor monetário. Esta receita mais curta é um título sublinhado com o destaque do tema e, depois, as linhas com um total que permanece junto das últimas linhas. Some o total na consulta da origem, pois valores em texto como `1,240.00` são lidos para exibição, mas não somam no modelo.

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

Uma carta mesclada obtém suas partes dos dados e define seus parágrafos justificados. `signature` recorre ao nome da empresa do tema.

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

## Relatório tabular

Uma tabela com título, em paisagem, que obtém as colunas da primeira linha, alinha os números à direita e repete o cabeçalho em todas as páginas.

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

## Página de capa

Uma página de título para a frente de um pacote. Os espaços `1fr` e `2fr` colocam o título a um terço da altura da página.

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

## Gráficos e códigos de barras

Uma página com um gráfico e um código de barras, desenhados pela biblioteca. A largura e a altura do código de barras são a caixa inteira, portanto [dimensione-o para a sua impressora](/pt-br/reference/workflow-steps/reports/typst-templates/library-reference/#dimensionamento-para-uma-impressora-de-300-dpi).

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

## Em branco e dos dados deste passo

**Em branco** é `#show: themed`, um título e uma linha que mostra como ler um campo, para que você comece pela página do tema. **Dos dados deste passo** define a própria página A4 com margens de 2 cm, não a do tema, e escreve um primeiro rascunho a partir das origens da própria etapa: uma tabela para cada origem de tabela, com as colunas dela como cabeçalho, e uma linha de rótulo e valor para cada campo.
