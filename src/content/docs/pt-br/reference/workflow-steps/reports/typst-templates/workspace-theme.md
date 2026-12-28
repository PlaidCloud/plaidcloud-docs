---
title: The Workspace Theme
description: Defina o logotipo, o nome da empresa, as cores, as fontes, o tamanho do papel, as margens e o rodapé que todo modelo de relatório Typst com tema do seu espaço de trabalho compartilha, e como um modelo os lê.
sidebar:
  order: 6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/workspace-theme.md
---

O tema do espaço de trabalho é um único arquivo, `_theme/theme.json`, no repositório de relatórios. Todo modelo que começa com `#show: themed` obtém dele o cabeçalho, o rodapé, as fontes, o papel e as margens, de modo que uma alteração chega a todos esses relatórios na próxima renderização. Todo modelo inicial faz isso, exceto **Rótulo** e **Dos dados deste passo**, que definem a própria página.

Abra-o a partir do editor de modelos com **Tema do workspace**. A janela **Tema de relatório do workspace** mostra os campos à esquerda e uma **Página de exemplo** à direita. *Used by 4 templates. They pick up changes on their next render.* conta as pastas de modelo que têm um `main.typ`, com `themed` ou não. Em **Mostrar com**, escolha **Exemplo integrado** ou uma das pastas, como *statement (with no data)*, para ver o tema em um modelo seu.

## Os campos

| Grupo | Campo | Chave de `theme.json` | Padrão |
|---|---|---|---|
| **Marca** | **Logotipo** | `logo` | Nenhum. O nome de arquivo de uma imagem na pasta `_theme`. |
| **Marca** | **Nome da empresa** | `company` | Vazio. Mostrado à direita do cabeçalho. |
| **Cores** | **Primária** | `primary` | `#1f4e79`. Títulos e o nome da empresa. |
| **Cores** | **Destaque** | `accent` | `#c55a11`. Para linhas e destaques que um modelo desenha. |
| **Cores** | **Cores do gráfico** | Nenhuma | Não é um campo: uma fileira de oito amostras, uma pré-visualização das cores que os gráficos da biblioteca usam, uma para cada série. As séries 1 e 2 acompanham **Primária** e **Destaque** conforme você as altera; as séries 3 a 8 são fixas. |
| **Cores** | **Texto** | `text` | `#222222`. Texto do corpo. |
| **Tipo e página** | **Títulos** | `heading_font` | DejaVu Sans |
| **Tipo e página** | **Corpo** | `body_font` | DejaVu Sans |
| **Tipo e página** | **Papel** | `paper` | `a4`. O editor oferece `a4`, `us-letter`, `us-legal`, `a3` e `a5`. |
| **Tipo e página** | **Margens** | `margins` | `20mm` |
| **Rodapé** | **Texto do rodapé** | `footer_text` | Vazio. Mostrado à esquerda do rodapé. |
| **Rodapé** | **Números de página** | `page_numbers` | Ativado: *Page 2 of 3* à direita do rodapé. |

- Um gráfico em um modelo desenha a primeira série em **Primária** e a segunda em **Destaque**, depois seis cores fixas, de modo que uma alteração no tema recolore os gráficos também. Um gráfico que passa os próprios `colors` os mantém; consulte [Gráficos](/pt-br/reference/workflow-steps/reports/typst-templates/library-reference/#gráficos).
- **Enviar logo** adiciona a imagem a `_theme` como uma versão imediatamente e preenche **Logotipo** com o nome dela. *Save the theme to use it.*
- **Editar o theme.json diretamente** passa para o texto do arquivo, para as chaves sem campo, e volta. `page_label` e `page_of` não têm campo: são as palavras `Page` e `of` em *Page 2 of 3*, para um espaço de trabalho que as escreve em outro idioma. O arquivo abre como texto quando não é um JSON válido, não é um objeto ou tem um valor que um campo não consegue mostrar.
- **Descartar** descarta as suas edições. **Salvar tema** confirma `theme.json` como uma versão.
- As cores são escritas como `#rgb` ou `#rrggbb`. **Papel** é o nome de um tamanho de papel que o Typst conhece. **Margens** é um único comprimento, como `20mm` ou `0.75in`. Uma chave de tipo diferente do padrão, como um número para `company`, é recusada ao salvar: *theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter.* As chaves que a biblioteca não conhece são mantidas e ignoradas.
- O texto em chinês, japonês e coreano recorre ao Noto Sans CJK sejam quais forem as fontes, e a lista de fontes está em [Fonts, Limits and Warnings](/pt-br/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#fontes).
- Salvar o tema exige a mesma permissão que salvar um modelo, como descreve [Template Files in Git](/pt-br/reference/workflow-steps/reports/typst-templates/files-in-git/#quem-pode-ler-e-salvar).

Quando nenhum tema está salvo, os padrões se aplicam. Um tema enviado ao repositório com um valor inválido não faz o relatório falhar: a renderização deixa esse valor de fora e emite um aviso, como *_theme/theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter, so the default is used*. Um arquivo que não é um objeto JSON emite o aviso *_theme/theme.json is not a JSON object, so the default theme is used*.

## Como um modelo usa o tema

`#show: themed` organiza cada página a partir do tema:

- O cabeçalho contém o logotipo à esquerda, com 10 mm de altura, e o nome da empresa à direita na cor primária.
- O rodapé contém o texto do rodapé à esquerda e, quando **Números de página** está ativado, o número da página à direita, em 8 pt.
- O texto do corpo usa a fonte do corpo, e os títulos usam a fonte de título na cor primária, ambos com o recurso alternativo Noto Sans CJK. O texto do corpo tem 10 pt na cor do texto.
- Um nome de empresa ou texto de rodapé mais largo que o seu espaço é quebrado dentro dele. Uma margem cresce para comportar o cabeçalho ou o rodapé; quando um deles ocuparia mais de um terço da altura da página, ele é cortado em uma linha, com reticências. Uma configuração de **Margens** é limitada a um terço do lado menor da página.

`theme` também está disponível para um modelo, como um dicionário com os valores salvos sobre os padrões, de modo que um modelo pode desenhar com as mesmas cores:

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

#text(size: 22pt, weight: "bold", fill: rgb(theme.primary))[Statement]
#line(length: 100%, stroke: 1.5pt + rgb(theme.accent))
```

Um modelo que não chama `themed` configura as próprias páginas e ainda lê `theme`. Para substituir uma parte, coloque o seu próprio `#set page(...)` depois de `#show: themed`, como faz o modelo inicial **Relatório tabular** com `#set page(flipped: true)`.
