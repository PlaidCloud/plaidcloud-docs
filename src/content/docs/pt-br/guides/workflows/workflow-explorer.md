---
title: Workflow Explorer
description: Use o Workflow Explorer do PlaidCloud para ver detalhes do fluxo de trabalho, configurações de etapas, histórico de execução e informações de dependência.
sidebar:
  order: 1.1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/workflow-explorer.md
---

Para ver os detalhes dentro de um fluxo de trabalho, encontre-o no projeto e clique duas vezes nele para abri-lo no explorador.

![Workflow Explorer](/images/workflow_explorer.png)

A partir daqui, você pode gerenciar as etapas do fluxo de trabalho, incluindo criar ou modificar etapas existentes, alterar a ordem, executar etapas e assim por diante.

## Criar uma etapa

Clique em **Criar etapa** e escolha um tipo de etapa. O menu organiza os tipos de etapa nas mesmas pastas da [paleta de etapas](/pt-br/guides/workflows/advanced-workflows/#a-paleta-de-etapas) da tela do fluxo de trabalho avançado, e a guia **Etapas** de um projeto oferece o mesmo menu em **Novo** → **Nova etapa**. Se uma etapa estiver selecionada na lista, uma nova etapa Table Extract, Table Inner Join, Table Outer Join, Table Anti Join, Table Cross Join ou Table Lookup começa a partir da tabela que essa etapa grava: ela se torna a origem da nova etapa (a tabela da esquerda, em uma junção ou em uma consulta), e as colunas são preenchidas como **Inspecionar origem** as preencheria. Uma observação na parte inferior do formulário informa isso. Altere a origem se a nova etapa deve ler outra coisa. Nada é salvo até que você salve a etapa.

## Redimensionar as seções de uma etapa

Na guia **Geral** do formulário de uma etapa, na guia **Filtros** em que um filtro de origem fica acima do filtro de resultado, em **Filtros de direcionador** em Allocation Split, na guia **Saída** de Table Inner Join, Table Outer Join, Table Anti Join e Table Lookup, na guia **Configurações** de Table Create with Data, e na guia **Origem** de etapas como Extrair SQL, TM1: Consultar cubo e User Defined Transform, as configurações ficam acima de uma tabela ou editor principal, com uma barra entre eles. Arraste a barra para dar mais espaço à tabela ou ao editor, ou às configurações. Clique duas vezes na barra para voltar ao padrão.

Seu tamanho é lembrado neste navegador. A tabela ou o editor principal mantém pelo menos seis linhas na tela. Quando a janela é baixa demais, as configurações acima da barra rolam primeiro em uma área menor, e a guia só rola quando isso não deixa espaço para as seis linhas. O mapa de campos de uma junção tem a altura das suas linhas, de 2 a 6, e rola além disso.
