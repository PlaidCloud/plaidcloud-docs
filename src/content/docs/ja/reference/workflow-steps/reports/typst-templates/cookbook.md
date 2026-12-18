---
title: Report Cookbook
description: 明細書、請求書、レター、表形式レポート、表紙ページ、グラフとバーコードのページという PlaidCloud のレポート用スターターに沿った、短い Typst レシピ集です。いずれもレポートライブラリを使って作成されています。
sidebar:
  order: 9
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/cookbook.md
---

各レシピは、**新規テンプレート…** ボタンから使えるスターターに基づいており、[レポートライブラリ](/ja/reference/workflow-steps/reports/typst-templates/library-reference/)だけを使用しています。ソースの名前はステップで指定します。`customer` は**単一レコード**のソース、`lines`、`sales`、`quarters` は**複数レコード（テーブル）** のソースです。すべてのフィールドは `default:` を付けて読み取るため、列の少ないソースでも描画でき、存在しないフィールドは空白になります。

実際のスターターから始めるには、スターターからテンプレートを作成して編集します。**空白**以外のスターターでは、列の中で幅を超える単語も `break-long-words` で折り返しますが、ここに挙げる短いレシピでは省略しています。

## 明細書

顧客 1 社につき PDF 1 つです。バッチの行が顧客である Reports Batch ステップで使用し、`lines` はその行の顧客で絞り込みます。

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

## 請求書

請求書スターターに基づいています。このスターターは `key-value-grid` でステップのフィールドを配置し、金額のような名前の列を自動的に合計します。ここに挙げる短いレシピは、テーマのアクセントカラーで罫線を引いた見出しに続けて明細行を並べ、合計は最後の数行と同じページに保たれます。`1,240.00` のようなテキストの金額は表示には使えますが、テンプレート内では合算できないため、合計はソースのクエリで追加してください。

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

## レター

差し込みレターは、各部分をデータから取得し、段落を両端揃えで組みます。`signature` が指定されていない場合は、テーマの会社名が使われます。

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

## 表形式レポート

見出し付きのテーブルを横向きで組み、最初の行から列を取得し、数値を右揃えにして、すべてのページでヘッダーを繰り返します。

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

## 表紙ページ

レポートセットの先頭に付ける表紙です。`1fr` と `2fr` のスペースにより、タイトルは上から 3 分の 1 の位置に配置されます。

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

## グラフとバーコード

ライブラリで描画するグラフとバーコードを含むページです。バーコードの幅と高さはボックス全体のサイズなので、[お使いのプリンターに合わせたサイズにしてください](/ja/reference/workflow-steps/reports/typst-templates/library-reference/#300-dpi-のプリンター向けのサイズ設定)。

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

## 空白とこのステップのデータから

**空白**は `#show: themed`、見出し、フィールドの読み取り方を示す 1 行で構成されるため、テーマのページから始められます。**このステップのデータから**は、テーマではなく独自の A4 ページ（余白 2 cm）を設定し、ステップ自身のソースから最初の下書きを作成します。テーブルのソースごとに、その列をヘッダーとするテーブルを作り、各フィールドにはラベルと値の行を作ります。
