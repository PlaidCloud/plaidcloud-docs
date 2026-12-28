---
title: The Report Library
description: Reference for the /plaid/v1 Typst library that report templates import — data and theme, number and date formatting, page furniture, keep-table, qr, barcode and charts.
sidebar:
  order: 7
---

Every template starts by importing the library, which PlaidCloud ships with the renderer. It isn't fetched, and it can't be edited or replaced from the reports repository.

```typ
#import "/plaid/v1/lib.typ": *
```

Where a parameter below has a default, the default is shown. A data value a function can't use doesn't fail the document: the function shows it as given, or draws an empty box, and the renderer lists a warning. An unknown `ec` or `kind` stops the render. [Fonts, Limits and Warnings](/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#warnings) lists the messages.

## Data, Files and Theme

| Name | What it is |
|---|---|
| `data` | The dictionary the step passes in. See [What a Template Receives](/reference/workflow-steps/reports/typst-templates/what-a-template-receives/). |
| `files` | The paths in the reports repository the renderer has placed so far, so a template can test for a file instead of failing on a missing one. |
| `theme` | The [workspace theme](/reference/workflow-steps/reports/typst-templates/workspace-theme/) over its defaults. |
| `themed` | Use as `#show: themed`: page size, margins, header, footer and fonts from the theme. |
| `img(path, missing: none, ..args)` | `image` that degrades. `path` is from the root of the repository. When the file isn't there, it draws `missing` and warns; `none` or an empty path draws `missing` without a warning. `args` go to `image`. |

## Formatting

A value that isn't unambiguously a number, or a real date, is shown as given and the render warns *not a number or date, shown as given*. Arithmetic is decimal, so `2.675` to two places is `2.68`: halves round away from zero.

| Function | Result |
|---|---|
| `number(x, decimals: 0, group: ",", point: ".", negative: "minus", empty: "")` | `1,234.57` for `1234.567` with `decimals: 2`. `negative: "parens"` writes `(1,234)`. A `none` or blank `x` gives `empty`. Reads numbers and numeric text, including `1,234.50`, `(12.5)` and `1.5e3`. |
| `money(x, currency: "", decimals: 2, ..)` | `number` with a currency: a one-character symbol such as `$`, `£`, `€` or `¥`, or `US$` or `R$`, goes in front (`-$12.00`); a code such as `EUR` goes behind, after a no-break space. Takes `number`'s other parameters. |
| `percent(x, decimals: 1, ..)` | `0.256` as `25.6%`. |
| `date(x, format: "[day padding:none] [month repr:long] [year]", empty: "")` | `"2026-12-03"` as `3 December 2026`. `x` is `YYYY-MM-DD` text, with a time after it if you like, and must be a real calendar date. `format` is a [Typst datetime format](https://typst.app/docs/reference/foundations/datetime/). |

## Page Furniture

| Function | Result |
|---|---|
| `page-x-of-y(prefix: "Page ", sep: " of ")` | *Page 2 of 3*, for a footer. |
| `page-number()` | The page number. |
| `three-slot(lead: none, mid: none, trail: none)` | A row of three slots for a header or footer: left, center and right, where the left and right share the width and the center takes what it needs. |

```typ
#set page(footer: three-slot(lead: [Acme Co], trail: page-x-of-y()))
```

## Tables That Stay Together

`keep-table(columns: (), header: (), rows: (), footer: (), keep: 3, ..style)` draws a table whose last `keep` body rows and whose `footer` rows never separate across a page break, so a total never stands alone at the top of a page. The header repeats on every page.

- `rows` is an array of row arrays. `header` and `footer` are arrays of cells; a footer cell may be `table.cell(colspan: 2, ..)`.
- `keep: 0` or `none` keeps nothing together. When the kept rows are taller than a page less the header, they flow across pages as an ordinary table does.
- `style` takes the arguments of Typst's [`table`](https://typst.app/docs/reference/model/table/), such as `align`, `inset` and `stroke`.

```typ
#keep-table(
  columns: (1fr, auto),
  header: (strong[Item], strong[Amount]),
  rows: lines.map(l => (l.description, money(l.amount, currency: "$"))),
  footer: ([Total], [#money(total, currency: "$")]),
  align: (left, right),
)
```

## Text Helpers

The starters use these. `break-long-words`, `break-long-word`, `ellipsized` and `key-value-grid` measure text, so call them where Typst has context, such as inside `layout(size => ..)`. The others work anywhere.

| Function | Result |
|---|---|
| `break-long-words(s, room, look: text)` | `s` with every word wider than `room` broken inside it, so a long id or email can't push a column off the page. `look` draws a piece as it is shown, such as `strong`. Anything that isn't text comes back as content. |
| `break-long-word(word, room, look: text)` | The same for one word. |
| `ellipsized(s, room, look: text)` | `s` cut to one line of `room` with an ellipsis, or whole when it fits. |
| `sentence-case(key)` | `unit_price` as *Unit price*, for a column label. |
| `table-rows(v)` | The rows of a table source that can make a table row; an empty array for anything else. |
| `is-numeric(v)`, `formatted(v)` | Whether `v` is a number; a number grouped, with no decimals for an integer and two for a float (even `5.0`), anything else as given. |
| `key-value-grid(fields, width, format: v => v)` | `fields`, an array of `(key, value)` pairs, as a grid of labels and bold values across `width`. |
| `bold(t)` | Bold text. |

## QR Codes

`qr(data, size: 20mm, ec: "M", quiet: true, fill: black)` draws a square QR code. `size` is the whole box, with its four-module quiet zone when `quiet` is on. `ec` is the error correction, `"L"`, `"M"`, `"Q"` or `"H"`. Text is encoded as UTF-8, and a number as its digits. An `ec` that isn't one of the four stops the render. A code holds at most 2,953 bytes at **L**, 2,331 at **M**, 1,663 at **Q** and 1,273 at **H**; over that, or with no data, `qr` draws an empty box and warns.

## Barcodes

`barcode(data, kind: "code128", width: 40mm, height: 12mm, hrt: true, hrt-size: 7pt, quiet: true, fill: black)` draws a 1D or 2D barcode. `width` and `height` are the whole box, quiet zone and caption included. For a 1D kind the bars fill the box's height and `hrt` adds the text below in a monospace font at `hrt-size`; a 2D kind keeps its shape inside the box.

| `kind` | Takes |
|---|---|
| `code128` | Up to 101 printable ASCII characters, or 40 bytes when others are present. |
| `gs1-128` | `"(01)09501101530003(10)ABC123"`: each application identifier in brackets, with the length it allows. |
| `code39` | Up to 86 of `0-9`, `A-Z`, `a-z`, space and `. $ / + % -`. |
| `ean13` | 12 or 13 digits. 12 digits get their check digit; a thirteenth digit that is wrong is refused. |
| `upca` | 11 or 12 digits, checked the same way. |
| `itf14` | 13 or 14 digits, checked the same way. |
| `i25` | 1 to 125 digits. |
| `datamatrix` | Up to 1,500 bytes, a square symbol. |
| `pdf417` | Up to 900 bytes. |

`ean13` and `upca` also take a space or `+` and then a 2 or 5 digit add-on. A value the kind can't encode draws an empty box and warns *barcode: ean13 cannot encode this value, an empty box was drawn*; an unknown `kind` stops the render and names the kinds that exist.

### Sizing for a 300 DPI Printer

At 300 dpi one dot is 0.085 mm, and a bar only prints cleanly when it is several dots wide. Because `width` includes the quiet zone, a longer value makes each bar narrower in the same box, so size the box from the value. A 1D barcode whose narrowest bar is under 0.17 mm warns *Make the barcode wider.*:

- **Code 128.** A value of *n* characters takes about 11 × *n* + 35 modules, plus 10 on each side for the quiet zone. Keep each module at least 0.19 mm, which is about two dots. *Width* ≥ 0.19 mm × (11 × *n* + 55): 55 mm for the 21 characters of `PLAID-INV-2026-000123`, and 95 mm for 40.
- **Shorter is easier.** EAN-13, UPC-A and ITF-14 are short enough to print cleanly at 38 to 60 mm. When the box can't be wider, shorten the value or use `datamatrix`.
- **QR codes.** Allow about 30 mm for a 300-character value. Keep `quiet: true`; Data Matrix doesn't scan without its quiet zone.
- **Print it plain.** Black on white, at 100% scale.

## Charts

The charts are drawn by the library, in the template's font at `size` (8 pt) and the same data shape for each. `width` is a length or a share of the space, `100%` by default. A chart is never taller than the space it is in, and one wider than it is cut off by the page, with a warning that gives the widths. A label too long for its place ends in an ellipsis, a legend takes as many lines as its names need, and empty data draws the `empty-label`, *No data*. A value that isn't a number is left out of a line or scatter chart, with a warning; a missing value (`none`) is left out without one. In a bar or pie chart either is drawn as 0, with a warning.

| Function | Data | Notes |
|---|---|---|
| `bar-chart(categories: (), series: (), ..)` | `series` is `((name: "Sales", values: (..)), ..)`, one value for each category. | `stacked: false`, `horizontal: false`, `height: 170pt`, `colors` (the theme's colors, see `palette`), `value-labels: auto`, `format: fmt-compact` for the axis, `label-format: fmt-compact` for the value labels, `prefix: ""`, `legend: auto`, `empty-label: "No data"`. In a vertical chart, `overlay: (name: "Margin", values: (..))` adds a line on a second axis at the right, whose ticks `line-format` writes as percents. |
| `line-chart(x: (), series: (), ..)` | `x` is numbers or `YYYY-MM-DD` text; `series` as for `bar-chart`. | `height: 170pt`, `colors`, `format`, `prefix`, `legend: auto`, `markers: auto`. |
| `pie-chart(labels: (), values: (), ..)` | One value for each label. | `donut: false`, `height: 150pt`, `colors`, `format: fmt-full`. A negative value is drawn as 0. |
| `scatter-chart(series: (), ..)` | `series` is `((name: "A", points: ((x, y), ..)), ..)`. | `height: 170pt`, `colors`, `format`, `legend: auto`. |
| `sparkline(values, ..)` | An array of numbers, small enough for a table cell or a line of text. | `width: 60pt`, `height: 12pt`, `color`, `dot: true`, `bars: false`. |
| `fmt-compact(x, digits: 1)`, `fmt-full(x)` | One number. | `48.2M`, `-2.5M`, `12.3K`, `1,200` and `48,200,000`: the formats the charts use. `fmt-compact` writes K from 10,000, M from a million and B from a billion, and a smaller number in full. |
| `palette` | An array of eight fixed colors. | A chart's default `colors` are the theme's primary and accent, then the last six of `palette`, so the default follows the [workspace theme](/reference/workflow-steps/reports/typst-templates/workspace-theme/); `sparkline` draws in the theme's primary. A `colors` (`color` for `sparkline`) you pass is used as given: pass `palette`, or your own array. |

```typ
#bar-chart(
  categories: sales.map(r => r.quarter),
  series: ((name: "Sales", values: sales.map(r => r.amount)),),
  prefix: "$",
  height: 180pt,
)
```
