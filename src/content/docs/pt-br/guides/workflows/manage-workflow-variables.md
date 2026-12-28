---
title: Gerenciar variáveis de fluxo de trabalho
description: Gerencie variáveis de fluxo de trabalho no PlaidCloud para armazenar e passar valores dinâmicos entre etapas e obter uma lógica de processamento de dados flexível.
sidebar:
  order: 14
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/manage-workflow-variables.md
---

O PlaidCloud permite variáveis tanto no escopo do projeto quanto no escopo do fluxo de trabalho. Isso permite definir variáveis para todo o projeto ou passar informações facilmente entre fluxos de trabalho. As variáveis de um fluxo de trabalho e seus valores ficam na guia **Variáveis** da janela dele: selecione o fluxo de trabalho na guia **Fluxos de trabalho** do projeto e escolha **Ações** → **Abrir fluxo de trabalho**. As de um projeto ficam na página **Variáveis** da [página inicial do projeto](/pt-br/guides/projects/project-home/#variáveis).



Na tabela de variáveis, você pode ver as variáveis, os valores atuais e editar os valores. Você também pode adicionar novas variáveis ou excluir as existentes.

## Variáveis que substituem uma variável de projeto

Uma variável de fluxo de trabalho com o mesmo nome de uma variável de projeto a substitui: as execuções do fluxo de trabalho usam o valor da variável do fluxo de trabalho. Na guia **Variáveis** do fluxo de trabalho, um ícone de ponto de exclamação marca cada uma dessas variáveis, e a dica de ferramenta dele, assim como a do cabeçalho da coluna do ícone, diz *Substitui a variável de projeto de mesmo nome*. Se você não puder ler as variáveis do projeto, a guia lista as variáveis do fluxo de trabalho sem os ícones.

## Variáveis na tela do fluxo de trabalho

Na tela do fluxo de trabalho, o botão **Variáveis** da barra de ferramentas, que mostra o número de variáveis como **Variáveis** seguido da contagem depois que o painel é aberto (em uma barra de ferramentas estreita, o botão é apenas um ícone), abre um painel **Variáveis** na parte inferior da tela. Ele lista juntas as variáveis do projeto e do fluxo de trabalho, por nome, com as colunas **Status**, **Escopo** (**Projeto** ou **Fluxo de trabalho**) e **Valor**. Uma variável de projeto que o fluxo de trabalho substitui mostra **Substituída** em **Status**. Digite em **Filtrar variáveis** para restringir a lista por nome ou valor e use os botões de atualizar e de fechar do painel para recarregá-lo ou dispensá-lo.

- **Adicionar variável** abre uma linha em que você escolhe o escopo **Fluxo de trabalho** ou **Projeto**, digita um nome (somente letras, números e sublinhados) e um valor e escolhe **Salvar**. Um nome que já existe nesse escopo é recusado.
- O lápis em uma linha edita o valor dela; o nome e o escopo permanecem como estão. O ícone de menos exclui a variável após uma confirmação. O primeiro dos três ícones da linha, **Copiar nome**, copia o nome da variável.
- Adicionar, editar e excluir uma variável de projeto exige acesso de gravação ao projeto, e uma variável de fluxo de trabalho exige acesso de gravação ao fluxo de trabalho. Essas ações ficam indisponíveis enquanto o fluxo de trabalho está bloqueado para edição; um projeto bloqueado só é recusado quando você salva.
- Sem permissão para ler as variáveis do projeto, o painel lista apenas as do fluxo de trabalho e informa isso.

O painel mostra apenas as definições salvas. Os valores definidos enquanto uma execução está em andamento, as variáveis internas como `{date}` e `{project}` e as variáveis `trigger_` não são listados.

## Variáveis internas

As configurações e expressões das etapas podem usar estas variáveis internas sem defini-las:

| Variável | Valor |
|---|---|
| `{project}`, `{model}` | Os IDs do projeto e do fluxo de trabalho em que a etapa é executada. |
| `{cloud}` | O nome do espaço de trabalho. |
| `{date}` | A hora UTC atual da execução em formato longo, como `Wednesday, 11 November 2026 10:30PM UTC +0`. |
| `{date_iso}` | O mesmo instante no formato ISO 8601, como `2026-11-12T22:49:56+00:00`. |

Use `{date_iso}` quando uma expressão precisar ler uma parte da data. Os 7 primeiros caracteres dão o mês (`2026-11`) e os 10 primeiros dão o dia (`2026-11-12`). `{date_iso}` funciona em todos os lugares em que `{date}` funciona, incluindo modelos de e-mail de notificação e as etapas Forecast, Parity e Solver.

## Variáveis nas configurações

Escreva o nome de uma variável entre chaves, como `{region}`, na maioria das configurações de texto das etapas, como nomes, caminhos e SQL, e a etapa usa o valor da variável quando é executada. A [etapa Solicitação REST](/pt-br/guides/workflows/rest-request-step/#substituição-de-variáveis) é diferente: ela usa a sua própria sintaxe `{{name}}`.

- Uma variável pode usar um formato comum, como `{entity:0>4}` para completar um número com zeros até quatro dígitos.
- Uma conversão, uma consulta de atributo ou índice, um campo aninhado ou uma largura ou precisão acima de 999 é recusada.
- `{{` e `}}` escrevem uma chave literal, então `{{region}}` escreve `{region}` como texto.
- Um `{}` sozinho é omitido.

As mesmas regras preenchem o nome que cada tabela recebe quando você divide uma tabela pela API.

Quando uma etapa que usa uma conexão lê uma variável em suas configurações, quem escolheu o valor da variável também precisa poder usar essa conexão. Consulte [Em nome de quem uma etapa usa uma conexão](/pt-br/guides/connections/create-connection/#em-nome-de-quem-uma-etapa-usa-uma-conexão).
