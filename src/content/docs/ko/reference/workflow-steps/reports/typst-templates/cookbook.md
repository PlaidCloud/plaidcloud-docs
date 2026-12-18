---
title: Report Cookbook
description: PlaidCloud의 보고서 스타터(명세서, 송장, 레터, 표 형식 보고서, 표지 페이지, 차트와 바코드 페이지)를 따르는 짧은 Typst 레시피이며, 모두 보고서 라이브러리로 만들어졌습니다.
sidebar:
  order: 9
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/cookbook.md
---

각 레시피는 **새 템플릿…** 의 스타터를 바탕으로 하며 [보고서 라이브러리](/ko/reference/workflow-steps/reports/typst-templates/library-reference/)만 사용합니다. 소스의 이름은 단계에서 지정합니다. `customer`는 **단일 레코드** 소스이고, `lines`, `sales`, `quarters`는 **여러 레코드(테이블)** 소스입니다. 모든 필드는 `default:`와 함께 읽으므로 열이 더 적은 소스도 렌더링되며, 없는 필드는 빈 값으로 나옵니다.

실제와 같은 것으로 시작하려면 스타터로 템플릿을 만들어 편집하십시오. **비어 있음**을 제외한 스타터는 열 너비보다 넓은 단어도 `break-long-words`로 열 안에서 줄바꿈하는데, 아래의 짧은 레시피에는 이 부분이 빠져 있습니다.

## 명세서

PDF 하나에 고객 한 명입니다. 배치 행이 고객인 Reports Batch 단계에서 사용하며, `lines`는 행의 고객으로 필터링합니다.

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

## 송장

단계의 필드를 `key-value-grid`로 배치하고 금액처럼 이름 붙은 열을 대신 합산하는 송장 스타터를 바탕으로 합니다. 이 짧은 레시피는 테마의 강조색으로 선을 그은 제목 다음에, 마지막 행들과 함께 유지되는 합계가 있는 항목들이 이어집니다. `1,240.00`과 같은 텍스트 금액은 표시용으로는 읽히지만 템플릿에서 합산되지 않으므로, 합계는 소스의 쿼리에서 추가하십시오.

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

## 레터

병합 레터는 데이터에서 각 부분을 가져오고 단락을 양쪽 정렬로 설정합니다. `signature`는 지정하지 않으면 테마의 회사 이름이 사용됩니다.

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

## 표 형식 보고서

가로 방향의 제목이 있는 테이블로, 첫 번째 행에서 열을 가져오고 숫자는 오른쪽 정렬하며 모든 페이지에서 헤더를 반복합니다.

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

## 표지 페이지

묶음의 맨 앞에 놓는 표지입니다. `1fr`과 `2fr` 공백이 제목을 위에서 3분의 1 지점에 놓습니다.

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

## 차트와 바코드

라이브러리가 그리는 차트와 바코드가 있는 페이지입니다. 바코드의 너비와 높이는 상자 전체이므로 [프린터에 맞게 크기를 정하십시오](/ko/reference/workflow-steps/reports/typst-templates/library-reference/#300-dpi-프린터용-크기-조정).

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

## 비어 있음과 이 단계의 데이터에서

**비어 있음**은 `#show: themed`, 제목 하나, 필드를 읽는 방법을 보여 주는 한 줄로 이루어져 있으므로 테마의 페이지에서 시작합니다. **이 단계의 데이터에서**는 테마가 아니라 여백 2 cm의 자체 A4 페이지를 설정하고, 단계 자체의 소스로 초안을 작성합니다. 테이블 소스마다 열을 헤더로 하는 테이블 하나를, 필드마다 레이블과 값으로 이루어진 행 하나를 만듭니다.
