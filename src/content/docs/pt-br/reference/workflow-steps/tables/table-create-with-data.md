---
title: Table Create with Data (etapa)
description: Grave em uma etapa de fluxo de trabalho do PlaidCloud uma tabela pequena que você digita ou cola de uma planilha ou de texto CSV, sem arquivo para importar.
sidebar:
  order: 48
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/tables/table-create-with-data.md
---

## Descrição

A etapa **Tabela: Criar com dados** grava uma tabela a partir de linhas mantidas na própria etapa. Use-a para uma tabela pequena que não tem arquivo de origem, como uma lista de códigos, um conjunto de taxas ou um mapeamento. Cada execução substitui a tabela de destino, tanto as colunas quanto as linhas, e a cria se ela não existir.

A etapa comporta até 500 linhas e 96 KB de dados. Para uma tabela maior, use uma etapa [Importar CSV](/pt-br/reference/workflow-steps/import/import-csv/) ou [Importar Excel](/pt-br/reference/workflow-steps/import/import-excel/).

Qualquer pessoa que possa abrir a etapa pode ver os dados dela, portanto não coloque senhas nem dados pessoais nela.

## Destino

**Tabela de destino** é a tabela que a etapa grava. Ela deve ser uma tabela, não uma visão.

## Colunas

Cada linha em **Colunas** é uma coluna da tabela. Os botões acima da lista são **Adicionar uma coluna** e **Remover as colunas selecionadas e seus dados**. Toda coluna precisa de um **Nome da coluna** próprio, e nomes que diferem apenas em maiúsculas e minúsculas contam como o mesmo nome.

**Tipo de dados** define o que as células da coluna podem conter:

| Tipo de dados | O que inserir |
| --- | --- |
| Texto | Qualquer texto. |
| Numérico | Um número, como `-1234.56`, com até 28 dígitos antes do separador decimal. Ele é arredondado para 10 casas decimais. |
| Moeda | Um valor, como `-1234.56`, com até 14 dígitos antes do separador decimal. Ele é arredondado para 4 casas decimais. |
| Inteiro | Um número inteiro de -2147483648 a 2147483647. |
| Inteiro grande | Um número inteiro de -9223372036854775808 a 9223372036854775807. |
| Booleano | `true` ou `false`. |
| Data | Uma data, como `2026-12-31`. |
| Carimbo de data/hora | Uma data e hora, como `2026-12-31 17:30:00`. |

Uma célula vazia é gravada como nula.

## Dados

Preencha as linhas em **Dados**. Os botões acima delas são **Adicionar uma linha** e **Remover as linhas selecionadas**, e a contagem à direita mostra quantas das 500 linhas você já usou.

Uma célula que não corresponde ao tipo de dados da coluna é marcada, e a dica dela diz o que inserir.

## Colar linhas

1. Clique em **Colar…** acima das linhas.
2. Cole células copiadas de uma planilha ou texto CSV. As opções são definidas de acordo com o texto, e a visualização mostra o que vai para a etapa.
3. Altere uma opção se a visualização não for o que você espera.
4. Clique em **Aplicar**.

| Opção | O que ela faz |
| --- | --- |
| Contém cabeçalhos na primeira linha | Lê a primeira linha como nomes de colunas em vez de dados. |
| Detectar tipos de dados | Define o tipo de dados de cada coluna a partir dos dados colados. Uma coluna de códigos com zeros à esquerda, como `007`, permanece **Texto**. A opção começa marcada quando os dados colados definem as colunas e não pode ser usada com **Adicionar às linhas**. |
| Linhas existentes | **Substituir as linhas** mantém as colunas da etapa, **Adicionar às linhas** mantém as linhas dela também, e **Substituir as colunas e as linhas** recomeça a partir dos dados colados. Exibida quando a etapa tem colunas. |
| Delimitador | O que separa as células. Escolha **Nenhum (uma coluna)** quando cada linha for uma única célula. |
| Separador decimal | Se os números são escritos como 1,234.56 ou 1.234,56. |
| Formato de data | Se o dia ou o mês vem primeiro. Exibido quando uma data colada não começa com o ano, e necessário antes que você possa clicar em **Aplicar**. |

Quando a etapa já tem colunas, as células coladas vão para as colunas que os cabeçalhos delas nomeiam. Maiúsculas e minúsculas, espaços e pontuação não importam, então um cabeçalho *Cost Center* preenche uma coluna `cost_center`. Uma coluna colada cujo cabeçalho não corresponde a nenhuma é deixada de fora, e a janela a nomeia. Quando a colagem não tem cabeçalhos, ou nenhum deles nomeia uma coluna, as células entram por posição. Linhas em branco são deixadas de fora.

Símbolos de moeda, separadores de milhar e valores negativos entre parênteses são reconhecidos, então `(£1,234.50)` se torna -1234.50. As células que ainda não correspondem ao tipo de dados da coluna são marcadas na visualização e depois na etapa, para você corrigir.

## O que é verificado ao salvar

O salvamento é recusado até que a etapa tenha uma tabela de destino e pelo menos uma coluna, toda coluna tenha um nome próprio, nenhuma célula esteja marcada e os dados estejam dentro dos limites. A etapa verifica suas colunas e dados novamente a cada execução, antes de alterar a tabela de destino.

## Relacionados

- [Importar CSV](/pt-br/reference/workflow-steps/import/import-csv/)
- [Importar Excel](/pt-br/reference/workflow-steps/import/import-excel/)
- [Table Faker (etapa)](/pt-br/reference/workflow-steps/tables/table-faker/): preencha uma tabela com dados de teste gerados
