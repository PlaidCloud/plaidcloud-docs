---
title: The Report Library
description: "Referencia de la biblioteca de Typst /plaid/v1 que importan las plantillas de informe: datos y tema, formato de números y fechas, elementos de página, keep-table, qr, barcode y gráficos."
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/library-reference.md
---

Toda plantilla comienza importando la biblioteca, que PlaidCloud incluye con el generador. No se descarga, y no se puede editar ni reemplazar desde el repositorio de informes.

```typ
#import "/plaid/v1/lib.typ": *
```

Cuando un parámetro de los siguientes tiene un valor predeterminado, se muestra. Un valor de datos que una función no puede usar no hace fallar el documento: la función lo muestra tal como está, o dibuja un cuadro vacío, y el generador enumera una advertencia. Un `ec` o un `kind` desconocido detiene la generación. [Fonts, Limits and Warnings](/es/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#advertencias) enumera los mensajes.

## Datos, archivos y tema

| Nombre | Qué es |
|---|---|
| `data` | El diccionario que pasa el paso. Consulte [What a Template Receives](/es/reference/workflow-steps/reports/typst-templates/what-a-template-receives/). |
| `files` | Las rutas del repositorio de informes que el generador ha colocado hasta el momento, de modo que una plantilla puede comprobar si hay un archivo en lugar de fallar por uno que falta. |
| `theme` | El [tema del espacio de trabajo](/es/reference/workflow-steps/reports/typst-templates/workspace-theme/) sobre sus valores predeterminados. |
| `themed` | Úselo como `#show: themed`: tamaño de página, márgenes, encabezado, pie de página y fuentes del tema. |
| `img(path, missing: none, ..args)` | Un `image` que se degrada sin fallar. `path` parte de la raíz del repositorio. Cuando el archivo no está, dibuja `missing` y emite una advertencia; `none` o una ruta vacía dibuja `missing` sin advertencia. `args` se pasan a `image`. |

## Formato

Un valor que no es inequívocamente un número, o una fecha real, se muestra tal como está y la generación emite la advertencia *not a number or date, shown as given*. La aritmética es decimal, de modo que `2.675` con dos decimales es `2.68`: las mitades se redondean alejándose de cero.

| Función | Resultado |
|---|---|
| `number(x, decimals: 0, group: ",", point: ".", negative: "minus", empty: "")` | `1,234.57` para `1234.567` con `decimals: 2`. `negative: "parens"` escribe `(1,234)`. Una `x` `none` o en blanco da `empty`. Lee números y texto numérico, incluidos `1,234.50`, `(12.5)` y `1.5e3`. |
| `money(x, currency: "", decimals: 2, ..)` | `number` con una moneda: un símbolo de un carácter como `$`, `£`, `€` o `¥`, o `US$` o `R$`, va delante (`-$12.00`); un código como `EUR` va detrás, después de un espacio de no separación. Acepta los demás parámetros de `number`. |
| `percent(x, decimals: 1, ..)` | `0.256` como `25.6%`. |
| `date(x, format: "[day padding:none] [month repr:long] [year]", empty: "")` | `"2026-12-03"` como `3 December 2026`. `x` es texto `YYYY-MM-DD`, con una hora después si lo desea, y debe ser una fecha real del calendario. `format` es un [formato de fecha y hora de Typst](https://typst.app/docs/reference/foundations/datetime/). |

## Elementos de página

| Función | Resultado |
|---|---|
| `page-x-of-y(prefix: "Page ", sep: " of ")` | *Page 2 of 3*, para un pie de página. |
| `page-number()` | El número de página. |
| `three-slot(lead: none, mid: none, trail: none)` | Una fila de tres espacios para un encabezado o un pie de página: izquierdo, central y derecho, donde el izquierdo y el derecho comparten el ancho y el central ocupa lo que necesita. |

```typ
#set page(footer: three-slot(lead: [Acme Co], trail: page-x-of-y()))
```

## Tablas que se mantienen juntas

`keep-table(columns: (), header: (), rows: (), footer: (), keep: 3, ..style)` dibuja una tabla cuyas últimas `keep` filas del cuerpo y cuyas filas de `footer` nunca se separan en un salto de página, de modo que un total nunca queda solo al principio de una página. El encabezado se repite en cada página.

- `rows` es una matriz de matrices de fila. `header` y `footer` son matrices de celdas; una celda del pie puede ser `table.cell(colspan: 2, ..)`.
- `keep: 0` o `none` no mantiene nada junto. Cuando las filas que se mantienen juntas son más altas que una página menos el encabezado, fluyen a lo largo de las páginas como lo hace una tabla ordinaria.
- `style` acepta los argumentos de [`table`](https://typst.app/docs/reference/model/table/) de Typst, como `align`, `inset` y `stroke`.

```typ
#keep-table(
  columns: (1fr, auto),
  header: (strong[Item], strong[Amount]),
  rows: lines.map(l => (l.description, money(l.amount, currency: "$"))),
  footer: ([Total], [#money(total, currency: "$")]),
  align: (left, right),
)
```

## Funciones auxiliares de texto

Los modelos iniciales las usan. `break-long-words`, `break-long-word`, `ellipsized` y `key-value-grid` miden texto, así que llámelas donde Typst tenga contexto, como dentro de `layout(size => ..)`. Las demás funcionan en cualquier lugar.

| Función | Resultado |
|---|---|
| `break-long-words(s, room, look: text)` | `s` con cada palabra más ancha que `room` dividida dentro de ella, de modo que un identificador o un correo electrónico largo no pueda empujar una columna fuera de la página. `look` dibuja un fragmento como se muestra, por ejemplo `strong`. Todo lo que no es texto vuelve como contenido. |
| `break-long-word(word, room, look: text)` | Lo mismo para una sola palabra. |
| `ellipsized(s, room, look: text)` | `s` recortada a una línea de `room` con puntos suspensivos, o completa cuando cabe. |
| `sentence-case(key)` | `unit_price` como *Unit price*, para la etiqueta de una columna. |
| `table-rows(v)` | Las filas de un origen de tabla que pueden formar una fila de tabla; una matriz vacía para cualquier otra cosa. |
| `is-numeric(v)`, `formatted(v)` | Si `v` es un número; un número agrupado, sin decimales para un entero y con dos para un decimal (incluso `5.0`), y cualquier otra cosa tal como está. |
| `key-value-grid(fields, width, format: v => v)` | `fields`, una matriz de pares `(key, value)`, como una cuadrícula de etiquetas y valores en negrita a lo largo de `width`. |
| `bold(t)` | Texto en negrita. |

## Códigos QR

`qr(data, size: 20mm, ec: "M", quiet: true, fill: black)` dibuja un código QR cuadrado. `size` es todo el cuadro, con su zona de silencio de cuatro módulos cuando `quiet` está activado. `ec` es la corrección de errores, `"L"`, `"M"`, `"Q"` o `"H"`. El texto se codifica como UTF-8, y un número como sus dígitos. Un `ec` que no es uno de los cuatro detiene la generación. Un código contiene como máximo 2953 bytes en **L**, 2331 en **M**, 1663 en **Q** y 1273 en **H**; por encima de eso, o sin datos, `qr` dibuja un cuadro vacío y emite una advertencia.

## Códigos de barras

`barcode(data, kind: "code128", width: 40mm, height: 12mm, hrt: true, hrt-size: 7pt, quiet: true, fill: black)` dibuja un código de barras 1D o 2D. `width` y `height` son todo el cuadro, con la zona de silencio y el rótulo incluidos. En un tipo 1D, las barras llenan la altura del cuadro y `hrt` agrega el texto debajo en una fuente monoespaciada con `hrt-size`; un tipo 2D conserva su forma dentro del cuadro.

| `kind` | Acepta |
|---|---|
| `code128` | Hasta 101 caracteres ASCII imprimibles, o 40 bytes cuando hay otros. |
| `gs1-128` | `"(01)09501101530003(10)ABC123"`: cada identificador de aplicación entre paréntesis, con la longitud que admite. |
| `code39` | Hasta 86 de `0-9`, `A-Z`, `a-z`, espacio y `. $ / + % -`. |
| `ean13` | 12 o 13 dígitos. A 12 dígitos se les agrega el dígito de control; un decimotercer dígito incorrecto se rechaza. |
| `upca` | 11 o 12 dígitos, comprobados de la misma manera. |
| `itf14` | 13 o 14 dígitos, comprobados de la misma manera. |
| `i25` | De 1 a 125 dígitos. |
| `datamatrix` | Hasta 1500 bytes, un símbolo cuadrado. |
| `pdf417` | Hasta 900 bytes. |

`ean13` y `upca` también aceptan un espacio o `+` y después un complemento de 2 o 5 dígitos. Un valor que el tipo no puede codificar dibuja un cuadro vacío y emite la advertencia *barcode: ean13 cannot encode this value, an empty box was drawn*; un `kind` desconocido detiene la generación y nombra los tipos que existen.

### Dimensionamiento para una impresora de 300 ppp

A 300 ppp un punto mide 0,085 mm, y una barra solo se imprime con nitidez cuando tiene varios puntos de ancho. Como `width` incluye la zona de silencio, un valor más largo hace cada barra más estrecha en el mismo cuadro, así que dimensione el cuadro a partir del valor. Un código de barras 1D cuya barra más estrecha mide menos de 0,17 mm emite la advertencia *Make the barcode wider.*:

- **Code 128.** Un valor de *n* caracteres ocupa unos 11 × *n* + 35 módulos, más 10 a cada lado para la zona de silencio. Mantenga cada módulo en al menos 0,19 mm, que son unos dos puntos. *Ancho* ≥ 0,19 mm × (11 × *n* + 55): 55 mm para los 21 caracteres de `PLAID-INV-2026-000123`, y 95 mm para 40.
- **Más corto es más fácil.** EAN-13, UPC-A e ITF-14 son lo bastante cortos para imprimirse con nitidez a entre 38 y 60 mm. Cuando el cuadro no puede ser más ancho, acorte el valor o use `datamatrix`.
- **Códigos QR.** Reserve unos 30 mm para un valor de 300 caracteres. Mantenga `quiet: true`; Data Matrix no se escanea sin su zona de silencio.
- **Imprímalo sin adornos.** Negro sobre blanco, al 100 % de escala.

## Gráficos

Los gráficos los dibuja la biblioteca, con la fuente de la plantilla a `size` (8 pt) y la misma forma de datos para cada uno. `width` es una longitud o una proporción del espacio, `100%` de forma predeterminada. Un gráfico nunca es más alto que el espacio en el que está, y uno más ancho es recortado por la página, con una advertencia que indica los anchos. Una etiqueta demasiado larga para su lugar termina en puntos suspensivos, una leyenda ocupa tantas líneas como necesiten sus nombres, y los datos vacíos dibujan el `empty-label`, *No data*. Un valor que no es un número se omite en un gráfico de líneas o de dispersión, con una advertencia; un valor que falta (`none`) se omite sin ella. En un gráfico de barras o circular, ambos se dibujan como 0, con una advertencia.

| Función | Datos | Notas |
|---|---|---|
| `bar-chart(categories: (), series: (), ..)` | `series` es `((name: "Sales", values: (..)), ..)`, un valor por cada categoría. | `stacked: false`, `horizontal: false`, `height: 170pt`, `colors` (los colores del tema, consulte `palette`), `value-labels: auto`, `format: fmt-compact` para el eje, `label-format: fmt-compact` para las etiquetas de valor, `prefix: ""`, `legend: auto`, `empty-label: "No data"`. En un gráfico vertical, `overlay: (name: "Margin", values: (..))` agrega una línea en un segundo eje a la derecha, cuyas marcas `line-format` escribe como porcentajes. |
| `line-chart(x: (), series: (), ..)` | `x` son números o texto `YYYY-MM-DD`; `series` como en `bar-chart`. | `height: 170pt`, `colors`, `format`, `prefix`, `legend: auto`, `markers: auto`. |
| `pie-chart(labels: (), values: (), ..)` | Un valor por cada etiqueta. | `donut: false`, `height: 150pt`, `colors`, `format: fmt-full`. Un valor negativo se dibuja como 0. |
| `scatter-chart(series: (), ..)` | `series` es `((name: "A", points: ((x, y), ..)), ..)`. | `height: 170pt`, `colors`, `format`, `legend: auto`. |
| `sparkline(values, ..)` | Una matriz de números, lo bastante pequeña para una celda de tabla o una línea de texto. | `width: 60pt`, `height: 12pt`, `color`, `dot: true`, `bars: false`. |
| `fmt-compact(x, digits: 1)`, `fmt-full(x)` | Un número. | `48.2M`, `-2.5M`, `12.3K`, `1,200` y `48,200,000`: los formatos que usan los gráficos. `fmt-compact` escribe K a partir de 10 000, M a partir de un millón y B a partir de mil millones, y un número menor lo escribe completo. |
| `palette` | Una matriz de ocho colores fijos. | Los `colors` predeterminados de un gráfico son el color primario y el de acento del tema, seguidos de los últimos seis de `palette`, de modo que el valor predeterminado sigue el [tema del espacio de trabajo](/es/reference/workflow-steps/reports/typst-templates/workspace-theme/); `sparkline` se dibuja con el color primario del tema. Un `colors` (`color` en `sparkline`) que usted pase se usa tal cual: pase `palette` o su propia matriz. |

```typ
#bar-chart(
  categories: sales.map(r => r.quarter),
  series: ((name: "Sales", values: sales.map(r => r.amount)),),
  prefix: "$",
  height: 180pt,
)
```
