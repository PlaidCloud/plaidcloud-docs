---
title: Passo Table Create with Data
description: Escreva, num passo de fluxo de trabalho do PlaidCloud, uma tabela pequena que digita ou cola a partir de uma folha de cálculo ou de texto CSV, sem ficheiro para importar.
sidebar:
  order: 48
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/tables/table-create-with-data.md
---

## Descrição

O passo **Tabela: Criar com dados** escreve uma tabela a partir de linhas guardadas no próprio passo. Utilize-o para uma tabela pequena sem ficheiro de origem, como uma lista de códigos, um conjunto de taxas ou um mapeamento. Cada execução substitui a tabela de destino, tanto as colunas como as linhas, e cria-a se não existir.

O passo comporta até 500 linhas e 96 KB de dados. Para uma tabela maior, utilize um passo [Importar CSV](/pt-pt/reference/workflow-steps/import/import-csv/) ou [Importar Excel](/pt-pt/reference/workflow-steps/import/import-excel/).

Qualquer pessoa que possa abrir o passo consegue ver os respetivos dados, pelo que não deve colocar nele palavras-passe nem dados pessoais.

## Destino

**Tabela de destino** é a tabela que o passo escreve. Tem de ser uma tabela, não uma vista.

## Colunas

Cada linha em **Colunas** é uma coluna da tabela. Os botões acima da lista são **Adicionar uma coluna** e **Remover as colunas selecionadas e os respetivos dados**. Cada coluna precisa de um **Nome da coluna** próprio, e os nomes que diferem apenas na capitalização contam como o mesmo nome.

O **Tipo de dados** determina o que as células da coluna podem conter:

| Tipo de dados | O que introduzir |
| --- | --- |
| Texto | Qualquer texto. |
| Numérico | Um número, como `-1234.56`, com até 28 dígitos antes do separador decimal. É arredondado a 10 casas decimais. |
| Moeda | Um montante, como `-1234.56`, com até 14 dígitos antes do separador decimal. É arredondado a 4 casas decimais. |
| Inteiro | Um número inteiro de -2147483648 a 2147483647. |
| Inteiro grande | Um número inteiro de -9223372036854775808 a 9223372036854775807. |
| Booleano | `true` ou `false`. |
| Data | Uma data, como `2026-12-31`. |
| Carimbo de data/hora | Uma data e hora, como `2026-12-31 17:30:00`. |

Uma célula vazia é escrita como nula.

## Dados

Preencha as linhas em **Dados**. Os botões acima delas são **Adicionar uma linha** e **Remover as linhas selecionadas**, e a contagem à direita mostra quantas das 500 linhas já utilizou.

Uma célula que não corresponde ao tipo de dados da respetiva coluna fica marcada, e a sua descrição indica o que introduzir.

## Colar linhas

1. Clique em **Colar…** acima das linhas.
2. Cole células copiadas de uma folha de cálculo, ou texto CSV. As opções são definidas de acordo com o texto, e a pré-visualização mostra o que vai para o passo.
3. Altere uma opção se a pré-visualização não for a esperada.
4. Clique em **Aplicar**.

| Opção | O que faz |
| --- | --- |
| Contém cabeçalhos na primeira linha | Lê a primeira linha como nomes de colunas em vez de dados. |
| Detetar tipos de dados | Define o tipo de dados de cada coluna a partir dos dados colados. Uma coluna de códigos com zeros à esquerda, como `007`, mantém-se **Texto**. A opção começa marcada quando os dados colados definem as colunas, e não pode ser utilizada com **Adicionar às linhas**. |
| Linhas existentes | **Substituir as linhas** mantém as colunas do passo, **Adicionar às linhas** mantém também as suas linhas, e **Substituir as colunas e as linhas** recomeça a partir dos dados colados. É apresentada quando o passo tem colunas. |
| Delimitador | O que separa as células. Escolha **Nenhum (uma coluna)** quando cada linha é uma única célula. |
| Separador decimal | Se os números são escritos 1,234.56 ou 1.234,56. |
| Formato de data | Se o dia ou o mês vem primeiro. É apresentado quando uma data colada não começa pelo ano, e é necessário antes de poder clicar em **Aplicar**. |

Quando o passo já tem colunas, as células coladas vão para as colunas que os respetivos cabeçalhos indicam. A capitalização, os espaços e a pontuação não importam, pelo que um cabeçalho *Cost Center* preenche uma coluna `cost_center`. Uma coluna colada cujo cabeçalho não corresponde a nenhuma é deixada de fora, e a janela indica o seu nome. Quando a colagem não tem cabeçalhos, ou nenhum deles indica uma coluna, as células entram por posição. As linhas em branco são deixadas de fora.

Os símbolos de moeda, os separadores de milhares e os montantes negativos entre parênteses são compreendidos, pelo que `(£1,234.50)` passa a -1234.50. As células que, ainda assim, não correspondem ao tipo de dados da respetiva coluna ficam marcadas na pré-visualização e depois no passo, para que as corrija.

## O que é verificado ao guardar

A gravação é recusada enquanto o passo não tiver uma tabela de destino e pelo menos uma coluna, enquanto alguma coluna não tiver um nome próprio, enquanto houver uma célula marcada e enquanto os dados não estiverem dentro dos limites. O passo verifica as respetivas colunas e dados novamente em cada execução, antes de alterar a tabela de destino.

## Ver também

- [Importar CSV](/pt-pt/reference/workflow-steps/import/import-csv/)
- [Importar Excel](/pt-pt/reference/workflow-steps/import/import-excel/)
- [Passo Table Faker](/pt-pt/reference/workflow-steps/tables/table-faker/): preencher uma tabela com dados de teste gerados
