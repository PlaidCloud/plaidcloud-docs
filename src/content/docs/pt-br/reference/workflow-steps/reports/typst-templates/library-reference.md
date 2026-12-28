---
title: The Report Library
description: Referência da biblioteca Typst /plaid/v1 que os modelos de relatório importam — dados e tema, formatação de números e datas, elementos de página, keep-table, qr, barcode e gráficos.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/library-reference.md
---

Todo modelo começa importando a biblioteca, que o PlaidCloud fornece junto com o renderizador. Ela não é buscada e não pode ser editada nem substituída a partir do repositório de relatórios.

```typ
#import "/plaid/v1/lib.typ": *
```

Quando um parâmetro abaixo tem um valor padrão, o padrão é mostrado. Um valor de dados que uma função não consegue usar não faz o documento falhar: a função o mostra como foi dado, ou desenha uma caixa vazia, e o renderizador lista um aviso. Um `ec` ou `kind` desconhecido interrompe a renderização. [Fonts, Limits and Warnings](/pt-br/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#avisos) lista as mensagens.

## Dados, arquivos e tema

| Nome | O que é |
|---|---|
| `data` | O dicionário que a etapa repassa. Consulte [What a Template Receives](/pt-br/reference/workflow-steps/reports/typst-templates/what-a-template-receives/). |
| `files` | Os caminhos no repositório de relatórios que o renderizador já colocou, de modo que um modelo pode testar a existência de um arquivo em vez de falhar por um ausente. |
| `theme` | O [tema do espaço de trabalho](/pt-br/reference/workflow-steps/reports/typst-templates/workspace-theme/) sobre os seus padrões. |
| `themed` | Use como `#show: themed`: tamanho da página, margens, cabeçalho, rodapé e fontes do tema. |
| `img(path, missing: none, ..args)` | `image` que degrada de forma graciosa. `path` parte da raiz do repositório. Quando o arquivo não está lá, desenha `missing` e emite um aviso; `none` ou um caminho vazio desenha `missing` sem aviso. `args` vão para `image`. |

## Formatação

Um valor que não é, sem ambiguidade, um número ou uma data real é mostrado como foi dado, e a renderização emite o aviso *not a number or date, shown as given*. A aritmética é decimal, de modo que `2.675` com duas casas é `2.68`: as metades arredondam para longe do zero.

| Função | Resultado |
|---|---|
| `number(x, decimals: 0, group: ",", point: ".", negative: "minus", empty: "")` | `1,234.57` para `1234.567` com `decimals: 2`. `negative: "parens"` escreve `(1,234)`. Um `x` `none` ou em branco resulta em `empty`. Lê números e texto numérico, incluindo `1,234.50`, `(12.5)` e `1.5e3`. |
| `money(x, currency: "", decimals: 2, ..)` | `number` com uma moeda: um símbolo de um caractere como `$`, `£`, `€` ou `¥`, ou `US$` ou `R$`, vai na frente (`-$12.00`); um código como `EUR` vai atrás, depois de um espaço não separável. Aceita os outros parâmetros de `number`. |
| `percent(x, decimals: 1, ..)` | `0.256` como `25.6%`. |
| `date(x, format: "[day padding:none] [month repr:long] [year]", empty: "")` | `"2026-12-03"` como `3 December 2026`. `x` é um texto `YYYY-MM-DD`, com um horário depois dele se você quiser, e deve ser uma data real do calendário. `format` é um [formato de datetime do Typst](https://typst.app/docs/reference/foundations/datetime/). |

## Elementos de página

| Função | Resultado |
|---|---|
| `page-x-of-y(prefix: "Page ", sep: " of ")` | *Page 2 of 3*, para um rodapé. |
| `page-number()` | O número da página. |
| `three-slot(lead: none, mid: none, trail: none)` | Uma linha de três espaços para um cabeçalho ou rodapé: esquerdo, central e direito, em que o esquerdo e o direito dividem a largura e o central ocupa o que precisa. |

```typ
#set page(footer: three-slot(lead: [Acme Co], trail: page-x-of-y()))
```

## Tabelas que permanecem juntas

`keep-table(columns: (), header: (), rows: (), footer: (), keep: 3, ..style)` desenha uma tabela cujas últimas `keep` linhas de corpo e cujas linhas de `footer` nunca se separam em uma quebra de página, de modo que um total nunca fica sozinho no alto de uma página. O cabeçalho se repete em todas as páginas.

- `rows` é uma matriz de matrizes de linha. `header` e `footer` são matrizes de células; uma célula de rodapé pode ser `table.cell(colspan: 2, ..)`.
- `keep: 0` ou `none` não mantém nada junto. Quando as linhas mantidas são mais altas que uma página menos o cabeçalho, elas fluem pelas páginas como uma tabela comum.
- `style` aceita os argumentos de [`table`](https://typst.app/docs/reference/model/table/) do Typst, como `align`, `inset` e `stroke`.

```typ
#keep-table(
  columns: (1fr, auto),
  header: (strong[Item], strong[Amount]),
  rows: lines.map(l => (l.description, money(l.amount, currency: "$"))),
  footer: ([Total], [#money(total, currency: "$")]),
  align: (left, right),
)
```

## Auxiliares de texto

Os modelos iniciais usam estes. `break-long-words`, `break-long-word`, `ellipsized` e `key-value-grid` medem o texto, portanto chame-os onde o Typst tiver contexto, como dentro de `layout(size => ..)`. As demais funcionam em qualquer lugar.

| Função | Resultado |
|---|---|
| `break-long-words(s, room, look: text)` | `s` com toda palavra mais larga que `room` quebrada dentro dela, de modo que um ID ou e-mail longo não empurre uma coluna para fora da página. `look` desenha um trecho como ele é mostrado, como `strong`. Qualquer coisa que não seja texto volta como conteúdo. |
| `break-long-word(word, room, look: text)` | O mesmo para uma palavra. |
| `ellipsized(s, room, look: text)` | `s` cortada em uma linha de `room` com reticências, ou inteira quando cabe. |
| `sentence-case(key)` | `unit_price` como *Unit price*, para o rótulo de uma coluna. |
| `table-rows(v)` | As linhas de uma origem de tabela que podem formar uma linha de tabela; uma matriz vazia para qualquer outra coisa. |
| `is-numeric(v)`, `formatted(v)` | Se `v` é um número; um número agrupado, sem decimais para um inteiro e duas para um float (até `5.0`), e qualquer outra coisa como foi dada. |
| `key-value-grid(fields, width, format: v => v)` | `fields`, uma matriz de pares `(key, value)`, como uma grade de rótulos e valores em negrito ao longo de `width`. |
| `bold(t)` | Texto em negrito. |

## Códigos QR

`qr(data, size: 20mm, ec: "M", quiet: true, fill: black)` desenha um código QR quadrado. `size` é a caixa inteira, com a zona de silêncio de quatro módulos quando `quiet` está ativado. `ec` é a correção de erros, `"L"`, `"M"`, `"Q"` ou `"H"`. O texto é codificado em UTF-8, e um número, pelos seus dígitos. Um `ec` que não seja um dos quatro interrompe a renderização. Um código comporta no máximo 2.953 bytes em **L**, 2.331 em **M**, 1.663 em **Q** e 1.273 em **H**; acima disso, ou sem dados, `qr` desenha uma caixa vazia e emite um aviso.

## Códigos de barras

`barcode(data, kind: "code128", width: 40mm, height: 12mm, hrt: true, hrt-size: 7pt, quiet: true, fill: black)` desenha um código de barras 1D ou 2D. `width` e `height` são a caixa inteira, com a zona de silêncio e a legenda incluídas. Em um tipo 1D, as barras preenchem a altura da caixa e `hrt` acrescenta o texto abaixo em uma fonte monoespaçada em `hrt-size`; um tipo 2D mantém a sua forma dentro da caixa.

| `kind` | Aceita |
|---|---|
| `code128` | Até 101 caracteres ASCII imprimíveis, ou 40 bytes quando há outros presentes. |
| `gs1-128` | `"(01)09501101530003(10)ABC123"`: cada identificador de aplicação entre parênteses, com o comprimento que ele permite. |
| `code39` | Até 86 de `0-9`, `A-Z`, `a-z`, espaço e `. $ / + % -`. |
| `ean13` | 12 ou 13 dígitos. Com 12 dígitos, é calculado o dígito verificador; um 13º dígito errado é recusado. |
| `upca` | 11 ou 12 dígitos, verificados da mesma forma. |
| `itf14` | 13 ou 14 dígitos, verificados da mesma forma. |
| `i25` | De 1 a 125 dígitos. |
| `datamatrix` | Até 1.500 bytes, um símbolo quadrado. |
| `pdf417` | Até 900 bytes. |

`ean13` e `upca` também aceitam um espaço ou `+` e, depois, um complemento de 2 ou 5 dígitos. Um valor que o tipo não consegue codificar desenha uma caixa vazia e emite o aviso *barcode: ean13 cannot encode this value, an empty box was drawn*; um `kind` desconhecido interrompe a renderização e nomeia os tipos que existem.

### Dimensionamento para uma impressora de 300 dpi

A 300 dpi, um ponto tem 0,085 mm, e uma barra só imprime com nitidez quando tem vários pontos de largura. Como `width` inclui a zona de silêncio, um valor mais longo deixa cada barra mais estreita na mesma caixa, então dimensione a caixa a partir do valor. Um código de barras 1D cuja barra mais estreita tem menos de 0,17 mm emite o aviso *Make the barcode wider.*:

- **Code 128.** Um valor de *n* caracteres ocupa cerca de 11 × *n* + 35 módulos, mais 10 de cada lado para a zona de silêncio. Mantenha cada módulo com pelo menos 0,19 mm, o que equivale a cerca de dois pontos. *Largura* ≥ 0,19 mm × (11 × *n* + 55): 55 mm para os 21 caracteres de `PLAID-INV-2026-000123` e 95 mm para 40.
- **Mais curto é mais fácil.** EAN-13, UPC-A e ITF-14 são curtos o bastante para imprimir com nitidez em 38 a 60 mm. Quando a caixa não pode ser mais larga, encurte o valor ou use `datamatrix`.
- **Códigos QR.** Reserve cerca de 30 mm para um valor de 300 caracteres. Mantenha `quiet: true`; o Data Matrix não é lido sem a sua zona de silêncio.
- **Imprima sem enfeites.** Preto sobre branco, em escala de 100%.

## Gráficos

Os gráficos são desenhados pela biblioteca, na fonte do modelo em `size` (8 pt) e com o mesmo formato de dados para cada um. `width` é um comprimento ou uma fração do espaço, `100%` por padrão. Um gráfico nunca é mais alto que o espaço em que está, e um mais largo que ele é cortado pela página, com um aviso que informa as larguras. Um rótulo longo demais para o seu lugar termina em reticências, uma legenda ocupa quantas linhas os seus nomes precisarem, e dados vazios desenham o `empty-label`, *No data*. Um valor que não é um número é omitido de um gráfico de linhas ou de dispersão, com um aviso; um valor ausente (`none`) é omitido sem aviso. Em um gráfico de barras ou de pizza, qualquer um dos dois é desenhado como 0, com um aviso.

| Função | Dados | Observações |
|---|---|---|
| `bar-chart(categories: (), series: (), ..)` | `series` é `((name: "Sales", values: (..)), ..)`, um valor para cada categoria. | `stacked: false`, `horizontal: false`, `height: 170pt`, `colors` (as cores do tema, consulte `palette`), `value-labels: auto`, `format: fmt-compact` para o eixo, `label-format: fmt-compact` para os rótulos de valor, `prefix: ""`, `legend: auto`, `empty-label: "No data"`. Em um gráfico vertical, `overlay: (name: "Margin", values: (..))` acrescenta uma linha em um segundo eixo à direita, cujas marcas `line-format` escreve como percentuais. |
| `line-chart(x: (), series: (), ..)` | `x` são números ou texto `YYYY-MM-DD`; `series` como em `bar-chart`. | `height: 170pt`, `colors`, `format`, `prefix`, `legend: auto`, `markers: auto`. |
| `pie-chart(labels: (), values: (), ..)` | Um valor para cada rótulo. | `donut: false`, `height: 150pt`, `colors`, `format: fmt-full`. Um valor negativo é desenhado como 0. |
| `scatter-chart(series: (), ..)` | `series` é `((name: "A", points: ((x, y), ..)), ..)`. | `height: 170pt`, `colors`, `format`, `legend: auto`. |
| `sparkline(values, ..)` | Uma matriz de números, pequena o bastante para uma célula de tabela ou uma linha de texto. | `width: 60pt`, `height: 12pt`, `color`, `dot: true`, `bars: false`. |
| `fmt-compact(x, digits: 1)`, `fmt-full(x)` | Um número. | `48.2M`, `-2.5M`, `12.3K`, `1,200` e `48,200,000`: os formatos que os gráficos usam. `fmt-compact` escreve K a partir de 10.000, M a partir de um milhão e B a partir de um bilhão, e um número menor por extenso. |
| `palette` | Uma matriz de oito cores fixas. | Os `colors` padrão de um gráfico são a cor primária e a de destaque do tema e, depois, as seis últimas de `palette`, de modo que o padrão acompanha o [tema do espaço de trabalho](/pt-br/reference/workflow-steps/reports/typst-templates/workspace-theme/); `sparkline` desenha na cor primária do tema. Um `colors` (`color` para `sparkline`) que você passa é usado como está: passe `palette` ou a sua própria matriz. |

```typ
#bar-chart(
  categories: sales.map(r => r.quarter),
  series: ((name: "Sales", values: sales.map(r => r.amount)),),
  prefix: "$",
  height: 180pt,
)
```
