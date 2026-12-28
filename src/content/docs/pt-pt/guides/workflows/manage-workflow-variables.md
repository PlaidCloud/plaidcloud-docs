---
title: Gerir variáveis de fluxo de trabalho
description: Faça a gestão das variáveis de fluxo de trabalho no PlaidCloud para armazenar e transmitir valores dinâmicos entre passos, obtendo uma lógica de processamento de dados flexível.
sidebar:
  order: 14
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/manage-workflow-variables.md
---

O PlaidCloud permite variáveis tanto no âmbito do projeto como no âmbito do fluxo de trabalho. Isto permite definir variáveis para todo o projeto ou transmitir facilmente informação entre fluxos de trabalho. As variáveis de um fluxo de trabalho e os respetivos valores encontram-se no separador **Variáveis** da respetiva janela: selecione o fluxo de trabalho no separador **Fluxos de trabalho** do projeto e escolha **Ações** → **Abrir fluxo de trabalho**. As de um projeto encontram-se na página **Variáveis** da [página inicial do projeto](/pt-pt/guides/projects/project-home/#variáveis).



A partir da tabela de variáveis pode ver as variáveis, os valores atuais e editar os valores. Também pode adicionar novas variáveis ou eliminar as existentes.

## Variáveis que substituem uma variável de projeto

Uma variável de fluxo de trabalho com o mesmo nome de uma variável de projeto substitui-a: as execuções do fluxo de trabalho utilizam o valor da variável do fluxo de trabalho. No separador **Variáveis** do fluxo de trabalho, um ícone de ponto de exclamação assinala cada uma dessas variáveis, e a respetiva dica, tal como a do cabeçalho da coluna do ícone, indica *Substitui a variável de projeto com o mesmo nome*. Se não puder ler as variáveis do projeto, o separador lista as variáveis do fluxo de trabalho sem os ícones.

## Variáveis na área de desenho do fluxo de trabalho

Na área de desenho do fluxo de trabalho, o botão **Variáveis** da barra de ferramentas, que mostra o número de variáveis como **Variáveis** seguido da contagem depois de o painel ter sido aberto (numa barra de ferramentas estreita, o botão é apenas um ícone), abre um painel **Variáveis** ao longo da parte inferior da área de desenho. Lista em conjunto as variáveis do projeto e do fluxo de trabalho, por nome, com as colunas **Estado**, **Âmbito** (**Projeto** ou **Fluxo de trabalho**) e **Valor**. Uma variável de projeto que o fluxo de trabalho substitui mostra **Substituído** em **Estado**. Escreva em **Filtrar variáveis** para restringir a lista por nome ou valor, e utilize os botões de atualizar e fechar do painel para a recarregar ou dispensar.

- **Adicionar variável** abre uma linha onde escolhe o âmbito **Fluxo de trabalho** ou **Projeto**, escreve um nome (apenas letras, números e carateres de sublinhado) e um valor, e escolhe **Guardar**. Um nome que já existe nesse âmbito é recusado.
- O lápis numa linha edita o seu valor; o nome e o âmbito mantêm-se. O ícone de menos elimina a variável após uma confirmação. O primeiro dos três ícones da linha, **Copiar nome**, copia o nome da variável.
- Adicionar, editar e eliminar uma variável de projeto exige acesso de escrita ao projeto, e uma variável de fluxo de trabalho exige acesso de escrita ao fluxo de trabalho. Estas ações não estão disponíveis enquanto o fluxo de trabalho está bloqueado para edição; um projeto bloqueado só é recusado quando guarda.
- Sem permissão para ler as variáveis do projeto, o painel lista apenas as do fluxo de trabalho e indica-o.

O painel mostra apenas as definições guardadas. Os valores definidos durante uma execução, as variáveis incorporadas como `{date}` e `{project}` e as variáveis `trigger_` não são listados.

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
