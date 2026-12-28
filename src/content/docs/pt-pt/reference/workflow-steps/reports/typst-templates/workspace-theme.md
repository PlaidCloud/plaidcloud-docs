---
title: The Workspace Theme
description: Defina o logótipo, o nome da empresa, as cores, os tipos de letra, o tamanho do papel, as margens e o rodapé que todos os modelos de relatório Typst com tema da sua área de trabalho partilham, e como um modelo os lê.
sidebar:
  order: 6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/workspace-theme.md
---

O tema da área de trabalho é um único ficheiro, `_theme/theme.json`, no repositório de relatórios. Todos os modelos que começam com `#show: themed` obtêm dele o cabeçalho, o rodapé, os tipos de letra, o papel e as margens, pelo que uma alteração chega a todos esses relatórios na geração seguinte. Todos os modelos iniciais fazem isto, exceto **Etiqueta** e **Dos dados deste passo**, que definem a sua própria página.

Abra-o a partir do editor de modelos com **Tema do workspace**. A janela **Tema de relatório do workspace** mostra os campos à esquerda e uma **Página de exemplo** à direita. *Used by 4 templates. They pick up changes on their next render.* conta as pastas de modelos que contêm um `main.typ`, com `themed` ou não. Em **Mostrar com**, escolha **Exemplo incorporado** ou uma das pastas, como *statement (with no data)*, para ver o tema num modelo seu.

## Os campos

| Grupo | Campo | Chave de `theme.json` | Predefinição |
|---|---|---|---|
| **Marca** | **Logótipo** | `logo` | Nenhum. O nome de ficheiro de uma imagem na pasta `_theme`. |
| **Marca** | **Nome da empresa** | `company` | Vazio. Apresentado à direita do cabeçalho. |
| **Cores** | **Principal** | `primary` | `#1f4e79`. Títulos e nome da empresa. |
| **Cores** | **Destaque** | `accent` | `#c55a11`. Para linhas e realces que um modelo desenha. |
| **Cores** | **Cores do gráfico** | Nenhuma | Não é um campo: uma fila de oito amostras, uma pré-visualização das cores que os gráficos da biblioteca utilizam, uma para cada série. As séries 1 e 2 acompanham **Principal** e **Destaque** à medida que as altera; as séries 3 a 8 são fixas. |
| **Cores** | **Texto** | `text` | `#222222`. Texto do corpo. |
| **Tipo e página** | **Títulos** | `heading_font` | DejaVu Sans |
| **Tipo e página** | **Corpo** | `body_font` | DejaVu Sans |
| **Tipo e página** | **Papel** | `paper` | `a4`. O editor oferece `a4`, `us-letter`, `us-legal`, `a3` e `a5`. |
| **Tipo e página** | **Margens** | `margins` | `20mm` |
| **Rodapé** | **Texto do rodapé** | `footer_text` | Vazio. Apresentado à esquerda do rodapé. |
| **Rodapé** | **Números de página** | `page_numbers` | Ativado: *Page 2 of 3* à direita do rodapé. |

- Um gráfico num modelo desenha a sua primeira série em **Principal** e a segunda em **Destaque**, depois seis cores fixas, pelo que uma alteração do tema também recolore os gráficos. Um gráfico que passe as suas próprias `colors` mantém-nas; consulte [Gráficos](/pt-pt/reference/workflow-steps/reports/typst-templates/library-reference/#gráficos).
- **Carregar logótipo** adiciona a imagem a `_theme` como uma versão de imediato e preenche **Logótipo** com o respetivo nome. *Save the theme to use it.*
- **Editar o theme.json diretamente** passa para o texto do ficheiro, para as chaves sem campo, e volta atrás. `page_label` e `page_of` não têm campo: são as palavras `Page` e `of` em *Page 2 of 3*, para uma área de trabalho que as escreve noutro idioma. O ficheiro abre como texto quando não é JSON válido, não é um objeto, ou tem um valor que um campo não consegue mostrar.
- **Descartar** abandona as suas edições. **Guardar tema** submete o `theme.json` como uma só versão.
- As cores escrevem-se `#rgb` ou `#rrggbb`. **Papel** é o nome de um tamanho de papel que o Typst conhece. **Margens** é um só comprimento, como `20mm` ou `0.75in`. Uma chave de tipo diferente do do valor predefinido, como um número para `company`, é recusada ao guardar: *theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter.* As chaves que a biblioteca não conhece são mantidas e ignoradas.
- O texto em chinês, japonês e coreano recorre ao Noto Sans CJK sejam quais forem os tipos de letra, e a lista de tipos de letra está em [Fonts, Limits and Warnings](/pt-pt/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#tipos-de-letra).
- Guardar o tema exige a mesma permissão que guardar um modelo, como descreve [Template Files in Git](/pt-pt/reference/workflow-steps/reports/typst-templates/files-in-git/#quem-pode-ler-e-guardar).

Quando não há tema guardado, aplicam-se as predefinições. Um tema enviado para o repositório com um valor inválido não faz falhar o relatório: a geração omite esse valor e emite um aviso, como *_theme/theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter, so the default is used*. Um ficheiro que não é um objeto JSON emite o aviso *_theme/theme.json is not a JSON object, so the default theme is used*.

## Como um modelo utiliza o tema

`#show: themed` dispõe cada página a partir do tema:

- O cabeçalho contém o logótipo à esquerda, com 10 mm de altura, e o nome da empresa à direita na cor principal.
- O rodapé contém o texto do rodapé à esquerda e, quando **Números de página** está ativado, o número da página à direita, em 8 pt.
- O texto do corpo utiliza o tipo de letra do corpo, e os títulos o tipo de letra dos títulos na cor principal, ambos com o recurso Noto Sans CJK. O texto do corpo tem 10 pt na cor do texto.
- Um nome de empresa ou um texto de rodapé mais largo do que o seu espaço é quebrado dentro dele. Uma margem cresce para conter o cabeçalho ou o rodapé; quando um deles ocuparia mais de um terço da altura da página, é cortado numa só linha, com reticências. Uma definição de **Margens** é limitada a um terço do lado mais curto da página.

`theme` também está disponível para um modelo, como um dicionário com os valores guardados sobre as predefinições, pelo que um modelo pode desenhar com as mesmas cores:

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

#text(size: 22pt, weight: "bold", fill: rgb(theme.primary))[Statement]
#line(length: 100%, stroke: 1.5pt + rgb(theme.accent))
```

Um modelo que não chame `themed` configura as suas próprias páginas e continua a ler `theme`. Para substituir uma parte, coloque o seu próprio `#set page(...)` depois de `#show: themed`, como faz o modelo inicial **Relatório tabular** com `#set page(flipped: true)`.
