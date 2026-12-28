---
title: The Report Library
description: 보고서 템플릿이 가져오는 /plaid/v1 Typst 라이브러리의 레퍼런스입니다. 데이터와 테마, 숫자 및 날짜 서식, 페이지 구성 요소, keep-table, qr, barcode, 차트를 다룹니다.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/library-reference.md
---

모든 템플릿은 PlaidCloud가 렌더러와 함께 제공하는 라이브러리를 가져오는 것으로 시작합니다. 라이브러리는 따로 가져오지 않으며, 보고서 저장소에서 편집하거나 교체할 수 없습니다.

```typ
#import "/plaid/v1/lib.typ": *
```

아래에서 매개변수에 기본값이 있으면 그 기본값을 표시했습니다. 함수가 사용할 수 없는 데이터 값 때문에 문서가 실패하는 일은 없습니다. 함수는 그 값을 입력된 그대로 표시하거나 빈 상자를 그리고, 렌더러는 경고를 나열합니다. 알 수 없는 `ec` 또는 `kind`는 렌더링을 중단합니다. 메시지는 [Fonts, Limits and Warnings](/ko/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#경고)에 나열되어 있습니다.

## 데이터, 파일, 테마

| 이름 | 설명 |
|---|---|
| `data` | 단계가 전달하는 딕셔너리입니다. [What a Template Receives](/ko/reference/workflow-steps/reports/typst-templates/what-a-template-receives/)를 참고하십시오. |
| `files` | 렌더러가 지금까지 배치한 보고서 저장소의 경로입니다. 템플릿은 없는 파일 때문에 실패하는 대신 파일이 있는지 확인할 수 있습니다. |
| `theme` | 기본값 위에 적용된 [워크스페이스 테마](/ko/reference/workflow-steps/reports/typst-templates/workspace-theme/)입니다. |
| `themed` | `#show: themed`로 사용합니다. 테마의 페이지 크기, 여백, 머리글, 바닥글, 글꼴을 적용합니다. |
| `img(path, missing: none, ..args)` | 문제가 있어도 문서가 깨지지 않는 `image`입니다. `path`는 저장소의 루트를 기준으로 합니다. 파일이 없으면 `missing`을 그리고 경고하며, `none`이거나 빈 경로이면 경고 없이 `missing`을 그립니다. `args`는 `image`에 전달됩니다. |

## 서식 지정

명확하게 숫자이거나 실제 날짜가 아닌 값은 입력된 그대로 표시되며 렌더링은 *not a number or date, shown as given*이라고 경고합니다. 계산은 십진수로 이루어지므로 `2.675`를 소수 둘째 자리까지 나타내면 `2.68`입니다. 절반은 0에서 먼 쪽으로 반올림됩니다.

| 함수 | 결과 |
|---|---|
| `number(x, decimals: 0, group: ",", point: ".", negative: "minus", empty: "")` | `decimals: 2`로 `1234.567`은 `1,234.57`입니다. `negative: "parens"`는 `(1,234)`로 씁니다. `none`이거나 빈 `x`는 `empty`가 됩니다. `1,234.50`, `(12.5)`, `1.5e3`을 포함한 숫자와 숫자 텍스트를 읽습니다. |
| `money(x, currency: "", decimals: 2, ..)` | 통화가 있는 `number`입니다. `$`, `£`, `€`, `¥`처럼 한 글자인 기호나 `US$`, `R$`는 앞에 붙고(`-$12.00`), `EUR` 같은 코드는 줄바꿈 없는 공백 뒤에 붙습니다. `number`의 다른 매개변수도 받습니다. |
| `percent(x, decimals: 1, ..)` | `0.256`은 `25.6%`입니다. |
| `date(x, format: "[day padding:none] [month repr:long] [year]", empty: "")` | `"2026-12-03"`은 `3 December 2026`입니다. `x`는 `YYYY-MM-DD` 텍스트이며 원하면 뒤에 시간이 올 수 있고, 실제 달력 날짜여야 합니다. `format`은 [Typst 날짜 및 시간 형식](https://typst.app/docs/reference/foundations/datetime/)입니다. |

## 페이지 구성 요소

| 함수 | 결과 |
|---|---|
| `page-x-of-y(prefix: "Page ", sep: " of ")` | 바닥글용 *Page 2 of 3*입니다. |
| `page-number()` | 페이지 번호입니다. |
| `three-slot(lead: none, mid: none, trail: none)` | 머리글이나 바닥글을 위한 세 칸짜리 행입니다. 왼쪽, 가운데, 오른쪽이며, 왼쪽과 오른쪽이 너비를 나누어 갖고 가운데는 필요한 만큼 차지합니다. |

```typ
#set page(footer: three-slot(lead: [Acme Co], trail: page-x-of-y()))
```

## 함께 유지되는 테이블

`keep-table(columns: (), header: (), rows: (), footer: (), keep: 3, ..style)`는 본문의 마지막 `keep`개 행과 `footer` 행이 페이지 나눔에서 분리되지 않는 테이블을 그리므로, 합계가 페이지 맨 위에 혼자 놓이는 일이 없습니다. 헤더는 모든 페이지에서 반복됩니다.

- `rows`는 행 배열의 배열입니다. `header`와 `footer`는 셀의 배열이며, 바닥글 셀은 `table.cell(colspan: 2, ..)`일 수 있습니다.
- `keep: 0` 또는 `none`은 아무것도 함께 유지하지 않습니다. 유지할 행이 헤더를 뺀 페이지보다 크면 일반 테이블처럼 여러 페이지에 걸쳐 이어집니다.
- `style`은 `align`, `inset`, `stroke`처럼 Typst의 [`table`](https://typst.app/docs/reference/model/table/) 인수를 받습니다.

```typ
#keep-table(
  columns: (1fr, auto),
  header: (strong[Item], strong[Amount]),
  rows: lines.map(l => (l.description, money(l.amount, currency: "$"))),
  footer: ([Total], [#money(total, currency: "$")]),
  align: (left, right),
)
```

## 텍스트 도우미

스타터가 이 함수들을 사용합니다. `break-long-words`, `break-long-word`, `ellipsized`, `key-value-grid`는 텍스트의 크기를 측정하므로 `layout(size => ..)` 안처럼 Typst의 컨텍스트가 있는 곳에서 호출하십시오. 나머지는 어디서든 동작합니다.

| 함수 | 결과 |
|---|---|
| `break-long-words(s, room, look: text)` | `room`보다 넓은 모든 단어를 그 안에서 줄바꿈한 `s`이므로, 긴 ID나 이메일이 열을 페이지 밖으로 밀어내지 못합니다. `look`은 `strong`처럼 조각을 표시되는 대로 그립니다. 텍스트가 아닌 것은 콘텐츠로 반환됩니다. |
| `break-long-word(word, room, look: text)` | 단어 하나에 대해 같은 일을 합니다. |
| `ellipsized(s, room, look: text)` | `room` 너비의 한 줄로 말줄임표와 함께 잘린 `s`이며, 들어가면 그대로입니다. |
| `sentence-case(key)` | 열 레이블용으로 `unit_price`를 *Unit price*로 만듭니다. |
| `table-rows(v)` | 테이블 행을 만들 수 있는 테이블 소스의 행이며, 그 밖의 것에는 빈 배열입니다. |
| `is-numeric(v)`, `formatted(v)` | `v`가 숫자인지 여부, 그리고 숫자를 자리 구분하여 정수는 소수 없이 실수는(`5.0`도) 소수 둘째 자리로 나타낸 값이며, 그 밖의 것은 입력된 그대로입니다. |
| `key-value-grid(fields, width, format: v => v)` | `(key, value)` 쌍의 배열인 `fields`를 `width`에 걸쳐 레이블과 굵은 값의 그리드로 나타냅니다. |
| `bold(t)` | 굵은 텍스트입니다. |

## QR 코드

`qr(data, size: 20mm, ec: "M", quiet: true, fill: black)`는 정사각형 QR 코드를 그립니다. `size`는 `quiet`가 켜져 있을 때 4모듈의 여백 영역을 포함한 상자 전체의 크기입니다. `ec`는 오류 정정 수준이며 `"L"`, `"M"`, `"Q"`, `"H"` 중 하나입니다. 텍스트는 UTF-8로, 숫자는 자릿수대로 인코딩됩니다. 네 가지가 아닌 `ec`는 렌더링을 중단합니다. 코드는 **L**에서 최대 2,953바이트, **M**에서 2,331바이트, **Q**에서 1,663바이트, **H**에서 1,273바이트를 담을 수 있으며, 이를 넘거나 데이터가 없으면 `qr`은 빈 상자를 그리고 경고합니다.

## 바코드

`barcode(data, kind: "code128", width: 40mm, height: 12mm, hrt: true, hrt-size: 7pt, quiet: true, fill: black)`는 1D 또는 2D 바코드를 그립니다. `width`와 `height`는 여백 영역과 캡션을 포함한 상자 전체입니다. 1D 종류는 막대가 상자의 높이를 채우고 `hrt`가 `hrt-size`의 고정폭 글꼴로 아래에 텍스트를 추가하며, 2D 종류는 상자 안에서 자신의 형태를 유지합니다.

| `kind` | 받는 값 |
|---|---|
| `code128` | 인쇄 가능한 ASCII 문자 최대 101개이며, 다른 문자가 있으면 40바이트입니다. |
| `gs1-128` | `"(01)09501101530003(10)ABC123"`: 각 애플리케이션 식별자를 괄호로 묶고, 허용되는 길이로 입력합니다. |
| `code39` | `0-9`, `A-Z`, `a-z`, 공백, `. $ / + % -` 중 최대 86개입니다. |
| `ean13` | 숫자 12개 또는 13개입니다. 12개이면 체크 디지트가 붙으며, 13번째 자리가 틀리면 거부됩니다. |
| `upca` | 숫자 11개 또는 12개이며, 같은 방식으로 검사합니다. |
| `itf14` | 숫자 13개 또는 14개이며, 같은 방식으로 검사합니다. |
| `i25` | 숫자 1개에서 125개입니다. |
| `datamatrix` | 최대 1,500바이트이며 정사각형 심볼입니다. |
| `pdf417` | 최대 900바이트입니다. |

`ean13`과 `upca`는 공백이나 `+` 뒤에 2자리 또는 5자리 애드온도 받습니다. 해당 종류가 인코딩할 수 없는 값은 빈 상자를 그리고 *barcode: ean13 cannot encode this value, an empty box was drawn*이라고 경고하며, 알 수 없는 `kind`는 렌더링을 중단하고 존재하는 종류의 이름을 알려 줍니다.

### 300 dpi 프린터용 크기 조정

300 dpi에서 점 하나는 0.085 mm이며, 막대는 점 몇 개의 너비일 때만 깔끔하게 인쇄됩니다. `width`에는 여백 영역이 포함되므로 값이 길수록 같은 상자 안에서 각 막대가 좁아집니다. 따라서 값에 맞춰 상자의 크기를 정하십시오. 가장 좁은 막대가 0.17 mm 미만인 1D 바코드는 다음과 같이 경고합니다. *Make the barcode wider.*

- **Code 128.** *n*자로 된 값은 약 11 × *n* + 35개 모듈이 필요하며, 여백 영역으로 양쪽에 10개씩 더해집니다. 각 모듈은 점 두 개 정도인 0.19 mm 이상으로 유지하십시오. *너비* ≥ 0.19 mm × (11 × *n* + 55): `PLAID-INV-2026-000123`의 21자는 55 mm, 40자는 95 mm입니다.
- **짧을수록 쉽습니다.** EAN-13, UPC-A, ITF-14는 짧아서 38 mm에서 60 mm에서도 깔끔하게 인쇄됩니다. 상자를 더 넓힐 수 없으면 값을 줄이거나 `datamatrix`를 사용하십시오.
- **QR 코드.** 300자 값에는 약 30 mm가 필요합니다. `quiet: true`를 유지하십시오. Data Matrix는 여백 영역이 없으면 스캔되지 않습니다.
- **그대로 인쇄하십시오.** 흰색 바탕에 검은색, 배율 100%입니다.

## 차트

차트는 라이브러리가 템플릿의 글꼴로 `size`(8 pt)에 맞춰 그리며, 모든 차트의 데이터 형태가 같습니다. `width`는 길이 또는 공간에 대한 비율이며 기본값은 `100%`입니다. 차트는 자신이 들어간 공간보다 높아지지 않으며, 공간보다 넓은 차트는 페이지에서 잘리고 너비를 알려 주는 경고가 표시됩니다. 자리에 비해 너무 긴 레이블은 말줄임표로 끝나고, 범례는 이름에 필요한 만큼의 줄을 차지하며, 데이터가 비어 있으면 `empty-label`인 *No data*를 그립니다. 숫자가 아닌 값은 선 차트나 산점도에서 경고와 함께 제외되고, 없는 값(`none`)은 경고 없이 제외됩니다. 막대 차트나 원형 차트에서는 어느 쪽이든 경고와 함께 0으로 그려집니다.

| 함수 | 데이터 | 참고 |
|---|---|---|
| `bar-chart(categories: (), series: (), ..)` | `series`는 `((name: "Sales", values: (..)), ..)`이며 범주마다 값 하나입니다. | `stacked: false`, `horizontal: false`, `height: 170pt`, `colors`(테마의 색상, `palette` 참조), `value-labels: auto`, 축에는 `format: fmt-compact`, 값 레이블에는 `label-format: fmt-compact`, `prefix: ""`, `legend: auto`, `empty-label: "No data"`. 세로 차트에서 `overlay: (name: "Margin", values: (..))`는 오른쪽의 두 번째 축에 선을 추가하며, 그 눈금은 `line-format`이 백분율로 씁니다. |
| `line-chart(x: (), series: (), ..)` | `x`는 숫자 또는 `YYYY-MM-DD` 텍스트이며, `series`는 `bar-chart`와 같습니다. | `height: 170pt`, `colors`, `format`, `prefix`, `legend: auto`, `markers: auto`. |
| `pie-chart(labels: (), values: (), ..)` | 레이블마다 값 하나입니다. | `donut: false`, `height: 150pt`, `colors`, `format: fmt-full`. 음수 값은 0으로 그려집니다. |
| `scatter-chart(series: (), ..)` | `series`는 `((name: "A", points: ((x, y), ..)), ..)`입니다. | `height: 170pt`, `colors`, `format`, `legend: auto`. |
| `sparkline(values, ..)` | 테이블 셀이나 텍스트 한 줄에 들어갈 만큼 작은 숫자 배열입니다. | `width: 60pt`, `height: 12pt`, `color`, `dot: true`, `bars: false`. |
| `fmt-compact(x, digits: 1)`, `fmt-full(x)` | 숫자 하나입니다. | `48.2M`, `-2.5M`, `12.3K`, `1,200`, `48,200,000`: 차트가 사용하는 형식입니다. `fmt-compact`는 10,000부터 K, 100만부터 M, 10억부터 B를 쓰며, 그보다 작은 숫자는 전체를 씁니다. |
| `palette` | 고정된 색상 여덟 개의 배열입니다. | 차트의 기본 `colors`는 테마의 기본 색상과 강조색에 이어 `palette`의 마지막 여섯 개이므로 기본값은 [워크스페이스 테마](/ko/reference/workflow-steps/reports/typst-templates/workspace-theme/)를 따르며, `sparkline`은 테마의 기본 색상으로 그립니다. 사용자가 전달하는 `colors`(`sparkline`은 `color`)는 지정한 그대로 사용됩니다. `palette`를 전달하거나 직접 만든 배열을 전달하십시오. |

```typ
#bar-chart(
  categories: sales.map(r => r.quarter),
  series: ((name: "Sales", values: sales.map(r => r.amount)),),
  prefix: "$",
  height: 180pt,
)
```
