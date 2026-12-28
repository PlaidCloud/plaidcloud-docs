---
title: The Report Library
description: Referência da biblioteca Typst /plaid/v1 que os modelos de relatório importam — dados e tema, formatação de números e datas, elementos de página, keep-table, qr, barcode e gráficos.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/library-reference.md
---

Todos os modelos começam por importar a biblioteca, que o PlaidCloud fornece com o motor de composição. Não é obtida do exterior e não pode ser editada nem substituída a partir do repositório de relatórios.

```typ
#import "/plaid/v1/lib.typ": *
```

Quando um parâmetro abaixo tem um valor predefinido, este é indicado. Um valor de dados que uma função não consiga utilizar não faz falhar o documento: a função mostra-o como foi indicado, ou desenha uma caixa vazia, e o motor de composição lista um aviso. Um `ec` ou um `kind` desconhecido interrompe a geração. [Fonts, Limits and Warnings](/pt-pt/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#avisos) lista as mensagens.

## Dados, ficheiros e tema

| Nome | O que é |
|---|---|
| `data` | O dicionário que o passo transmite. Consulte [What a Template Receives](/pt-pt/reference/workflow-steps/reports/typst-templates/what-a-template-receives/). |
| `files` | Os caminhos do repositório de relatórios que o motor de composição já colocou, para que um modelo possa testar a existência de um ficheiro em vez de falhar por faltar um. |
| `theme` | O [tema da área de trabalho](/pt-pt/reference/workflow-steps/reports/typst-templates/workspace-theme/) sobre as suas predefinições. |
| `themed` | Utilize como `#show: themed`: tamanho da página, margens, cabeçalho, rodapé e tipos de letra a partir do tema. |
| `img(path, missing: none, ..args)` | `image` que degrada de forma controlada. `path` parte da raiz do repositório. Quando o ficheiro não existe, desenha `missing` e emite um aviso; `none` ou um caminho vazio desenha `missing` sem aviso. `args` são passados a `image`. |

## Formatação

Um valor que não seja inequivocamente um número, ou uma data real, é mostrado como foi indicado e a geração emite o aviso *not a number or date, shown as given*. A aritmética é decimal, pelo que `2.675` com duas casas é `2.68`: as metades arredondam-se para longe de zero.

| Função | Resultado |
|---|---|
| `number(x, decimals: 0, group: ",", point: ".", negative: "minus", empty: "")` | `1,234.57` para `1234.567` com `decimals: 2`. `negative: "parens"` escreve `(1,234)`. Um `x` `none` ou em branco dá `empty`. Lê números e texto numérico, incluindo `1,234.50`, `(12.5)` e `1.5e3`. |
| `money(x, currency: "", decimals: 2, ..)` | `number` com uma moeda: um símbolo de um só carácter como `$`, `£`, `€` ou `¥`, ou `US$` ou `R$`, vai à frente (`-$12.00`); um código como `EUR` vai atrás, após um espaço inseparável. Aceita os outros parâmetros de `number`. |
| `percent(x, decimals: 1, ..)` | `0.256` como `25.6%`. |
| `date(x, format: "[day padding:none] [month repr:long] [year]", empty: "")` | `"2026-12-03"` como `3 December 2026`. `x` é texto `YYYY-MM-DD`, com uma hora a seguir se quiser, e tem de ser uma data real do calendário. `format` é um [formato de data e hora do Typst](https://typst.app/docs/reference/foundations/datetime/). |

## Elementos de página

| Função | Resultado |
|---|---|
| `page-x-of-y(prefix: "Page ", sep: " of ")` | *Page 2 of 3*, para um rodapé. |
| `page-number()` | O número da página. |
| `three-slot(lead: none, mid: none, trail: none)` | Uma linha de três espaços para um cabeçalho ou rodapé: esquerda, centro e direita, em que a esquerda e a direita partilham a largura e o centro ocupa o que precisa. |

```typ
#set page(footer: three-slot(lead: [Acme Co], trail: page-x-of-y()))
```

## Tabelas que se mantêm juntas

`keep-table(columns: (), header: (), rows: (), footer: (), keep: 3, ..style)` desenha uma tabela cujas últimas `keep` linhas do corpo e cujas linhas de `footer` nunca se separam numa quebra de página, pelo que um total nunca fica sozinho no topo de uma página. O cabeçalho repete-se em todas as páginas.

- `rows` é uma matriz de matrizes de linha. `header` e `footer` são matrizes de células; uma célula de rodapé pode ser `table.cell(colspan: 2, ..)`.
- `keep: 0` ou `none` não mantém nada junto. Quando as linhas a manter são mais altas do que uma página menos o cabeçalho, fluem pelas páginas como numa tabela normal.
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

Os modelos iniciais utilizam-nos. `break-long-words`, `break-long-word`, `ellipsized` e `key-value-grid` medem texto, pelo que deve chamá-los onde o Typst tem contexto, como dentro de `layout(size => ..)`. Os restantes funcionam em qualquer lado.

| Função | Resultado |
|---|---|
| `break-long-words(s, room, look: text)` | `s` com todas as palavras mais largas do que `room` quebradas dentro delas, para que um identificador ou um endereço de correio eletrónico longo não empurre uma coluna para fora da página. `look` desenha um fragmento tal como é mostrado, como `strong`. Tudo o que não seja texto volta como conteúdo. |
| `break-long-word(word, room, look: text)` | O mesmo para uma só palavra. |
| `ellipsized(s, room, look: text)` | `s` cortado numa linha de `room` com reticências, ou inteiro quando cabe. |
| `sentence-case(key)` | `unit_price` como *Unit price*, para uma etiqueta de coluna. |
| `table-rows(v)` | As linhas de uma origem de tabela que possam formar uma linha de tabela; uma matriz vazia para qualquer outra coisa. |
| `is-numeric(v)`, `formatted(v)` | Se `v` é um número; um número agrupado, sem decimais para um número inteiro e com duas para um decimal (mesmo `5.0`), qualquer outra coisa como foi indicada. |
| `key-value-grid(fields, width, format: v => v)` | `fields`, uma matriz de pares `(key, value)`, como uma grelha de etiquetas e valores a negrito ao longo de `width`. |
| `bold(t)` | Texto a negrito. |

## Códigos QR

`qr(data, size: 20mm, ec: "M", quiet: true, fill: black)` desenha um código QR quadrado. `size` é a caixa inteira, com a sua zona de silêncio de quatro módulos quando `quiet` está ativado. `ec` é a correção de erros, `"L"`, `"M"`, `"Q"` ou `"H"`. O texto é codificado em UTF-8, e um número pelos seus dígitos. Um `ec` que não seja um dos quatro interrompe a geração. Um código contém no máximo 2953 bytes em **L**, 2331 em **M**, 1663 em **Q** e 1273 em **H**; acima disso, ou sem dados, `qr` desenha uma caixa vazia e emite um aviso.

## Códigos de barras

`barcode(data, kind: "code128", width: 40mm, height: 12mm, hrt: true, hrt-size: 7pt, quiet: true, fill: black)` desenha um código de barras 1D ou 2D. `width` e `height` são a caixa inteira, incluindo a zona de silêncio e a legenda. Num tipo 1D, as barras preenchem a altura da caixa e `hrt` acrescenta o texto por baixo num tipo de letra monoespaçado em `hrt-size`; um tipo 2D mantém a sua forma dentro da caixa.

| `kind` | Aceita |
|---|---|
| `code128` | Até 101 carateres ASCII imprimíveis, ou 40 bytes quando existem outros. |
| `gs1-128` | `"(01)09501101530003(10)ABC123"`: cada identificador de aplicação entre parênteses, com o comprimento que permite. |
| `code39` | Até 86 de `0-9`, `A-Z`, `a-z`, espaço e `. $ / + % -`. |
| `ean13` | 12 ou 13 dígitos. Os 12 dígitos recebem o dígito de controlo; um 13.º dígito que esteja errado é recusado. |
| `upca` | 11 ou 12 dígitos, verificados da mesma forma. |
| `itf14` | 13 ou 14 dígitos, verificados da mesma forma. |
| `i25` | 1 a 125 dígitos. |
| `datamatrix` | Até 1500 bytes, um símbolo quadrado. |
| `pdf417` | Até 900 bytes. |

`ean13` e `upca` também aceitam um espaço ou `+` e depois um complemento de 2 ou 5 dígitos. Um valor que o tipo não consiga codificar desenha uma caixa vazia e emite o aviso *barcode: ean13 cannot encode this value, an empty box was drawn*; um `kind` desconhecido interrompe a geração e indica os tipos que existem.

### Dimensionamento para uma impressora de 300 dpi

A 300 dpi, um ponto tem 0,085 mm, e uma barra só é impressa com nitidez quando tem vários pontos de largura. Como `width` inclui a zona de silêncio, um valor mais longo torna cada barra mais estreita na mesma caixa, pelo que deve dimensionar a caixa a partir do valor. Um código de barras 1D cuja barra mais estreita tenha menos de 0,17 mm emite o aviso *Make the barcode wider.*:

- **Code 128.** Um valor de *n* carateres ocupa cerca de 11 × *n* + 35 módulos, mais 10 de cada lado para a zona de silêncio. Mantenha cada módulo com pelo menos 0,19 mm, o que equivale a cerca de dois pontos. *Largura* ≥ 0,19 mm × (11 × *n* + 55): 55 mm para os 21 carateres de `PLAID-INV-2026-000123`, e 95 mm para 40.
- **Mais curto é mais fácil.** EAN-13, UPC-A e ITF-14 são suficientemente curtos para serem impressos com nitidez entre 38 e 60 mm. Quando a caixa não pode ser mais larga, encurte o valor ou utilize `datamatrix`.
- **Códigos QR.** Reserve cerca de 30 mm para um valor de 300 carateres. Mantenha `quiet: true`; o Data Matrix não é lido sem a sua zona de silêncio.
- **Imprima-o simples.** Preto sobre branco, a 100% de escala.

## Gráficos

Os gráficos são desenhados pela biblioteca, no tipo de letra do modelo em `size` (8 pt) e com a mesma forma de dados para cada um. `width` é um comprimento ou uma percentagem do espaço, `100%` por predefinição. Um gráfico nunca é mais alto do que o espaço onde está, e um que seja mais largo é cortado pela página, com um aviso que indica as larguras. Uma etiqueta demasiado longa para o seu lugar termina em reticências, uma legenda ocupa as linhas de que os seus nomes precisarem, e dados vazios desenham o `empty-label`, *No data*. Um valor que não seja um número é omitido num gráfico de linhas ou de dispersão, com um aviso; um valor em falta (`none`) é omitido sem aviso. Num gráfico de barras ou circular, qualquer um dos dois é desenhado como 0, com um aviso.

| Função | Dados | Notas |
|---|---|---|
| `bar-chart(categories: (), series: (), ..)` | `series` é `((name: "Sales", values: (..)), ..)`, um valor para cada categoria. | `stacked: false`, `horizontal: false`, `height: 170pt`, `colors` (as cores do tema, consulte `palette`), `value-labels: auto`, `format: fmt-compact` para o eixo, `label-format: fmt-compact` para as etiquetas de valor, `prefix: ""`, `legend: auto`, `empty-label: "No data"`. Num gráfico vertical, `overlay: (name: "Margin", values: (..))` acrescenta uma linha num segundo eixo à direita, cujas marcas `line-format` escreve como percentagens. |
| `line-chart(x: (), series: (), ..)` | `x` são números ou texto `YYYY-MM-DD`; `series` como em `bar-chart`. | `height: 170pt`, `colors`, `format`, `prefix`, `legend: auto`, `markers: auto`. |
| `pie-chart(labels: (), values: (), ..)` | Um valor para cada etiqueta. | `donut: false`, `height: 150pt`, `colors`, `format: fmt-full`. Um valor negativo é desenhado como 0. |
| `scatter-chart(series: (), ..)` | `series` é `((name: "A", points: ((x, y), ..)), ..)`. | `height: 170pt`, `colors`, `format`, `legend: auto`. |
| `sparkline(values, ..)` | Uma matriz de números, suficientemente pequena para uma célula de tabela ou uma linha de texto. | `width: 60pt`, `height: 12pt`, `color`, `dot: true`, `bars: false`. |
| `fmt-compact(x, digits: 1)`, `fmt-full(x)` | Um número. | `48.2M`, `-2.5M`, `12.3K`, `1,200` e `48,200,000`: os formatos que os gráficos utilizam. `fmt-compact` escreve K a partir de 10 000, M a partir de um milhão e B a partir de mil milhões, e um número mais pequeno por extenso. |
| `palette` | Uma matriz de oito cores fixas. | As `colors` predefinidas de um gráfico são a cor primária e a de destaque do tema, seguidas das últimas seis de `palette`, pelo que a predefinição acompanha o [tema da área de trabalho](/pt-pt/reference/workflow-steps/reports/typst-templates/workspace-theme/); `sparkline` desenha com a cor primária do tema. Um `colors` (`color` para `sparkline`) que passe é utilizado tal como indicado: passe `palette` ou a sua própria matriz. |

```typ
#bar-chart(
  categories: sales.map(r => r.quarter),
  series: ((name: "Sales", values: sales.map(r => r.amount)),),
  prefix: "$",
  height: 180pt,
)
```
