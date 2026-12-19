---
title: Workflow Explorer
description: Utilize o Workflow Explorer do PlaidCloud para ver detalhes do fluxo de trabalho, configurações de passos, histórico de execuções e informações de dependências.
sidebar:
  order: 1.1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/workflow-explorer.md
---

Para ver os detalhes de um fluxo de trabalho, localize-o no projeto e faça duplo clique nele para abrir o fluxo de trabalho no explorador.

![Vista do Workflow Explorer](/images/workflow_explorer.png)

A partir daqui, pode gerir os passos do fluxo de trabalho, incluindo criar ou modificar passos existentes, alterar a ordem, executar passos, etc.

## Criar um passo

Clique em **Criar passo** e escolha um tipo de passo. O menu organiza os tipos de passo nas mesmas pastas que a [paleta de passos](/pt-pt/guides/workflows/advanced-workflows/#a-paleta-de-passos) da área de desenho do fluxo de trabalho avançado, e o separador **Passos** de um projeto oferece o mesmo menu em **Novo** → **Novo passo**. Se um passo estiver selecionado na lista, um novo passo Table Extract, Table Inner Join, Table Outer Join, Table Anti Join, Table Cross Join ou Table Lookup começa a partir da tabela que esse passo escreve: esta passa a ser a origem do novo passo (a tabela da esquerda, numa junção ou numa pesquisa) e as colunas são preenchidas como **Inspecionar origem** as preencheria. Uma nota na parte inferior do formulário di-lo. Altere a origem se o novo passo deva ler outra coisa. Nada é guardado até guardar o passo.

## Redimensionar as secções de um passo

No separador **Geral** do formulário de um passo, no separador **Filtros**, onde um filtro de origem fica acima do filtro de resultado, em **Filtros do fator** no Allocation Split, no separador **Saída** de Table Inner Join, Table Outer Join, Table Anti Join e Table Lookup, no separador **Definições** de Table Create with Data, e no separador **Origem** de passos como Extrair SQL, TM1: Consultar cubo e User Defined Transform, as definições ficam acima de uma tabela ou editor principal, com uma barra entre eles. Arraste a barra para dar mais espaço à tabela ou ao editor, ou às definições. Faça duplo clique na barra para voltar à predefinição.

O tamanho que escolher é memorizado neste navegador. A tabela ou o editor principal mantém pelo menos seis linhas visíveis. Quando a janela é demasiado baixa, as definições acima da barra deslocam-se primeiro numa área mais pequena e o separador só se desloca quando isso não deixa espaço para as seis linhas. O mapa de campos de uma junção tem a altura das suas linhas, de 2 a 6, e desloca-se a partir daí.
