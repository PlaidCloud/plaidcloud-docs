---
title: Entregar documentos
description: Envie por correio eletrónico os documentos que uma tabela indica, ou copie-os para uma conta de documentos, uma só vez cada, com um registo de todas as entregas e falhas.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/deliver-documents.md
---

## Descrição

**Exportar: Entregar documentos** envia os documentos indicados numa tabela: por correio eletrónico, como anexo, ou como cópia para uma pasta de uma conta de documentos. Cada documento vai uma só vez para cada destino. Execute o passo as vezes que quiser: um documento já entregue a um destino não é enviado novamente para lá, e um que falhou é tentado de novo na execução seguinte.

## Configuração

O separador **Definições** tem quatro secções.

- **O que fazer** — a **Ação**: **Entregar documentos** ou **Resolver documentos em dúvida**.
- **Documentos** — a **Tabela** que indica os documentos, uma linha por entrega. **▸ Nomes das colunas (só se forem diferentes)** abre um campo para cada coluna, para uma tabela cujas colunas têm outros nomes.
- **Correio eletrónico** — o **Assunto** (*PlaidCloud document* quando fica em branco) e a **Mensagem** (o assunto quando fica em branco) de cada mensagem. Ambos podem usar variáveis.
- **Saída** — a **Tabela de resultados**, com uma linha por cada linha da tabela: `key`, `document_account`, `document_path`, `channel`, `target`, `status`, `attempts`, `last_error` e `delivered_at`.

### As colunas da tabela

| Coluna | Contém |
|---|---|
| `document_account` | A conta de documentos em que o documento se encontra. `project-default` representa a conta de documentos predefinida do projeto, que o passo procura uma única vez. |
| `document_path` | O caminho do documento nessa conta. |
| `channel` | `email` ou `account`. Em branco equivale a `email`. |
| `target` | Em `email`, o endereço para onde enviar. Em `account`, a conta de documentos para onde copiar. |
| `target_path` | Em `account`, a pasta na conta de destino. Uma linha sem pasta entrega na pasta de topo da conta, e o aviso do passo indica a conta. |
| Chave | Opcional: a chave própria da entrega, a partir da coluna que indicar em **Coluna da chave** em **▸ Nomes das colunas (só se forem diferentes)**. Ao entregar, nenhuma coluna é lida como chave, a menos que a indique aí, e o campo mostra *(nenhum)* até lá. Ao resolver, mostra `key`, a coluna lida a menos que indique outra. |

Para entregar numa conta de documentos, é necessário ter acesso de escrita a essa conta.

## Cada documento uma só vez

Cada entrega tem uma chave. A menos que indique uma **Coluna da chave**, ou para uma linha sem valor nela, a chave resulta do projeto, do documento, do respetivo conteúdo, do canal e do destino, pelo que um documento alterado é uma nova entrega e um inalterado nunca é enviado novamente para o mesmo destino. Quando indica uma **Coluna da chave** e uma linha tem um valor nela, a chave é esse valor com o projeto, o canal e o destino, pelo que o conteúdo não importa: uma linha cuja chave e destino já foram entregues não é enviada novamente, mesmo para outro documento, e um aviso indica o documento que foi entregue.

Cada linha recebe um `status` na tabela de resultados:

- `delivered` — enviado nesta execução.
- `kept` — já entregue por uma execução anterior, pelo que não é enviado novamente.
- `failed` — o envio falhou. `last_error` indica o motivo, e a execução seguinte tenta novamente. Quando alguma entrega falha, o passo termina com um erro que as conta, para que a política de repetição do passo o execute de novo; executá-lo novamente nunca envia um documento já entregue uma segunda vez.
- `not_found` — não existe nenhum ficheiro no caminho do documento, com um aviso que o indica.
- `sending` — em dúvida (veja abaixo).

### Linhas que o passo não pode utilizar

Uma linha sem conta de documentos, caminho ou destino, com um canal diferente de `email` ou `account`, com uma chave demasiado longa, com uma conta de documentos `project-default` quando o projeto não tem nenhuma que possa utilizar ou, em `account`, com uma coluna de pasta que indicou e que a tabela não tem, é marcada como `failed`, e o passo indica as primeiras linhas desse tipo e conta as restantes: no seu aviso, ou no seu erro quando uma entrega também falhou. Executar o passo novamente não as altera; corrija a tabela.

## Entregas em dúvida

Uma entrega é registada como `sending` antes de ser enviada. Uma execução que pára entre o envio de um documento e o registo do resultado deixa-a em `sending`, porque a PlaidCloud não consegue saber se foi enviada. Uma entrega em dúvida nunca volta a ser enviada por si própria: o passo avisa em cada execução até a resolver, indicando as primeiras chaves retidas e contando as restantes.

Para resolver, verifique se o documento chegou e, depois, execute o passo com **Resolver documentos em dúvida** sobre uma tabela com duas colunas, com os nomes abaixo, a menos que indique outros em **Coluna da chave** e **Coluna do estado** em **▸ Nomes das colunas (só se forem diferentes)**:

- `key` — a chave da entrega, da tabela de resultados ou do aviso.
- `status` — `delivered` se chegou, ou `failed` para a enviar novamente na execução de entrega seguinte.

Só é alterada uma entrega que ainda esteja em `sending`, neste projeto. Uma chave que não é encontrada, ou uma entrega noutro estado, fica como está, com um aviso, e uma linha sem chave, ou com um estado diferente de `delivered` ou `failed`, é marcada como `failed` com um aviso.

## Modo de lançamento

O passo segue o [modo de lançamento](/pt-pt/guides/workflows/run-a-workflow/#escolher-um-modo-de-lançamento) da execução:

- **Real** entrega ou resolve.
- **Simular** não envia nem regista nada. Uma entrega que seria feita surge como `would_deliver`, e o passo termina com o aviso *Simulate: nothing was sent.* (ou *Simulate: nothing was settled.*).
- **Desligado** ignora o passo.

## Tabelas em falta

Uma **Tabela** que não existe, ou que não tem colunas nem linhas, não é um erro: o passo termina com um aviso e não entrega nada. Uma tabela que não tenha uma coluna de que a ação precisa termina o passo com um erro que indica a coluna. Uma coluna de chave ou de canal que indicou e que a tabela não tem termina o passo com um aviso, e nada é entregue.

## Relacionado

- [Numerar documentos](/pt-pt/reference/workflow-steps/export/number-documents/) — atribua a cada documento o seu número a partir de uma série sem lacunas.
- [Notify Via Email](/pt-pt/reference/workflow-steps/notifications/notify-via-email/) (passo) — envie um e-mail a partir de um fluxo de trabalho, com anexos.
- [Escolher um modo de lançamento](/pt-pt/guides/workflows/run-a-workflow/#escolher-um-modo-de-lançamento)
- [Passos de exportação](/pt-pt/reference/workflow-steps/export/)
