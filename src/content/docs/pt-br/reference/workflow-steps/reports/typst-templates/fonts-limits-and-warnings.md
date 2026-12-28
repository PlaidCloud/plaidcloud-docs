---
title: Fonts, Limits and Warnings
description: As fontes que um modelo de relatório Typst pode usar, incluindo o recurso alternativo para chinês, japonês e coreano, os limites de tempo e de memória de uma pré-visualização e de uma execução, e o que significa cada aviso.
sidebar:
  order: 8
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings.md
---

## Fontes

O renderizador tem estas famílias de fontes, na pré-visualização do editor e na execução de uma etapa:

| Família | Observações |
|---|---|
| Liberation Sans, Liberation Serif, Liberation Mono | As mesmas métricas de Arial, Times New Roman e Courier New. |
| DejaVu Sans, DejaVu Serif, DejaVu Sans Mono | A fonte padrão do tema é DejaVu Sans. |
| Noto Sans CJK SC, JP, KR e TC | Chinês (simplificado e tradicional), japonês e coreano. |
| Amiri | Árabe. |
| Libertinus Serif, New Computer Modern | As fontes padrão de texto e de matemática do Typst. |

O conjunto completo de fontes principais da Microsoft, incluindo Arial, Times New Roman e Courier New, é instalado apenas para a execução de uma etapa. Na pré-visualização, elas recorrem a outra fonte, de modo que uma página pode quebrar de forma diferente ali; use a família Liberation para obter o mesmo layout nos dois casos.

Uma família que o renderizador não tem recorre a outra fonte, e o editor avisa: *The font "…" is not installed on the server, so a fallback font is used.* com a lista acima.

### Chinês, japonês e coreano

`themed` define as fontes de corpo e de título a partir do tema, cada uma seguida por Noto Sans CJK SC, de modo que um caractere que a fonte do tema não tem é desenhado a partir dela. Um modelo que não usa `themed` lista o próprio recurso alternativo:

```typ
#set text(font: ("Liberation Sans", "Noto Sans CJK SC"))
```

O Typst recorre à alternativa um caractere por vez. Use `"Noto Sans CJK JP"`, `"KR"` ou `"TC"` no lugar de `"SC"` para o texto que deve ter as formas japonesas, coreanas ou do chinês tradicional dos caracteres compartilhados. A etapa [Export to PDF](/pt-br/reference/workflow-steps/export/export-to-pdf/) e as etapas de relatório composto definem o mesmo recurso alternativo.

## Limites

| | Uma pré-visualização, **Renderização de teste** ou **Enviar um teste para mim** | Uma execução da etapa |
|---|---|---|
| Tempo | 20 segundos para renderizar; a solicitação desiste após 45 | 10 minutos para cada relatório |
| Memória | Cerca de 1 GiB | O limite de memória do pod do relatório menos 1 GiB, nunca abaixo de 1 GiB, e cerca de 6 GiB por padrão |
| Linhas lidas | As primeiras 100 de cada tabela | Todas as linhas |
| Páginas | A pré-visualização desenha as 5 primeiras; o PDF de teste tem todas | Todas |

- Uma renderização que passa do limite é interrompida com *render stopped: time limit* ou *render stopped: memory limit*. Um renderizador ocupado diz *render stopped: the renderer was busy for too long, try again*, e um que falhou diz *render stopped: the renderer failed, try again*. Uma pré-visualização que leva os 45 segundos inteiros diz *The render did not finish in 45 seconds. Look for a loop over a very large table.*
- Uma linha de uma etapa que é interrompida dessa forma falha sozinha e é nomeada no erro da etapa, como descreve [Quando uma linha falha](/pt-br/reference/workflow-steps/reports/reports-batch/#quando-uma-linha-falha).
- Um laço sobre uma tabela muito grande é o que o renderizador aponta quando uma renderização é lenta. Faça totais e filtragem na consulta da origem, e não no modelo.
- Um salvamento contém no máximo 200 arquivos e 5 MB. **Mostrar alterações** não mostra comparação de texto para um arquivo com mais de 200.000 caracteres, nem para os arquivos depois que as comparações juntas chegam a essa quantidade de caracteres.
- **Export to PDF** monta uma tabela grande em partes que cabem, cada uma, na memória do renderizador e as une. Cada parte repete o cabeçalho e começa em uma nova página, de modo que apenas a página no limite entre partes pode ficar curta.

## Avisos

Um aviso nunca interrompe o relatório. O editor lista cada um em **Problemas e avisos** como um **Aviso**, e uma etapa termina com eles. As verificações de imagem e de fonte são executadas apenas no editor, na pré-visualização, em **Renderização de teste** e em **Enviar um teste para mim**, então corrija-as antes de a etapa ser executada; os outros avisos da tabela vêm de toda renderização. Um **Erro** interrompe: um modelo que não compila, como um campo com erro de grafia lido sem um padrão, mostra o arquivo, a linha e a coluna, e faz a linha dele falhar em uma execução.

| Aviso | O que significa |
|---|---|
| *missing file: statement/logo.png* | O modelo leu um arquivo que não está no repositório de relatórios. Um substituto vazio foi usado, então o relatório ainda foi renderizado. Adicione o arquivo ou desenhe-o com `img(.., missing: ..)`. |
| *missing file (named in the template, this render may not read it): …* | O modelo nomeia em texto o caminho de uma imagem, e o arquivo não está lá. A renderização pode não tê-lo lido. |
| *file not usable: … (…)* | Um nome que não pode ser um arquivo: longo demais, ou uma pasta. |
| *not a number or date, shown as given: abc* | `number`, `money`, `percent` ou `date` recebeu um valor que não consegue ler e o imprimiu sem alteração. |
| *barcode: ean13 cannot encode this value, an empty box was drawn* | Um valor de `barcode` ou `qr` que o tipo recusa, ou um sem dados. Consulte [a tabela de códigos de barras da biblioteca](/pt-br/reference/workflow-steps/reports/typst-templates/library-reference/#códigos-de-barras). |
| *a chart drew an empty or non-numeric value as 0* | Um gráfico de barras ou de pizza recebeu um valor que não é um número. |
| *a pie chart drew a negative value as 0* | Uma fatia de pizza não pode ser negativa. |
| *The chart is cut off by the page: it is 214 mm wide and the page has 110 mm. Reduce its width.* | O `width` de um gráfico é maior que o espaço em que ele está, então a página o corta. Use uma proporção, como `100%`, ou um comprimento menor. |
| *The barcode's narrowest bar is 0.11 mm, under the 0.17 mm a 300 dpi printer can print. Make the barcode wider.* | Um código de barras 1D com `width` de comprimento fixo estreito demais para que o valor dele seja impresso com nitidez. Consulte [Dimensionamento para uma impressora de 300 dpi](/pt-br/reference/workflow-steps/reports/typst-templates/library-reference/#dimensionamento-para-uma-impressora-de-300-dpi). |
| *logo.png is stretched: 300 x 150 pixels at 100 x 50 mm is 76 dpi, under the 150 a printer needs. Use a larger image or make it smaller.* | Uma imagem que o modelo desenha com um `width` ou `height` que a deixa com menos de 150 pixels por polegada. Somente uma chamada `img(..)` ou `image(..)` com tamanho fixo em milímetros, centímetros, pontos ou polegadas é verificada. |
| *No installed font has the Thai text (for example "ก"). It will print as blanks. Ask an administrator to install a font for it.* | Texto no modelo ou nos dados dele em uma escrita que nenhuma das fontes do renderizador desenha. Apenas letras e marcas acima de U+024F são verificadas, então texto latino comum, símbolos e emojis não são, e a verificação é ignorada até que a varredura de fontes em segundo plano do renderizador termine. Consulte [Fontes](#fontes). |
| *_theme/theme.json: "paper" must be a paper size Typst knows, …, so the default is used* | Um valor do tema que a biblioteca não pode usar. Consulte [The Workspace Theme](/pt-br/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| *unknown font family: …* | O aviso do próprio Typst para uma fonte que o renderizador não tem. Consulte [Fontes](#fontes). |
| *no PDF written: template not found: statement/main.typ* | O caminho do modelo da etapa nomeia um arquivo que não está no repositório. Nada foi gravado, e a etapa termina com um aviso. |
| *This step has no template picked yet, so nothing was rendered.* | **Modelo de relatório** está vazio. |
| *The template … is not a Typst template (.typ), so no report was rendered.* | O caminho não termina em `.typ`. |
| *The template path '…' could not be resolved with this run's variables, so no report was rendered.* | Um `{name}` no caminho não tem valor nesta execução. |
| *The workspace's repository … doesn't exist yet; it is created on the workspace's next platform update.* ou *This workspace has no PlaidCloud Git.* | Não há repositório de relatórios para ler. |
| *The batch table … has no rows; no reports were generated.* | Somente em Reports Batch: a origem do lote está vazia. |
