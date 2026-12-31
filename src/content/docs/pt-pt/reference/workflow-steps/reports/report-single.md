---
title: Report Single
description: Gere um único relatório PDF a partir de um passo de fluxo de trabalho do PlaidCloud, com modelos, origens de dados e opções de esquema configuráveis.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/report-single.md
---

## Descrição



Gera um relatório PDF a partir de um modelo Typst, preenchido com dados de uma ou mais tabelas do PlaidCloud. Utilize-o para relatórios formais e formatados — faturas, demonstrações financeiras, declarações regulamentares, resumos com a imagem da marca.

O modelo é uma pasta no repositório Git de relatórios da área de trabalho. Define o esquema (tamanho da página, tipos de letra, texto fixo, posição das tabelas); as tabelas de entrada fornecem os dados variáveis. Compare com [Reports Batch](/pt-pt/reference/workflow-steps/reports/reports-batch/) quando um modelo tem de produzir muitos relatórios (por exemplo, um por cliente).

Escolha um modelo em **Modelo de relatório** no separador **Saída**, ou selecione **Novo modelo…** para começar a partir de um modelo inicial. **Editar modelo** abre o editor, com uma pré-visualização, uma geração de teste e um histórico de versões. Consulte o [Guia do programador de relatórios](/pt-pt/reference/workflow-steps/reports/typst-templates/) para saber como escrever modelos, e [What a Template Receives](/pt-pt/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) para os dados que o passo entrega.

Um ficheiro que o modelo lê e que não exista é um aviso, não um erro: o passo gera o que consegue e termina com um aviso que indica o caminho. Um modelo que não exista também é um aviso, mas nesse caso o passo não gera nada. Um caminho de ficheiro que o modelo constrói durante a execução é substituído da mesma forma. Apenas um caminho que nenhum disco consegue conter, como um nome demasiado longo para um ficheiro, interrompe a geração, tal como um modelo que lê o conteúdo do substituto vazio de um ficheiro de dados como se contivesse dados.


## Nomes lidos pelo modelo

O modelo lê cada origem do separador **Origem**, e cada constante em **Constantes do relatório (valores fixos)**, pelo respetivo nome. As novas origens chamam-se `new_source`, `new_source_2` e assim sucessivamente, nomes que o modelo consegue ler tal como estão; mude-lhes o nome para indicar o que contêm.

Os filtros e as expressões de coluna de uma origem também podem indicar uma constante entre chavetas, com as mesmas regras de uma coluna do lote. Consulte [Utilizar os valores de uma linha em filtros e expressões](/pt-pt/reference/workflow-steps/reports/reports-batch/#utilizar-os-valores-de-uma-linha-em-filtros-e-expressões).


## O que é verificado ao guardar

Todos os nomes de origens e constantes têm de ser:

- **Indicados** — um nome em branco é recusado.
- **Próprios** — duas origens, duas constantes, ou uma origem e uma constante não podem partilhar o mesmo nome, porque o modelo veria apenas uma delas: *Source name 'sales' is also a constant name; rename one of them.*
- **Legíveis pelo modelo** — letras, dígitos e carateres de sublinhado, começando por uma letra ou um sublinhado: *Constant name 'fiscal year' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*
- **Não ser uma palavra reservada pelo modelo** — `True`, `False`, `None`, `true`, `false`, `none`, `not` e `self` são lidas como algo diferente dos seus dados: *Source name 'self' is a word the template reserves, so it can't be read as a name.*


## O que um modelo não consegue executar

Um modelo é desenhado na sua própria pasta privada, pelo que não consegue sair do âmbito do seu relatório: só lê ficheiros do repositório de relatórios da área de trabalho, não consegue escrever um ficheiro e não consegue transferir um pacote. Só carrega o que o PlaidCloud fornece, como o pacote de códigos de barras por trás de `qr` e `barcode`.

Um ficheiro que o modelo pede e que não está no repositório, ou um caminho que nenhum disco consegue conter, é um aviso que o indica, e é utilizado um substituto vazio. Consulte [Template Files in Git](/pt-pt/reference/workflow-steps/reports/typst-templates/files-in-git/#importações-imagens-e-ficheiros-de-dados).

## Cada execução substitui o último PDF

Antes de um relatório ser processado, o passo remove o ficheiro que a última execução deixou no mesmo caminho. Um relatório que falha, ou que nunca arranca, não deixa nenhum PDF antigo para um passo posterior entregar como se fosse desta execução. Um ficheiro que não pode ser removido é substituído pelo novo. [Reports Batch](/pt-pt/reference/workflow-steps/reports/reports-batch/) faz o mesmo para cada linha.

Um passo sem um modelo para gerar também remove o ficheiro antigo: nenhum foi escolhido, o caminho não pode ser resolvido com as variáveis desta execução, não é um modelo Typst ou não está no repositório. O passo não gera nada e termina com um aviso. Como não há um PDF novo que o substitua, um ficheiro antigo que não possa ser removido faz o passo falhar.

## Quando a execução para antes de terminar

Quando a execução do passo para antes de terminar e volta a parar quando é repetida, por exemplo por ficar sem memória, o erro indica o motivo, tal como em [Reports Batch](/pt-pt/reference/workflow-steps/reports/reports-batch/#quando-uma-linha-falha).


## Exemplos

Ainda sem exemplos...
