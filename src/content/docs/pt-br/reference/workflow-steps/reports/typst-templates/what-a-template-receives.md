---
title: What a Template Receives
description: Os dados que uma etapa Report Single ou Reports Batch entrega a um modelo Typst — origens, variáveis, constantes e a linha do lote — e como o seletor de linhas do editor os mostra.
sidebar:
  order: 4
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/what-a-template-receives.md
---

Um modelo começa com um dicionário, `data`, que a etapa monta para cada relatório. Importe-o com o restante da biblioteca:

```typ
#import "/plaid/v1/lib.typ": *
```

## O que há em `data`

`data` contém, por nome:

| O quê | De onde vem | Seu formato em `data` |
|---|---|---|
| Uma origem de tabela | Uma origem definida como **Vários registros (tabela)** | Uma matriz com um dicionário por linha, todas as linhas. |
| Uma origem de registro | Uma origem definida como **Registro único** | Um dicionário: a primeira linha, ou um vazio quando a origem não tem linhas. |
| Variáveis | As variáveis do fluxo de trabalho e do projeto, como a execução as resolve | Uma entrada para cada uma, pelo nome da variável. |
| Constantes | **Constantes do relatório (valores fixos)** em Report Single | Uma entrada para cada uma, convertida para o **Tipo de dados** que você escolheu, como **Texto**, **Numérico** ou **Inteiro**, ou para uma lista separada por vírgulas. |
| Linha do lote | Reports Batch: a linha que está sendo renderizada, pelos nomes das colunas dela | Uma entrada para cada coluna da linha. |

Quando duas delas têm o mesmo nome, uma constante ou uma coluna do lote vale mais que uma origem de registro, uma origem de registro vale mais que uma origem de tabela, e qualquer origem vale mais que uma variável. O modelo lê uma origem pelo nome que você deu a ela na etapa; as regras para esses nomes estão em [O que é verificado ao salvar](/pt-br/reference/workflow-steps/reports/report-single/#o-que-é-verificado-ao-salvar).

## Lendo um campo

Escreva `data.at("name", default: "")` para um campo que pode estar ausente. Escrever `data.name` para um campo que não existe interrompe a renderização, e o editor explica *The data has no field "name"* com a grafia a verificar. Uma origem de registro sem linhas é lida como um dicionário vazio, de modo que seus campos saem em branco com `default:`.

```typ
#let customer = data.at("customer", default: (:))
#customer.at("name", default: "")

#for line in table-rows(data.at("lines", default: ())) [
  #line.at("description", default: "") — #money(line.at("amount", default: none), currency: "$") \
]
```

`table-rows` fornece as linhas de uma origem de tabela que podem formar uma linha de tabela, e uma matriz vazia para qualquer outra coisa, de modo que um modelo pode pedi-las de qualquer valor.

Um nulo na origem é lido como `none`. Números e datas podem chegar ao modelo como texto, portanto formate-os com `number`, `money`, `percent` e `date`, que leem texto numérico e `YYYY-MM-DD` como leem números e datas. Um valor que eles não conseguem ler é mostrado como foi dado, com um aviso.

## Um relatório para cada linha do lote

Uma etapa Reports Batch renderiza um PDF para cada linha da **Tabela de origem do lote**. Dentro desse PDF, as colunas da linha são campos de nível superior de `data`, ao lado das variáveis e das origens. Os mesmos valores preenchem `{column}` em **Nome do arquivo de destino** e **Diretório de destino**, de modo que um nome como `statement_{customer_id}` grava um arquivo para cada linha. Em Report Single, as constantes os preenchem da mesma forma.

A etapa lê as origens de novo para cada linha, com os valores da linha disponíveis para a cláusula where de cada origem, de modo que uma origem pode selecionar as linhas do seu próprio cliente.

## O painel Campos e o seletor de linhas

O editor monta `data` a partir das configurações da etapa como estão no formulário, salvas ou não.

- **Campos** lista cada origem com as colunas da primeira linha e um valor de exemplo, marcada como *(table)* ou *(record)*, e depois **Variáveis** e **Constantes**. O grupo **Constantes** mostra as colunas da linha do lote em Reports Batch. Clique em uma coluna para inserir o código que a lê: dentro de um laço, a variável de linha do laço.
- O seletor de linhas em **Pré-visualização** se move entre as linhas do lote com os botões de linha anterior e próxima linha. O botão entre eles mostra *Row 3 of 120*, e os dois primeiros valores de texto da linha aparecem ao lado. Selecione-o para abrir um menu: **Maior tabela**, **Maior texto** e **Tabela vazia** vão para a linha do lote que tem mais chance de quebrar um layout, avaliada nas primeiras 100 linhas de cada tabela, com o tamanho dela (**Tabela vazia** não mostra nenhum), ou mostram *Nenhum nos dados*; **Encontrar texto em uma linha...** vai para a primeira linha que contém o texto em qualquer valor, sem diferenciar maiúsculas de minúsculas; **Usar esta linha como dados de exemplo** salva a linha como `sample.json` na pasta do modelo, como uma versão, o que exige a permissão de que **Salvar** precisa. A observação sob o seletor, de que a tabela de uma linha está vazia, aparece apenas para a primeira linha vazia que o seletor sinaliza. Report Single tem a única linha.
- A pré-visualização, **Renderização de teste** e **Enviar um teste para mim** leem no máximo 100 linhas de cada tabela. Uma execução lê todas, de modo que um modelo lento em uma tabela longa pode passar na pré-visualização e ainda assim parar no limite de tempo da execução.

Se a tabela de uma origem não for encontrada, o editor lista um aviso e deixa essa origem de fora dos dados.
