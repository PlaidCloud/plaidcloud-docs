---
title: Etapa Executar fluxo de trabalho
description: Execute um fluxo de trabalho existente a partir de uma etapa de fluxo de trabalho do PlaidCloud para encadear execuções e montar pipelines de processamento com vários fluxos de trabalho.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/workflow-control/run-workflow.md
---

## Descrição

Aciona outro fluxo de trabalho como parte da execução do fluxo de trabalho atual. Use esta etapa para encadear fluxos de trabalho quando um processo depende logicamente de outro — por exemplo, um fluxo de trabalho de "fechamento do mês" que chama um fluxo de trabalho "carregar valores realizados", depois um fluxo de trabalho "executar alocações" e, por fim, um fluxo de trabalho "publicar painéis".

O fluxo de trabalho chamado pode estar no mesmo projeto ou em outro. A etapa espera o fim do fluxo de trabalho chamado, de modo que as etapas seguintes só são executadas depois disso.

O fluxo de trabalho chamado pode usar os valores com que a execução do chamador foi iniciada, como as respostas dadas no App Runner, para qualquer variável que nem ele nem o projeto dele definam. Suas próprias variáveis de fluxo de trabalho e de projeto têm prioridade.



## Fluxo de trabalho a executar


Primeiro, selecione o projeto que contém o fluxo de trabalho a ser executado no menu suspenso **Projeto**.



Em seguida, selecione o fluxo de trabalho a ser executado no menu suspenso **Modelo**.



## Variáveis retornadas

**Variáveis retornadas** devolve variáveis do fluxo de trabalho chamado ao fluxo de trabalho chamador, para as etapas posteriores a esta. Adicione uma linha em **Variáveis** para cada uma: a variável do fluxo de trabalho chamado em **Variável** e a variável do fluxo de trabalho chamador em **Na variável**. Deixe **Na variável** vazio para usar o mesmo nome.

O valor é o que a variável tem quando o fluxo de trabalho chamado termina. Ele é definido assim que esse fluxo de trabalho termina com um resultado de concluído ou de aviso; um fluxo de trabalho que falha ou é interrompido não devolve nada. A variável do fluxo de trabalho chamador é definida da mesma forma que uma etapa [Set Workflow Variable](/pt-br/reference/workflow-steps/workflow-control/set-workflow-variable/) nele a definiria e, dentro da invocação de uma [macro](/pt-br/guides/workflows/create-a-macro/), é definida somente para aquela execução.

- Uma **Variável** que o fluxo de trabalho chamado não define é ignorada, e a etapa emite um aviso.
- Uma variável salva não é sobrescrita com um valor vazio: quando a variável do fluxo de trabalho chamado não tem valor, a variável do fluxo de trabalho chamador permanece como estava, e a etapa emite um aviso.
- Uma variável para a qual a execução foi iniciada com um valor próprio, como uma resposta dada no App Runner, mantém esse valor nas etapas posteriores a esta, e a etapa emite um aviso.
- Uma linha sem **Variável** interrompe a etapa antes de o fluxo de trabalho chamado ser executado: *Every Returned Variables entry needs a variable.*

## Exemplos

Ainda não há exemplos...
