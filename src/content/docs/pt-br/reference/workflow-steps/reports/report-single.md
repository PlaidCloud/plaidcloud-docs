---
title: Report Single
description: Gere um único relatório em PDF a partir de uma etapa de fluxo de trabalho do PlaidCloud usando modelos, fontes de dados e opções de layout configuráveis.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/report-single.md
---

## Descrição



Renderiza um relatório em PDF a partir de um modelo RML (Report Markup Language), preenchido com dados de uma ou mais tabelas do PlaidCloud. Use-a para relatórios formais e formatados — faturas, demonstrações financeiras, declarações regulatórias, resumos com a identidade da marca.

O modelo RML define o layout (tamanho da página, fontes, texto fixo, posição das tabelas); as tabelas de entrada fornecem os dados variáveis. Compare com [Reports Batch](/pt-br/reference/workflow-steps/reports/reports-batch/) quando um modelo precisar produzir vários relatórios (por exemplo, um por cliente).


## Nomes que o Modelo Lê

O modelo lê cada fonte da guia **Dados do relatório**, e cada constante em **Constantes do relatório (valores fixos)**, pelo respectivo nome. As novas fontes são nomeadas `new_source`, `new_source_2` e assim por diante, e o modelo pode lê-las como estão; renomeie-as para indicar o que contêm.


## O Que É Verificado ao Salvar

Todo nome de fonte e de constante deve ser:

- **Informado** — um nome em branco é recusado.
- **Exclusivo** — duas fontes, duas constantes, ou uma fonte e uma constante não podem compartilhar um nome, porque o modelo veria apenas uma delas: *Source name 'sales' is also a constant name; rename one of them.*
- **Legível pelo modelo** — letras, dígitos e sublinhados, começando com uma letra ou um sublinhado: *Constant name 'fiscal year' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*
- **Não ser uma palavra reservada pelo modelo** — `True`, `False`, `None`, `true`, `false`, `none`, `not` e `self` são lidas como algo diferente dos seus dados: *Source name 'self' is a word the template reserves, so it can't be read as a name.*


## O Que um Modelo Não Pode Executar

Um modelo não pode executar código, gravar um arquivo nem ler uma entidade externa. Quando um modelo tem algum desses itens, a etapa renderiza o relatório sem eles e termina com um aviso que nomeia o modelo e o que foi deixado de fora: *Report template … rendered without …: a template cannot run code, write a file or read an external entity.*

- Elementos `plugInFlowable`, `plugInGraphic` e `evalString`.
- `logConfig` e os elementos `log`, `debug`, `info`, `warning`, `error` e `critical` que gravam no seu log.
- Um elemento, como uma imagem ou uma fonte, cujo arquivo é nomeado dentro de um pacote Python, como `[package]/path`.
- Um `labelTextFormat` que nomeia um objeto Python em vez de dar um formato: os rótulos do eixo do gráfico usam o formato padrão.
- Uma entidade externa, que é lida como vazia. As entidades que o próprio modelo declara continuam sendo expandidas.

Remova-os do modelo para eliminar o aviso.

## Quando a Execução É Interrompida Antes do Fim

Quando a execução da etapa é interrompida antes de terminar e é interrompida de novo quando é repetida, por exemplo porque ficou sem memória, o erro informa o motivo, como em [Reports Batch](/pt-br/reference/workflow-steps/reports/reports-batch/#quando-uma-linha-falha).


## Exemplos

Ainda não há exemplos...
