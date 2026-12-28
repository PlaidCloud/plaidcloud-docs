---
title: The Report Library
description: 报表模板所导入的 /plaid/v1 Typst 库的参考：数据和主题、数字和日期格式化、页面装饰、keep-table、qr、barcode 和图表。
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/library-reference.md
---

每个模板都从导入报表库开始，报表库由 PlaidCloud 随渲染器一起提供。它不是从外部获取的，也无法在报表仓库中编辑或替换。

```typ
#import "/plaid/v1/lib.typ": *
```

下文中的参数有默认值时会列出默认值。函数无法使用的数据值不会使文档失败：函数会按原样显示它，或绘制一个空框，渲染器会列出一条警告。未知的 `ec` 或 `kind` 会中止渲染。消息列在 [Fonts, Limits and Warnings](/zh-cn/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#警告) 中。

## 数据、文件和主题

| 名称 | 说明 |
|---|---|
| `data` | 步骤传入的字典。请参阅 [What a Template Receives](/zh-cn/reference/workflow-steps/reports/typst-templates/what-a-template-receives/)。 |
| `files` | 渲染器到目前为止已放置的报表仓库中的路径，因此模板可以测试某个文件是否存在，而不是在文件缺失时失败。 |
| `theme` | 叠加在默认值之上的[工作区主题](/zh-cn/reference/workflow-steps/reports/typst-templates/workspace-theme/)。 |
| `themed` | 用作 `#show: themed`：页面大小、页边距、页眉、页脚和字体都取自主题。 |
| `img(path, missing: none, ..args)` | 可降级的 `image`。`path` 从仓库根目录算起。文件不存在时，它会绘制 `missing` 并发出警告；`none` 或空路径会绘制 `missing` 且不发出警告。`args` 会传给 `image`。 |

## 格式化

不能明确判断为数字或真实日期的值会按原样显示，渲染会发出警告 *not a number or date, shown as given*。运算采用十进制，因此 `2.675` 保留两位小数是 `2.68`：一半向远离零的方向舍入。

| 函数 | 结果 |
|---|---|
| `number(x, decimals: 0, group: ",", point: ".", negative: "minus", empty: "")` | 当 `decimals: 2` 时，`1234.567` 得到 `1,234.57`。`negative: "parens"` 写作 `(1,234)`。`x` 为 `none` 或空白时得到 `empty`。可读取数字和数值文本，包括 `1,234.50`、`(12.5)` 和 `1.5e3`。 |
| `money(x, currency: "", decimals: 2, ..)` | 带货币的 `number`：单字符符号（如 `$`、`£`、`€` 或 `¥`），或 `US$` 或 `R$`，放在前面（`-$12.00`）；`EUR` 这类代码放在后面，中间隔一个不换行空格。接受 `number` 的其他参数。 |
| `percent(x, decimals: 1, ..)` | `0.256` 显示为 `25.6%`。 |
| `date(x, format: "[day padding:none] [month repr:long] [year]", empty: "")` | `"2026-12-03"` 显示为 `3 December 2026`。`x` 是 `YYYY-MM-DD` 文本，后面可以带时间，并且必须是真实的日历日期。`format` 是 [Typst 日期时间格式](https://typst.app/docs/reference/foundations/datetime/)。 |

## 页面装饰

| 函数 | 结果 |
|---|---|
| `page-x-of-y(prefix: "Page ", sep: " of ")` | *Page 2 of 3*，用于页脚。 |
| `page-number()` | 页码。 |
| `three-slot(lead: none, mid: none, trail: none)` | 用于页眉或页脚的三栏一行：左、中、右，其中左右两栏共享宽度，中间一栏按需占用。 |

```typ
#set page(footer: three-slot(lead: [Acme Co], trail: page-x-of-y()))
```

## 保持在一起的表

`keep-table(columns: (), header: (), rows: (), footer: (), keep: 3, ..style)` 绘制的表，其最后 `keep` 个正文行和 `footer` 行绝不会在分页处分开，因此合计不会单独出现在页面顶部。标题行会在每一页重复。

- `rows` 是行数组的数组。`header` 和 `footer` 是单元格数组；页脚单元格可以是 `table.cell(colspan: 2, ..)`。
- `keep: 0` 或 `none` 表示不把任何行保持在一起。当保持在一起的行高于一页减去标题行时，它们会像普通表一样跨页延续。
- `style` 接受 Typst [`table`](https://typst.app/docs/reference/model/table/) 的参数，例如 `align`、`inset` 和 `stroke`。

```typ
#keep-table(
  columns: (1fr, auto),
  header: (strong[Item], strong[Amount]),
  rows: lines.map(l => (l.description, money(l.amount, currency: "$"))),
  footer: ([Total], [#money(total, currency: "$")]),
  align: (left, right),
)
```

## 文本辅助函数

起始模板会用到这些函数。`break-long-words`、`break-long-word`、`ellipsized` 和 `key-value-grid` 会测量文本，因此要在 Typst 有上下文的地方调用，例如 `layout(size => ..)` 内。其他函数可在任何地方使用。

| 函数 | 结果 |
|---|---|
| `break-long-words(s, room, look: text)` | 将 `s` 中每个比 `room` 更宽的单词在其内部断开，使很长的 ID 或电子邮件地址不会把某一列推出页面。`look` 按显示方式绘制每一段，例如 `strong`。非文本的内容会作为内容返回。 |
| `break-long-word(word, room, look: text)` | 对单个单词做同样处理。 |
| `ellipsized(s, room, look: text)` | 将 `s` 截为宽度 `room` 的一行并加省略号，能放下时则保持完整。 |
| `sentence-case(key)` | `unit_price` 显示为 *Unit price*，用于列标签。 |
| `table-rows(v)` | 表源中可构成表行的行；其他情况返回空数组。 |
| `is-numeric(v)`, `formatted(v)` | `v` 是否为数字；数字会按分组显示，整数没有小数、浮点数保留两位小数（`5.0` 也是如此），其他值按原样显示。 |
| `key-value-grid(fields, width, format: v => v)` | 将 `fields`（`(key, value)` 对的数组）按 `width` 排成标签和粗体值的网格。 |
| `bold(t)` | 粗体文本。 |

## 二维码

`qr(data, size: 20mm, ec: "M", quiet: true, fill: black)` 绘制方形二维码。`size` 是整个框，当 `quiet` 开启时包含四个模块的静区。`ec` 是纠错级别，`"L"`、`"M"`、`"Q"` 或 `"H"`。文本以 UTF-8 编码，数字按其数位编码。不属于这四个值的 `ec` 会中止渲染。一个码最多容纳 **L** 级 2,953 字节、**M** 级 2,331 字节、**Q** 级 1,663 字节、**H** 级 1,273 字节；超过此值或没有数据时，`qr` 会绘制空框并发出警告。

## 条形码

`barcode(data, kind: "code128", width: 40mm, height: 12mm, hrt: true, hrt-size: 7pt, quiet: true, fill: black)` 绘制一维或二维条形码。`width` 和 `height` 是整个框，包括静区和说明文字。一维类型的条会填满框的高度，`hrt` 会在下方以等宽字体按 `hrt-size` 添加文字；二维类型在框内保持其形状。

| `kind` | 接受 |
|---|---|
| `code128` | 最多 101 个可打印 ASCII 字符，存在其他字符时最多 40 字节。 |
| `gs1-128` | `"(01)09501101530003(10)ABC123"`：每个应用标识符放在括号中，并带其允许的长度。 |
| `code39` | 最多 86 个来自 `0-9`、`A-Z`、`a-z`、空格以及 `. $ / + % -` 的字符。 |
| `ean13` | 12 或 13 位数字。12 位会补上校验位；错误的第 13 位会被拒绝。 |
| `upca` | 11 或 12 位数字，校验方式相同。 |
| `itf14` | 13 或 14 位数字，校验方式相同。 |
| `i25` | 1 至 125 位数字。 |
| `datamatrix` | 最多 1,500 字节，方形符号。 |
| `pdf417` | 最多 900 字节。 |

`ean13` 和 `upca` 还接受一个空格或 `+`，其后是 2 位或 5 位的附加码。该类型无法编码的值会绘制空框并发出警告 *barcode: ean13 cannot encode this value, an empty box was drawn*；未知的 `kind` 会使渲染停止，并列出存在的类型。

### 为 300 dpi 打印机确定尺寸

在 300 dpi 下，一个点是 0.085 mm，条必须有几个点宽才能清晰打印。由于 `width` 包含静区，值越长，同一个框中每个条就越窄，因此请根据值来确定框的尺寸。最窄的条小于 0.17 mm 的一维条形码会发出警告 *Make the barcode wider.*：

- **Code 128。** 长度为 *n* 个字符的值约占 11 × *n* + 35 个模块，静区每侧另加 10 个。每个模块至少保持 0.19 mm，约为两个点。*宽度* ≥ 0.19 mm × (11 × *n* + 55)：`PLAID-INV-2026-000123` 的 21 个字符需要 55 mm，40 个字符需要 95 mm。
- **越短越容易。** EAN-13、UPC-A 和 ITF-14 足够短，可在 38 至 60 mm 下清晰打印。框无法再加宽时，请缩短值或使用 `datamatrix`。
- **二维码。** 300 个字符的值约需 30 mm。请保持 `quiet: true`；Data Matrix 没有静区就无法扫描。
- **原样打印。** 白底黑字，100% 比例。

## 图表

图表由报表库绘制，使用模板的字体，字号为 `size`（8 pt），各图表的数据形状相同。`width` 是长度或空间占比，默认 `100%`。图表的高度绝不会超过其所在空间，比所在空间更宽的图表会被页面截断，并发出给出宽度的警告。过长而放不下的标签以省略号结尾，图例按名称所需占用多行，空数据会绘制 `empty-label`，即 *No data*。不是数字的值在折线图或散点图中会被省略，并发出警告；缺失的值（`none`）会被省略，不发出警告。在条形图或饼图中，二者都按 0 绘制，并发出警告。

| 函数 | 数据 | 备注 |
|---|---|---|
| `bar-chart(categories: (), series: (), ..)` | `series` 是 `((name: "Sales", values: (..)), ..)`，每个类别一个值。 | `stacked: false`、`horizontal: false`、`height: 170pt`、`colors`（主题的颜色，请参阅 `palette`）、`value-labels: auto`、用于坐标轴的 `format: fmt-compact`、用于值标签的 `label-format: fmt-compact`、`prefix: ""`、`legend: auto`、`empty-label: "No data"`。在纵向图表中，`overlay: (name: "Margin", values: (..))` 会在右侧的第二个坐标轴上添加一条线，其刻度由 `line-format` 写为百分比。 |
| `line-chart(x: (), series: (), ..)` | `x` 是数字或 `YYYY-MM-DD` 文本；`series` 与 `bar-chart` 相同。 | `height: 170pt`、`colors`、`format`、`prefix`、`legend: auto`、`markers: auto`。 |
| `pie-chart(labels: (), values: (), ..)` | 每个标签一个值。 | `donut: false`、`height: 150pt`、`colors`、`format: fmt-full`。负值按 0 绘制。 |
| `scatter-chart(series: (), ..)` | `series` 是 `((name: "A", points: ((x, y), ..)), ..)`。 | `height: 170pt`、`colors`、`format`、`legend: auto`。 |
| `sparkline(values, ..)` | 一个数字数组，小到可放入表格单元格或一行文本。 | `width: 60pt`、`height: 12pt`、`color`、`dot: true`、`bars: false`。 |
| `fmt-compact(x, digits: 1)`, `fmt-full(x)` | 一个数字。 | `48.2M`、`-2.5M`、`12.3K`、`1,200` 和 `48,200,000`：图表使用的格式。`fmt-compact` 从 10,000 起写 K，从一百万起写 M，从十亿起写 B，更小的数字按完整形式写出。 |
| `palette` | 由八种固定颜色组成的数组。 | 图表默认的 `colors` 是主题的主色和强调色，再加上 `palette` 的最后六种，因此默认值会跟随[工作区主题](/zh-cn/reference/workflow-steps/reports/typst-templates/workspace-theme/)；`sparkline` 使用主题的主色绘制。您传入的 `colors`（`sparkline` 为 `color`）会按原样使用：可传入 `palette`，或您自己的数组。 |

```typ
#bar-chart(
  categories: sales.map(r => r.quarter),
  series: ((name: "Sales", values: sales.map(r => r.amount)),),
  prefix: "$",
  height: 180pt,
)
```
