---
title: The Report Library
description: レポートテンプレートがインポートする /plaid/v1 Typst ライブラリのリファレンスです。データとテーマ、数値と日付の書式設定、ページの装飾要素、keep-table、qr、barcode、グラフを説明します。
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/library-reference.md
---

すべてのテンプレートは、まずライブラリをインポートします。ライブラリは PlaidCloud がレンダラーに同梱して提供するもので、取得されることはなく、レポートリポジトリから編集したり置き換えたりすることもできません。

```typ
#import "/plaid/v1/lib.typ": *
```

以下のパラメーターにデフォルトがある場合は、そのデフォルトを示しています。関数が使用できないデータの値を受け取っても、ドキュメントは失敗しません。関数はその値をそのまま表示するか、空のボックスを描画し、レンダラーが警告を一覧表示します。不明な `ec` や `kind` を指定すると、レンダリングが停止します。メッセージの一覧は [Fonts, Limits and Warnings](/ja/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#警告) にあります。

## データ、ファイル、テーマ

| 名前 | 内容 |
|---|---|
| `data` | ステップが渡すディクショナリです。[What a Template Receives](/ja/reference/workflow-steps/reports/typst-templates/what-a-template-receives/)を参照してください。 |
| `files` | レンダラーがこれまでに配置した、レポートリポジトリ内のパスです。テンプレートは、存在しないファイルで失敗する代わりに、ファイルの有無を確認できます。 |
| `theme` | デフォルトに重ねた[ワークスペーステーマ](/ja/reference/workflow-steps/reports/typst-templates/workspace-theme/)です。 |
| `themed` | `#show: themed` として使用します。ページサイズ、余白、ヘッダー、フッター、フォントをテーマから設定します。 |
| `img(path, missing: none, ..args)` | 失敗しても動作を続ける `image` です。`path` はリポジトリのルートからのパスです。ファイルがない場合は `missing` を描画して警告します。`none` または空のパスの場合は、警告なしで `missing` を描画します。`args` は `image` に渡されます。 |

## 書式設定

数値や実在する日付だと明確に判断できない値は、そのまま表示され、描画時に *not a number or date, shown as given* と警告されます。演算は 10 進数で行われるため、`2.675` を小数点以下 2 桁にすると `2.68` になります。0.5 は 0 から遠い方向に丸められます。

| 関数 | 結果 |
|---|---|
| `number(x, decimals: 0, group: ",", point: ".", negative: "minus", empty: "")` | `decimals: 2` で `1234.567` を指定すると `1,234.57` になります。`negative: "parens"` を指定すると `(1,234)` と書きます。`x` が `none` または空白の場合は `empty` になります。`1,234.50`、`(12.5)`、`1.5e3` を含む、数値と数値のテキストを読み取ります。 |
| `money(x, currency: "", decimals: 2, ..)` | 通貨付きの `number` です。`$`、`£`、`€`、`¥` などの 1 文字の記号、または `US$` や `R$` は前に付きます（`-$12.00`）。`EUR` などのコードは、改行しないスペースを挟んで後ろに付きます。`number` のその他のパラメーターを受け取ります。 |
| `percent(x, decimals: 1, ..)` | `0.256` を `25.6%` にします。 |
| `date(x, format: "[day padding:none] [month repr:long] [year]", empty: "")` | `"2026-12-03"` を `3 December 2026` にします。`x` は `YYYY-MM-DD` 形式のテキストで、その後ろに時刻を付けてもかまいません。実在するカレンダー上の日付である必要があります。`format` は [Typst の日時書式](https://typst.app/docs/reference/foundations/datetime/)です。 |

## ページの装飾要素

| 関数 | 結果 |
|---|---|
| `page-x-of-y(prefix: "Page ", sep: " of ")` | フッター用の *Page 2 of 3* です。 |
| `page-number()` | ページ番号です。 |
| `three-slot(lead: none, mid: none, trail: none)` | ヘッダーまたはフッター用の 3 つのスロットの行です。左、中央、右があり、左と右が幅を分け合い、中央は必要な幅を取ります。 |

```typ
#set page(footer: three-slot(lead: [Acme Co], trail: page-x-of-y()))
```

## まとまりを保つテーブル

`keep-table(columns: (), header: (), rows: (), footer: (), keep: 3, ..style)` は、本体の最後の `keep` 行と `footer` の行が、改ページで分かれることのないテーブルを描画します。そのため、合計だけがページの先頭に残ることはありません。ヘッダーはすべてのページで繰り返されます。

- `rows` は行の配列の配列です。`header` と `footer` はセルの配列で、フッターのセルには `table.cell(colspan: 2, ..)` を使用できます。
- `keep: 0` または `none` を指定すると、何もまとめて保持しません。保持する行が、ヘッダーを除いたページの高さより高い場合は、通常のテーブルと同様にページをまたいで流れます。
- `style` には、`align`、`inset`、`stroke` など、Typst の [`table`](https://typst.app/docs/reference/model/table/) の引数を指定できます。

```typ
#keep-table(
  columns: (1fr, auto),
  header: (strong[Item], strong[Amount]),
  rows: lines.map(l => (l.description, money(l.amount, currency: "$"))),
  footer: ([Total], [#money(total, currency: "$")]),
  align: (left, right),
)
```

## テキストのヘルパー

スターターはこれらを使用しています。`break-long-words`、`break-long-word`、`ellipsized`、`key-value-grid` はテキストの大きさを測るため、`layout(size => ..)` の内側など、Typst にコンテキストがある場所で呼び出してください。それ以外はどこでも使用できます。

| 関数 | 結果 |
|---|---|
| `break-long-words(s, room, look: text)` | `room` より幅が広いすべての単語を、その中で折り返した `s` です。そのため、長い ID やメールアドレスが列をページの外に押し出すことはありません。`look` は、`strong` など、各部分の表示方法を指定します。テキストではないものは、コンテンツとして返されます。 |
| `break-long-word(word, room, look: text)` | 1 つの単語について、同じ処理を行います。 |
| `ellipsized(s, room, look: text)` | `room` の幅の 1 行に省略記号付きで切り詰めた `s` です。収まる場合はそのままです。 |
| `sentence-case(key)` | 列ラベル用に、`unit_price` を *Unit price* にします。 |
| `table-rows(v)` | テーブルの行にできるテーブルソースの行です。それ以外のものには空の配列を返します。 |
| `is-numeric(v)`、`formatted(v)` | `v` が数値かどうか。数値は桁区切りが付き、整数は小数なし、浮動小数点数（`5.0` も含む）は小数点以下 2 桁になり、それ以外はそのまま返されます。 |
| `key-value-grid(fields, width, format: v => v)` | `(key, value)` のペアの配列 `fields` を、`width` の幅にわたって、ラベルと太字の値のグリッドにします。 |
| `bold(t)` | 太字のテキストです。 |

## QR コード

`qr(data, size: 20mm, ec: "M", quiet: true, fill: black)` は、正方形の QR コードを描画します。`size` はボックス全体の大きさで、`quiet` がオンの場合は 4 モジュール分の余白（クワイエットゾーン）を含みます。`ec` は誤り訂正で、`"L"`、`"M"`、`"Q"`、`"H"` のいずれかです。テキストは UTF-8 としてエンコードされ、数値はその桁の数字としてエンコードされます。この 4 つ以外の `ec` を指定すると、レンダリングが停止します。コードに格納できるのは、**L** で最大 2,953 バイト、**M** で 2,331 バイト、**Q** で 1,663 バイト、**H** で 1,273 バイトです。これを超える場合やデータがない場合、`qr` は空のボックスを描画して警告します。

## バーコード

`barcode(data, kind: "code128", width: 40mm, height: 12mm, hrt: true, hrt-size: 7pt, quiet: true, fill: black)` は、1 次元または 2 次元のバーコードを描画します。`width` と `height` は、余白とキャプションを含むボックス全体の大きさです。1 次元の種類では、バーがボックスの高さいっぱいに描画され、`hrt` を指定すると、等幅フォントの `hrt-size` で下にテキストが追加されます。2 次元の種類では、ボックスの内側で形が保たれます。

| `kind` | 受け付ける値 |
|---|---|
| `code128` | 印字可能な ASCII 文字で最大 101 文字。それ以外の文字が含まれる場合は 40 バイトまでです。 |
| `gs1-128` | `"(01)09501101530003(10)ABC123"`: 各アプリケーション識別子をかっこで囲み、許容される長さにします。 |
| `code39` | `0-9`、`A-Z`、`a-z`、スペース、`. $ / + % -` のうち最大 86 文字です。 |
| `ean13` | 12 桁または 13 桁の数字です。12 桁の場合はチェックデジットが付加され、13 桁目が誤っている場合は拒否されます。 |
| `upca` | 11 桁または 12 桁の数字で、同様にチェックされます。 |
| `itf14` | 13 桁または 14 桁の数字で、同様にチェックされます。 |
| `i25` | 1 桁から 125 桁の数字です。 |
| `datamatrix` | 最大 1,500 バイトの正方形のシンボルです。 |
| `pdf417` | 最大 900 バイトです。 |

`ean13` と `upca` は、スペースまたは `+` に続けて、2 桁または 5 桁のアドオンも受け付けます。その種類でエンコードできない値は、空のボックスを描画し、*barcode: ean13 cannot encode this value, an empty box was drawn* と警告します。未知の `kind` は描画を停止し、存在する種類を示します。

### 300 dpi のプリンター向けのサイズ設定

300 dpi では、1 ドットは 0.085 mm で、バーがきれいに印刷されるのは、数ドット分の幅がある場合だけです。`width` にはクワイエットゾーンが含まれるため、値が長いほど、同じボックスの中で各バーが細くなります。そのため、値に合わせてボックスのサイズを決めてください。最も細いバーが 0.17 mm 未満の 1D バーコードは、*Make the barcode wider.* と警告されます。

- **Code 128**：*n* 文字の値には、約 11 × *n* + 35 モジュールが必要で、これに両側のクワイエットゾーンとして 10 ずつが加わります。各モジュールは、約 2 ドット分にあたる 0.19 mm 以上にしてください。*幅* ≥ 0.19 mm × (11 × *n* + 55): `PLAID-INV-2026-000123` の 21 文字では 55 mm、40 文字では 95 mm です。
- **短いほど簡単です**：EAN-13、UPC-A、ITF-14 は短いため、38 mm から 60 mm できれいに印刷できます。ボックスをこれ以上広げられない場合は、値を短くするか、`datamatrix` を使用してください。
- **QR コード**：300 文字の値には、約 30 mm を確保してください。`quiet: true` は維持してください。Data Matrix は、クワイエットゾーンがないとスキャンできません。
- **装飾せずに印刷してください**：白地に黒、倍率は 100% にします。

## グラフ

グラフはライブラリが描画します。フォントはテンプレートのフォントで、`size`（8 pt）で表示され、どのグラフも同じデータ形式を使用します。`width` は長さまたはスペースに対する割合で、デフォルトは `100%` です。グラフが、配置されているスペースより高くなることはなく、幅が超える場合はページで切り取られ、幅を示す警告が表示されます。場所に収まらないラベルは省略記号で終わり、凡例は名前に必要な行数だけ使用し、データが空の場合は `empty-label`（*No data*）が描画されます。数値ではない値は、折れ線グラフと散布図では除外され、警告されます。値がない場合（`none`）は、警告なしで除外されます。棒グラフと円グラフでは、どちらも 0 として描画され、警告されます。

| 関数 | データ | 備考 |
|---|---|---|
| `bar-chart(categories: (), series: (), ..)` | `series` は `((name: "Sales", values: (..)), ..)` で、カテゴリごとに 1 つの値を持ちます。 | `stacked: false`、`horizontal: false`、`height: 170pt`、`colors`（テーマの色。`palette` を参照）、`value-labels: auto`、軸用の `format: fmt-compact`、値ラベル用の `label-format: fmt-compact`、`prefix: ""`、`legend: auto`、`empty-label: "No data"`。縦向きのグラフでは、`overlay: (name: "Margin", values: (..))` を指定すると、右側の第 2 軸に折れ線が追加され、その目盛りは `line-format` によってパーセントで書かれます。 |
| `line-chart(x: (), series: (), ..)` | `x` は数値または `YYYY-MM-DD` 形式のテキストで、`series` は `bar-chart` と同じです。 | `height: 170pt`、`colors`、`format`、`prefix`、`legend: auto`、`markers: auto`。 |
| `pie-chart(labels: (), values: (), ..)` | ラベルごとに 1 つの値です。 | `donut: false`、`height: 150pt`、`colors`、`format: fmt-full`。負の値は 0 として描画されます。 |
| `scatter-chart(series: (), ..)` | `series` は `((name: "A", points: ((x, y), ..)), ..)` です。 | `height: 170pt`、`colors`、`format`、`legend: auto`。 |
| `sparkline(values, ..)` | 数値の配列で、テーブルのセルやテキストの 1 行に収まるほど小さく描画されます。 | `width: 60pt`、`height: 12pt`、`color`、`dot: true`、`bars: false`。 |
| `fmt-compact(x, digits: 1)`、`fmt-full(x)` | 1 つの数値です。 | `48.2M`、`-2.5M`、`12.3K`、`1,200`、`48,200,000`。グラフが使用する書式です。`fmt-compact` は、10,000 以上で K、100 万以上で M、10 億以上で B を使い、それより小さい数はそのまま表記します。 |
| `palette` | 8 色の固定色の配列です。 | グラフの `colors` のデフォルトは、テーマのプライマリとアクセント、続いて `palette` の最後の 6 色であるため、デフォルトは[ワークスペーステーマ](/ja/reference/workflow-steps/reports/typst-templates/workspace-theme/)に従います。`sparkline` はテーマのプライマリで描画します。渡した `colors`（`sparkline` では `color`）はそのまま使用されます。`palette` または独自の配列を渡してください。 |

```typ
#bar-chart(
  categories: sales.map(r => r.quarter),
  series: ((name: "Sales", values: sales.map(r => r.amount)),),
  prefix: "$",
  height: 180pt,
)
```
