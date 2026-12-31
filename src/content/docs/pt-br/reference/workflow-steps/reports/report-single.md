---
title: Report Single
description: Gere um único relatório em PDF a partir de uma etapa de fluxo de trabalho do PlaidCloud usando modelos, fontes de dados e opções de layout configuráveis.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/report-single.md
---

## Descrição



Renderiza um relatório em PDF a partir de um modelo Typst, preenchido com dados de uma ou mais tabelas do PlaidCloud. Use-a para relatórios formais e formatados — faturas, demonstrações financeiras, declarações regulatórias, resumos com a identidade da marca.

O modelo é uma pasta no repositório Git de relatórios do espaço de trabalho. Ele define o layout (tamanho da página, fontes, texto fixo, posição das tabelas); as tabelas de entrada fornecem os dados variáveis. Compare com [Reports Batch](/pt-br/reference/workflow-steps/reports/reports-batch/) quando um modelo precisar produzir vários relatórios (por exemplo, um por cliente).

Escolha um modelo em **Modelo de relatório** na guia **Saída** ou selecione **Novo modelo…** para começar a partir de um modelo inicial. **Editar modelo** abre o editor, com uma pré-visualização, uma renderização de teste e um histórico de versões. Consulte o [Guia do desenvolvedor de relatórios](/pt-br/reference/workflow-steps/reports/typst-templates/) para escrever modelos e [What a Template Receives](/pt-br/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) para os dados que a etapa entrega.

Um arquivo que o modelo lê e que não existe é um aviso, não um erro: a etapa renderiza o que puder e termina com um aviso que nomeia o caminho. Um modelo que não existe também é um aviso, mas nesse caso a etapa não renderiza nada. Um caminho de arquivo que o modelo monta durante a execução é substituído da mesma forma. Apenas um caminho que nenhum disco pode conter, como um nome longo demais para um arquivo, interrompe a renderização, e o mesmo ocorre com um modelo que lê dentro do substituto vazio de um arquivo de dados como se ele contivesse dados.


## Nomes que o Modelo Lê

O modelo lê cada fonte da guia **Origem**, e cada constante em **Constantes do relatório (valores fixos)**, pelo respectivo nome. As novas fontes são nomeadas `new_source`, `new_source_2` e assim por diante, e o modelo pode lê-las como estão; renomeie-as para indicar o que contêm.

Os filtros e as expressões de coluna de uma origem também podem nomear uma constante entre chaves, pelas mesmas regras de uma coluna do lote. Consulte [Usar os valores de uma linha em filtros e expressões](/pt-br/reference/workflow-steps/reports/reports-batch/#usar-os-valores-de-uma-linha-em-filtros-e-expressões).


## O Que É Verificado ao Salvar

Todo nome de fonte e de constante deve ser:

- **Informado** — um nome em branco é recusado.
- **Exclusivo** — duas fontes, duas constantes, ou uma fonte e uma constante não podem compartilhar um nome, porque o modelo veria apenas uma delas: *Source name 'sales' is also a constant name; rename one of them.*
- **Legível pelo modelo** — letras, dígitos e sublinhados, começando com uma letra ou um sublinhado: *Constant name 'fiscal year' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*
- **Não ser uma palavra reservada pelo modelo** — `True`, `False`, `None`, `true`, `false`, `none`, `not` e `self` são lidas como algo diferente dos seus dados: *Source name 'self' is a word the template reserves, so it can't be read as a name.*


## O Que um Modelo Não Pode Executar

Um modelo é desenhado em sua própria pasta privada, portanto não alcança nada além do seu relatório: ele lê apenas arquivos do repositório de relatórios do espaço de trabalho, não pode gravar um arquivo e não pode baixar um pacote. Só é carregado o que o PlaidCloud fornece, como o pacote de códigos de barras por trás de `qr` e `barcode`.

Um arquivo que o modelo pede e que não está no repositório, ou um caminho que nenhum disco pode conter, é um aviso que o nomeia, e um substituto vazio é usado. Consulte [Template Files in Git](/pt-br/reference/workflow-steps/reports/typst-templates/files-in-git/#importações-imagens-e-arquivos-de-dados).

## Cada Execução Substitui o Último PDF

Antes de um relatório ser renderizado, a etapa remove o arquivo que a última execução deixou no mesmo caminho. Um relatório que falha, ou que nunca começa, não deixa um PDF antigo para uma etapa posterior entregar como se fosse desta execução. Um arquivo que não pode ser removido é sobrescrito pelo novo. [Reports Batch](/pt-br/reference/workflow-steps/reports/reports-batch/) faz o mesmo para cada linha.

Uma etapa sem um modelo para renderizar também remove o arquivo antigo: nenhum foi escolhido, o caminho não pode ser resolvido com as variáveis desta execução, não é um modelo Typst ou não está no repositório. A etapa não renderiza nada e termina com um aviso. Como não há um PDF novo para sobrescrevê-lo, um arquivo antigo que não pode ser removido faz a etapa falhar.

## Quando a Execução É Interrompida Antes do Fim

Quando a execução da etapa é interrompida antes de terminar e é interrompida de novo quando é repetida, por exemplo porque ficou sem memória, o erro informa o motivo, como em [Reports Batch](/pt-br/reference/workflow-steps/reports/reports-batch/#quando-uma-linha-falha).


## Exemplos

Ainda não há exemplos...
