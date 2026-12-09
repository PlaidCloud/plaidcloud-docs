---
title: Report Single
description: Gere um único relatório PDF a partir de um passo de fluxo de trabalho do PlaidCloud, com modelos, origens de dados e opções de esquema configuráveis.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/report-single.md
---

## Descrição



Gera um relatório PDF a partir de um modelo RML (Report Markup Language), preenchido com dados de uma ou mais tabelas do PlaidCloud. Utilize-o para relatórios formais e formatados — faturas, demonstrações financeiras, declarações regulamentares, resumos com a imagem da marca.

O modelo RML define o esquema (tamanho da página, tipos de letra, texto fixo, posição das tabelas); as tabelas de entrada fornecem os dados variáveis. Compare com [Reports Batch](/pt-pt/reference/workflow-steps/reports/reports-batch/) quando um modelo tem de produzir muitos relatórios (por exemplo, um por cliente).


## Nomes lidos pelo modelo

O modelo lê cada origem do separador **Dados do relatório**, e cada constante em **Constantes do relatório (valores fixos)**, pelo respetivo nome. As novas origens chamam-se `new_source`, `new_source_2` e assim sucessivamente, nomes que o modelo consegue ler tal como estão; mude-lhes o nome para indicar o que contêm.


## O que é verificado ao guardar

Todos os nomes de origens e constantes têm de ser:

- **Indicados** — um nome em branco é recusado.
- **Próprios** — duas origens, duas constantes, ou uma origem e uma constante não podem partilhar o mesmo nome, porque o modelo veria apenas uma delas: *Source name 'sales' is also a constant name; rename one of them.*
- **Legíveis pelo modelo** — letras, dígitos e carateres de sublinhado, começando por uma letra ou um sublinhado: *Constant name 'fiscal year' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*
- **Não ser uma palavra reservada pelo modelo** — `True`, `False`, `None`, `true`, `false`, `none`, `not` e `self` são lidas como algo diferente dos seus dados: *Source name 'self' is a word the template reserves, so it can't be read as a name.*


## O que um modelo não consegue executar

Um modelo não consegue executar código, escrever um ficheiro nem ler uma entidade externa. Quando um modelo tem algum destes elementos, o passo produz o relatório sem eles e termina com um aviso que indica o modelo e o que foi omitido: *Report template … rendered without …: a template cannot run code, write a file or read an external entity.*

- Elementos `plugInFlowable`, `plugInGraphic` e `evalString`.
- `logConfig`, e os elementos `log`, `debug`, `info`, `warning`, `error` e `critical` que escrevem no seu registo.
- Um elemento, como uma imagem ou um tipo de letra, cujo ficheiro é indicado dentro de um pacote Python, como `[package]/path`.
- Um `labelTextFormat` que indica um objeto Python em vez de um formato: as etiquetas do eixo do gráfico utilizam o formato predefinido.
- Uma entidade externa, que é lida como vazia. As entidades que o próprio modelo declara continuam a ser expandidas.

Remova-os do modelo para eliminar o aviso.


## Quando a Execução Para Antes de Terminar

Quando a execução do passo para antes de terminar e volta a parar quando é repetida, por exemplo por ficar sem memória, o erro indica o motivo, tal como em [Reports Batch](/pt-pt/reference/workflow-steps/reports/reports-batch/#quando-uma-linha-falha).


## Exemplos

Ainda sem exemplos...
