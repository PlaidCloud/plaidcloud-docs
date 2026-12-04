---
title: Gerir variáveis de fluxo de trabalho
description: Faça a gestão das variáveis de fluxo de trabalho no PlaidCloud para armazenar e transmitir valores dinâmicos entre passos, obtendo uma lógica de processamento de dados flexível.
sidebar:
  order: 14
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/manage-workflow-variables.md
---

O PlaidCloud permite variáveis tanto no âmbito do projeto como no âmbito do fluxo de trabalho. Isto permite definir variáveis para todo o projeto ou transmitir facilmente informação entre fluxos de trabalho. As variáveis e os valores são visualizados ao clicar no ícone de variáveis na hierarquia de **Fluxos de trabalho**.



A partir da tabela de variáveis pode ver as variáveis, os valores atuais e editar os valores. Também pode adicionar novas variáveis ou eliminar as existentes.

## Variáveis incorporadas

As definições e as expressões dos passos podem usar estas variáveis incorporadas sem as definir:

| Variável | Valor |
|---|---|
| `{project}`, `{model}` | Os IDs do projeto e do fluxo de trabalho em que o passo é executado. |
| `{cloud}` | O nome da área de trabalho. |
| `{date}` | A hora UTC atual da execução em formato extenso, como `Wednesday, 11 November 2026 10:30PM UTC +0`. |
| `{date_iso}` | O mesmo momento em ISO 8601, como `2026-11-12T22:49:56+00:00`. |

Use `{date_iso}` quando uma expressão precisar de ler parte da data. Os primeiros 7 carateres dão o mês (`2026-11`) e os primeiros 10 dão o dia (`2026-11-12`). `{date_iso}` funciona em todos os locais onde `{date}` funciona, incluindo os modelos de correio eletrónico de notificação e os passos Forecast, Parity e Solver.

## Variáveis nas definições

Escreva o nome de uma variável entre chavetas, como `{region}`, na maioria das definições de texto dos passos, como nomes, caminhos e SQL, e o passo utiliza o valor da variável quando é executado. O [passo Pedido REST](/pt-pt/guides/workflows/rest-request-step/#substituição-de-variáveis) é diferente: utiliza a sua própria sintaxe `{{name}}`.

- Uma variável pode utilizar um formato comum, como `{entity:0>4}` para preencher um número com zeros até quatro dígitos.
- Uma conversão, uma consulta de atributo ou de índice, um campo aninhado, ou uma largura ou precisão acima de 999 é recusada.
- `{{` e `}}` escrevem uma chaveta literal, pelo que `{{region}}` escreve `{region}` como texto.
- Um `{}` isolado é omitido.

As mesmas regras preenchem o nome que cada tabela recebe quando divide uma tabela através da API.

Quando um passo que utiliza uma ligação lê uma variável nas suas definições, quem escolheu o valor da variável também tem de poder utilizar essa ligação. Consulte [Em nome de quem um passo utiliza uma ligação](/pt-pt/guides/connections/create-connection/#em-nome-de-quem-um-passo-utiliza-uma-ligação).
