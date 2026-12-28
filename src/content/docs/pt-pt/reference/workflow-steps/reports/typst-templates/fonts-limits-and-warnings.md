---
title: Fonts, Limits and Warnings
description: Os tipos de letra que um modelo de relatório Typst pode utilizar, incluindo o recurso para chinês, japonês e coreano, os limites de tempo e de memória de uma pré-visualização e de uma execução, e o significado de cada aviso.
sidebar:
  order: 8
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings.md
---

## Tipos de letra

O motor de composição tem estas famílias de tipos de letra, na pré-visualização do editor e na execução de um passo:

| Família | Notas |
|---|---|
| Liberation Sans, Liberation Serif, Liberation Mono | As mesmas métricas que Arial, Times New Roman e Courier New. |
| DejaVu Sans, DejaVu Serif, DejaVu Sans Mono | O predefinido do tema é DejaVu Sans. |
| Noto Sans CJK SC, JP, KR e TC | Chinês (simplificado e tradicional), japonês e coreano. |
| Amiri | Árabe. |
| Libertinus Serif, New Computer Modern | Os tipos de letra de texto e de matemática predefinidos do Typst. |

Todo o conjunto de tipos de letra essenciais da Microsoft, incluindo Arial, Times New Roman e Courier New, está instalado apenas para a execução de um passo. Na pré-visualização recorrem a outro tipo de letra, pelo que uma página pode quebrar linhas de forma diferente aí; utilize a família Liberation para obter o mesmo esquema em ambos.

Uma família que o motor de composição não tem recorre a outro tipo de letra, e o editor di-lo: *The font "…" is not installed on the server, so a fallback font is used.* com a lista acima.

### Chinês, japonês e coreano

`themed` define os tipos de letra do corpo e dos títulos a partir do tema, cada um seguido de Noto Sans CJK SC, pelo que um carácter que o tipo de letra do tema não tem é desenhado a partir desta. Um modelo que não utilize `themed` indica o seu próprio recurso:

```typ
#set text(font: ("Liberation Sans", "Noto Sans CJK SC"))
```

O Typst recorre a outro tipo de letra um carácter de cada vez. Utilize `"Noto Sans CJK JP"`, `"KR"` ou `"TC"` em vez de `"SC"` para texto que deva ter as formas japonesas, coreanas ou do chinês tradicional dos carateres partilhados. O passo [Export to PDF](/pt-pt/reference/workflow-steps/export/export-to-pdf/) e os passos de relatório compostos definem o mesmo recurso.

## Limites

| | Uma pré-visualização, **Processamento de teste** ou **Enviar-me um teste** | Uma execução do passo |
|---|---|---|
| Tempo | 20 segundos para gerar; o pedido desiste aos 45 | 10 minutos por cada relatório |
| Memória | Cerca de 1 GiB | O limite de memória do pod do relatório menos 1 GiB, nunca inferior a 1 GiB, e cerca de 6 GiB por predefinição |
| Linhas lidas | As primeiras 100 de cada tabela | Todas as linhas |
| Páginas | A pré-visualização desenha as primeiras 5; o PDF de teste tem-nas todas | Todas |

- Uma geração que ultrapasse o seu limite pára com *render stopped: time limit*, ou *render stopped: memory limit*. Um motor de composição ocupado diz *render stopped: the renderer was busy for too long, try again*, e um que falhou diz *render stopped: the renderer failed, try again*. Uma pré-visualização que demore os 45 segundos todos diz *The render did not finish in 45 seconds. Look for a loop over a very large table.*
- Uma linha de um passo que pare desta forma falha apenas essa linha e é indicada no erro do passo, como descreve [When a Row Fails](/pt-pt/reference/workflow-steps/reports/reports-batch/#quando-uma-linha-falha).
- Um ciclo sobre uma tabela muito grande é o que o motor de composição indica quando uma geração é lenta. Faça os totais e a filtragem na consulta da origem e não no modelo.
- Uma gravação contém no máximo 200 ficheiros e 5 MB. **Mostrar alterações** não mostra comparação de texto para um ficheiro com mais de 200 000 carateres, nem para os ficheiros posteriores ao ponto em que as comparações atingem esse número de carateres no conjunto.
- **Export to PDF** dispõe uma tabela grande em partes que cabem cada uma na memória do motor de composição, e une-as. Cada parte repete o cabeçalho e começa numa nova página, pelo que só a página no limite de uma parte pode ficar curta.

## Avisos

Um aviso nunca interrompe o relatório. O editor lista cada um em **Problemas e avisos** como **Aviso**, e um passo termina com eles. As verificações de imagens e de tipos de letra só são executadas no editor, na pré-visualização, em **Processamento de teste** e em **Enviar-me um teste**, pelo que deve corrigi-las antes de o passo ser executado; os outros avisos da tabela provêm de todas as composições. Um **Erro** interrompe-o: um modelo que não compila, como um campo com erro ortográfico lido sem um valor predefinido, mostra o seu ficheiro, linha e coluna, e falha a sua linha numa execução.

| Aviso | O que significa |
|---|---|
| *missing file: statement/logo.png* | O modelo leu um ficheiro que não está no repositório de relatórios. Foi utilizado um substituto vazio, pelo que o relatório continuou a ser gerado. Adicione o ficheiro, ou desenhe-o com `img(.., missing: ..)`. |
| *missing file (named in the template, this render may not read it): …* | O modelo indica em texto um caminho de imagem, e o ficheiro não existe. A geração pode não o ter lido. |
| *file not usable: … (…)* | Um nome que não pode ser um ficheiro: demasiado longo, ou uma pasta. |
| *not a number or date, shown as given: abc* | `number`, `money`, `percent` ou `date` recebeu um valor que não consegue ler e imprimiu-o sem alterações. |
| *barcode: ean13 cannot encode this value, an empty box was drawn* | Um valor de `barcode` ou `qr` que o tipo recusa, ou sem dados. Consulte [a tabela de códigos de barras da biblioteca](/pt-pt/reference/workflow-steps/reports/typst-templates/library-reference/#códigos-de-barras). |
| *a chart drew an empty or non-numeric value as 0* | Um gráfico de barras ou circular recebeu um valor que não é um número. |
| *a pie chart drew a negative value as 0* | Uma fatia de um gráfico circular não pode ser negativa. |
| *The chart is cut off by the page: it is 214 mm wide and the page has 110 mm. Reduce its width.* | O `width` de um gráfico é superior ao espaço em que se encontra, pelo que a página o corta. Utilize uma percentagem como `100%`, ou um comprimento menor. |
| *The barcode's narrowest bar is 0.11 mm, under the 0.17 mm a 300 dpi printer can print. Make the barcode wider.* | Um código de barras 1D com uma `width` de comprimento fixo demasiado estreito para o seu valor ser impresso com nitidez. Consulte [Dimensionamento para uma impressora de 300 dpi](/pt-pt/reference/workflow-steps/reports/typst-templates/library-reference/#dimensionamento-para-uma-impressora-de-300-dpi). |
| *logo.png is stretched: 300 x 150 pixels at 100 x 50 mm is 76 dpi, under the 150 a printer needs. Use a larger image or make it smaller.* | Uma imagem que o modelo desenha com um `width` ou `height` que a deixa com menos de 150 píxeis por polegada. Só é verificada uma chamada `img(..)` ou `image(..)` com um tamanho fixo em milímetros, centímetros, pontos ou polegadas. |
| *No installed font has the Thai text (for example "ก"). It will print as blanks. Ask an administrator to install a font for it.* | Texto no modelo ou nos seus dados numa escrita que nenhum dos tipos de letra do motor de composição desenha. Só são verificadas as letras e as marcas acima de U+024F, pelo que o texto latino comum, os símbolos e os emojis não o são, e a verificação é ignorada até a análise de tipos de letra em segundo plano do motor de composição terminar. Consulte [Tipos de letra](#tipos-de-letra). |
| *_theme/theme.json: "paper" must be a paper size Typst knows, …, so the default is used* | Um valor do tema que a biblioteca não consegue utilizar. Consulte [The Workspace Theme](/pt-pt/reference/workflow-steps/reports/typst-templates/workspace-theme/). |
| *unknown font family: …* | O aviso do próprio Typst para um tipo de letra que o motor de composição não tem. Consulte [Tipos de letra](#tipos-de-letra). |
| *no PDF written: template not found: statement/main.typ* | O caminho do modelo do passo indica um ficheiro que não está no repositório. Nada foi escrito, e o passo termina com um aviso. |
| *This step has no template picked yet, so nothing was rendered.* | **Modelo de relatório** está vazio. |
| *The template … is not a Typst template (.typ), so no report was rendered.* | O caminho não termina em `.typ`. |
| *The template path '…' could not be resolved with this run's variables, so no report was rendered.* | Um `{name}` no caminho não tem valor nesta execução. |
| *The workspace's repository … doesn't exist yet; it is created on the workspace's next platform update.* ou *This workspace has no PlaidCloud Git.* | Não existe um repositório de relatórios para ler. |
| *The batch table … has no rows; no reports were generated.* | Só em Reports Batch: a sua origem do lote está vazia. |
