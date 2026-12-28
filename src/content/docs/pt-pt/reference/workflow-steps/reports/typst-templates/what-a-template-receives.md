---
title: What a Template Receives
description: Os dados que um passo Report Single ou Reports Batch entrega a um modelo Typst — origens, variáveis, constantes e a linha do lote — e como o seletor de linhas do editor os mostra.
sidebar:
  order: 4
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/what-a-template-receives.md
---

Um modelo começa com um dicionário, `data`, que o passo constrói para cada relatório. Importe-o com o resto da biblioteca:

```typ
#import "/plaid/v1/lib.typ": *
```

## O que contém `data`

`data` contém, por nome:

| O quê | De onde vem | A sua forma em `data` |
|---|---|---|
| Uma origem de tabela | Uma origem definida como **Vários registos (tabela)** | Uma matriz com um dicionário por linha, todas as linhas. |
| Uma origem de registo | Uma origem definida como **Registo único** | Um dicionário: a primeira linha, ou um vazio quando a origem não tem linhas. |
| Variáveis | As variáveis do fluxo de trabalho e do projeto, tal como a execução as resolve | Uma entrada cada, pelo nome da variável. |
| Constantes | **Constantes do relatório (valores fixos)** em Report Single | Uma entrada cada, convertida para o **Tipo de dados** escolhido, como **Texto**, **Numérico** ou **Inteiro**, ou para uma lista separada por vírgulas. |
| Linha do lote | Reports Batch: a linha que está a ser gerada, pelos nomes das suas colunas | Uma entrada por cada coluna da linha. |

Quando dois destes partilham um nome, uma constante ou uma coluna do lote prevalece sobre uma origem de registo, uma origem de registo sobre uma origem de tabela, e qualquer origem sobre uma variável. O modelo lê uma origem pelo nome que lhe deu no passo; as regras para esses nomes estão em [What's Checked When You Save](/pt-pt/reference/workflow-steps/reports/report-single/#o-que-é-verificado-ao-guardar).

## Ler um campo

Escreva `data.at("name", default: "")` para um campo que possa estar em falta. Escrever `data.name` para um campo que não existe interrompe a geração, e o editor explica *The data has no field "name"* com a grafia a verificar. Uma origem de registo sem linhas é lida como um dicionário vazio, pelo que os seus campos ficam em branco com `default:`.

```typ
#let customer = data.at("customer", default: (:))
#customer.at("name", default: "")

#for line in table-rows(data.at("lines", default: ())) [
  #line.at("description", default: "") — #money(line.at("amount", default: none), currency: "$") \
]
```

`table-rows` devolve as linhas de uma origem de tabela que possam formar uma linha de tabela, e uma matriz vazia para qualquer outra coisa, pelo que um modelo a pode aplicar a qualquer valor.

Um nulo na origem é lido como `none`. Os números e as datas podem chegar ao modelo como texto, pelo que deve formatá-los com `number`, `money`, `percent` e `date`, que leem texto numérico e `YYYY-MM-DD` como leem números e datas. Um valor que não consigam ler é mostrado como foi indicado, com um aviso.

## Um relatório por cada linha do lote

Um passo Reports Batch gera um PDF por cada linha da sua **Tabela de origem do lote**. Dentro desse PDF, as colunas da linha são campos de nível superior de `data`, ao lado das variáveis e das origens. Os mesmos valores preenchem `{column}` em **Nome do ficheiro de destino** e **Diretório de destino**, pelo que um nome como `statement_{customer_id}` escreve um ficheiro por cada linha. Em Report Single, as constantes preenchem-nos da mesma forma.

O passo lê as origens de novo para cada linha, com os valores da linha disponíveis para a cláusula where de cada origem, pelo que uma origem pode selecionar as linhas do seu próprio cliente.

## O painel Campos e o seletor de linhas

O editor constrói `data` a partir das definições do passo tal como estão no formulário, guardadas ou não.

- **Campos** lista cada origem com as colunas da sua primeira linha e um valor de exemplo, assinalada *(table)* ou *(record)*, e depois **Variáveis** e **Constantes**. O grupo **Constantes** mostra as colunas da linha do lote em Reports Batch. Clique numa coluna para inserir o código que a lê: dentro de um ciclo, a variável de linha do ciclo.
- O seletor de linhas em **Pré-visualização** move-se entre as linhas do lote com os botões de linha anterior e de linha seguinte. O botão entre eles indica *Row 3 of 120*, e os dois primeiros valores de texto da linha aparecem a seu lado. Selecione-o para abrir um menu: **Tabela mais longa**, **Texto mais longo** e **Tabela vazia** saltam para a linha do lote que mais provavelmente quebra uma disposição, avaliada nas primeiras 100 linhas de cada tabela, com o seu tamanho (**Tabela vazia** não mostra nenhum), ou indicam *Nenhum nos dados*; **Localizar texto numa linha...** salta para a primeira linha que contenha o texto em qualquer valor, ignorando maiúsculas e minúsculas; **Usar esta linha como dados de exemplo** guarda a linha como `sample.json` na pasta do modelo, como uma só versão, o que exige a permissão que **Guardar** exige. A nota por baixo do seletor, de que a tabela de uma linha está vazia, só aparece para a primeira linha vazia que o seletor assinala. Report Single tem uma só linha.
- A pré-visualização, **Processamento de teste** e **Enviar-me um teste** leem no máximo 100 linhas de cada tabela. Uma execução lê-as todas, pelo que um modelo que seja lento numa tabela longa pode passar a pré-visualização e ainda assim parar no limite de tempo da execução.

Se a tabela de uma origem não for encontrada, o editor lista um aviso e deixa essa origem fora dos dados.
