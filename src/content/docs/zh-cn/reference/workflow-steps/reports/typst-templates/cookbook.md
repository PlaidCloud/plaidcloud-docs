---
title: Report Cookbook
description: 遵循 PlaidCloud 报表起始模板（对账单、发票、信函、表格报表、封面页，以及一页图表和条形码）的简短 Typst 示例，均基于报表库构建。
sidebar:
  order: 9
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/cookbook.md
---

每个示例都基于**新建模板…** 中的一个起始模板，并且只使用[报表库](/zh-cn/reference/workflow-steps/reports/typst-templates/library-reference/)。数据源在步骤中命名：`customer` 是**单条记录**源，`lines`、`sales` 和 `quarters` 是**多条记录（表）** 源。每个字段都带 `default:` 读取，因此列较少的源仍可渲染，缺少的字段会留空。

如需从完整版本开始，请根据起始模板创建模板并编辑它。**空白**以外的起始模板还会用 `break-long-words` 在列内断开任何比列更宽的单词，而这些较短的示例省略了它。

## 对账单

每个 PDF 对应一位客户。用于批处理行为客户的 Reports Batch 步骤，并将 `lines` 筛选为该行的客户。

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

## 发票

基于“发票”起始模板，该模板用 `key-value-grid` 排布步骤的字段，并为您汇总名称类似金额的列。这个较短的示例是标题以主题的强调色画线，之后是明细行，合计与最后几行保持在一起。请在源的查询中加上合计，因为 `1,240.00` 这样的文本金额可以显示，但在模板中无法相加。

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

## 信函

合并信函的各部分取自数据，段落两端对齐。`signature` 缺省时回退到主题的公司名称。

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

## 表格报表

横向的带标题表格，列取自第一行，数字右对齐，并在每页重复标题行。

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

## 封面页

用于文档包封面的标题页。`1fr` 和 `2fr` 的间距使标题位于页面三分之一处。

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

## 图表和条形码

由报表库绘制的一页图表和条形码。条形码的宽度和高度是整个框，因此请[按打印机调整尺寸](/zh-cn/reference/workflow-steps/reports/typst-templates/library-reference/#为-300-dpi-打印机确定尺寸)。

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

## 空白和来自此步骤的数据

**空白**即 `#show: themed`、一个标题和一行演示如何读取字段的内容，因此从主题的页面开始。**来自此步骤的数据**自行设置 2 厘米页边距的 A4 页面，而非使用主题的页面，并会根据步骤自身的源写出初稿：每个表源对应一个表，以其列为标题行，每个字段对应一行标签和值。
