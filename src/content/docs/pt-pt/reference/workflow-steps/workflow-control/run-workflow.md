---
title: Executar fluxo de trabalho
description: Execute um fluxo de trabalho existente a partir de um passo de fluxo de trabalho do PlaidCloud para encadear execuções de fluxos de trabalho e criar pipelines de processamento com vários fluxos de trabalho.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/workflow-control/run-workflow.md
---

## Descrição

Aciona outro fluxo de trabalho como parte da execução do fluxo de trabalho atual. Utilize-o para encadear fluxos de trabalho quando um processo depende logicamente de outro — por exemplo, um fluxo de trabalho de «fecho do mês» que chama um fluxo de trabalho «carregar valores reais», depois um fluxo de trabalho «executar alocações» e, por fim, um fluxo de trabalho «publicar painéis de controlo».

O fluxo de trabalho chamado é executado de forma independente — pode estar no mesmo projeto ou num diferente. Por predefinição, o fluxo de trabalho chamador continua sem esperar; ative a opção **Wait until processing completes** se os passos seguintes do chamador dependerem da conclusão do fluxo de trabalho chamado.

O fluxo de trabalho chamado pode usar os valores com que a execução do chamador foi iniciada, como as respostas dadas no App Runner, para qualquer variável que nem ele nem o seu projeto definam. As suas próprias variáveis de fluxo de trabalho e de projeto têm prioridade.



## Fluxo de trabalho a executar


Em primeiro lugar, selecione o projeto que contém o fluxo de trabalho a executar no menu pendente **Projeto**.



Em seguida, selecione o fluxo de trabalho em causa no menu pendente **Fluxo de trabalho**.



Existe ainda a opção **Wait until processing completes before continuing.** Ao selecionar esta caixa de verificação, a execução do fluxo de trabalho atual fica em espera até que o fluxo de trabalho chamado conclua a sua execução. Por predefinição, esta opção está desativada, o que significa que o fluxo de trabalho atual, onde esta transformação se encontra, continua a ser processado em paralelo com o fluxo de trabalho chamado.







## Variáveis devolvidas

**Variáveis devolvidas** devolve variáveis do fluxo de trabalho chamado ao fluxo de trabalho chamador, para os passos seguintes a este. Adicione uma linha a **Variáveis** por cada uma: a variável do fluxo de trabalho chamado em **Variável** e a variável do fluxo de trabalho chamador em **Na variável**. Deixe **Na variável** vazio para usar o mesmo nome.

O valor é o que a variável tem quando o fluxo de trabalho chamado termina. É definido quando esse fluxo de trabalho termina com um resultado de concluído ou de aviso; um fluxo de trabalho que falha ou é parado não devolve nada. A variável do fluxo de trabalho chamador é definida como a definiria um passo Variable nesse fluxo de trabalho e, dentro de uma invocação de [macro](/pt-pt/guides/workflows/create-a-macro/), é definida apenas para essa execução.

- Uma **Variável** que o fluxo de trabalho chamado não define é ignorada e o passo emite um aviso.
- Uma variável guardada não é substituída por um valor vazio: quando a variável do fluxo de trabalho chamado não tem nenhum, a variável do fluxo de trabalho chamador fica como estava e o passo emite um aviso.
- Uma variável para a qual a execução foi iniciada com um valor próprio, como uma resposta dada no App Runner, mantém esse valor nos passos seguintes a este, e o passo emite um aviso.
- Uma linha sem **Variável** pára o passo antes de o fluxo de trabalho chamado ser executado: *Every Returned Variables entry needs a variable.*

## Exemplos

Ainda não existem exemplos...
