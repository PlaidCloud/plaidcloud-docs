---
title: Entregar documentos
description: Envie por e-mail os documentos que uma tabela nomeia, ou copie-os para uma conta de documentos, cada um uma vez, com um registro de cada entrega e de cada falha.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/deliver-documents.md
---

## Descrição

**Exportar: Entregar documentos** envia os documentos nomeados em uma tabela: por e-mail, como anexo, ou como uma cópia em uma pasta de uma conta de documentos. Cada documento vai para cada destino uma vez. Execute a etapa quantas vezes quiser: um documento já entregue a um destino não é enviado para lá novamente, e um que falhou é tentado de novo na próxima execução.

## Configuração

A guia **Configurações** tem quatro seções.

- **O que fazer** — a **Ação**: **Entregar documentos** ou **Resolver documentos em dúvida**.
- **Documentos** — a **Tabela** que nomeia os documentos, uma linha por entrega. **▸ Nomes das colunas (somente se forem diferentes)** abre um campo para cada coluna, para uma tabela cujas colunas têm outros nomes.
- **E-mail** — o **Assunto** (*PlaidCloud document* quando deixado em branco) e a **Mensagem** (o assunto quando deixada em branco) de cada e-mail. Ambos podem usar variáveis.
- **Saída** — a **Tabela de resultado**, com uma linha para cada linha da tabela: `key`, `document_account`, `document_path`, `channel`, `target`, `status`, `attempts`, `last_error` e `delivered_at`.

### As colunas da tabela

| Coluna | Contém |
|---|---|
| `document_account` | A conta de documentos em que o documento está. `project-default` representa a conta de documentos padrão do projeto, que a etapa procura uma vez. |
| `document_path` | O caminho do documento nessa conta. |
| `channel` | `email` ou `account`. Em branco, é `email`. |
| `target` | Para `email`, o endereço para o qual enviar. Para `account`, a conta de documentos para a qual copiar. |
| `target_path` | Para `account`, a pasta na conta de destino. Uma linha sem pasta entrega na pasta de nível superior da conta, e o aviso da etapa nomeia a conta. |
| Chave | Opcional: a chave própria da entrega, da coluna que você nomeia em **Coluna de chave** em **▸ Nomes das colunas (somente se forem diferentes)**. Ao entregar, nenhuma coluna é lida como chave a menos que você a nomeie ali, e o campo mostra *(nenhum)* até então. Ao resolver, ele mostra `key`, a coluna lida a menos que você nomeie outra. |

Para entregar em uma conta de documentos, você precisa de acesso de gravação a ela.

## Cada documento uma vez

Toda entrega tem uma chave. A menos que você nomeie uma **Coluna de chave**, ou para uma linha sem valor nela, a chave vem do projeto, do documento, do conteúdo dele, do canal e do destino, então um documento alterado é uma nova entrega e um inalterado nunca é enviado de novo ao mesmo destino. Quando você nomeia uma **Coluna de chave** e uma linha tem um valor nela, a chave é esse valor com o projeto, o canal e o destino, então o conteúdo não importa: uma linha cuja chave e destino já foram entregues não é enviada de novo, mesmo para outro documento, e um aviso nomeia o documento que foi entregue.

Cada linha recebe um `status` na tabela de resultado:

- `delivered` — enviado nesta execução.
- `kept` — já entregue por uma execução anterior, então não é enviado de novo.
- `failed` — o envio falhou. `last_error` diz por quê, e a próxima execução tenta de novo. Quando qualquer entrega falha, a etapa termina com um erro que as conta, de modo que a política de nova tentativa da etapa a executa novamente; executá-la de novo nunca envia um documento entregue uma segunda vez.
- `not_found` — não há arquivo no caminho do documento, com um aviso que o nomeia.
- `sending` — em dúvida (veja abaixo).

### Linhas que a etapa não consegue usar

Uma linha sem conta de documentos, caminho ou destino, com um canal diferente de `email` ou `account`, com uma chave longa demais, com uma conta de documentos `project-default` quando o projeto não tem nenhuma que você possa usar ou, para `account`, com uma coluna de pasta que você nomeou e que a tabela não tem é marcada como `failed`, e a etapa nomeia as primeiras dessas linhas e conta o restante: no aviso dela, ou no erro dela quando uma entrega também falhou. Executar a etapa de novo não as altera; corrija a tabela.

## Entregas em dúvida

Uma entrega é registrada como `sending` antes de ser enviada. Uma execução que para entre o envio de um documento e o registro do resultado o deixa como `sending`, porque o PlaidCloud não consegue saber se ele foi. Uma entrega em dúvida nunca é enviada de novo por conta própria: a etapa avisa a cada execução até que você a resolva, nomeando as primeiras chaves retidas e contando o restante.

Para resolver, verifique se o documento chegou e execute a etapa com **Resolver documentos em dúvida** em uma tabela com duas colunas, com os nomes abaixo, a menos que você indique outros em **Coluna de chave** e **Coluna do status** em **▸ Nomes das colunas (somente se forem diferentes)**:

- `key` — a chave da entrega, da tabela de resultado ou do aviso.
- `status` — `delivered` se chegou, ou `failed` para enviar de novo na próxima execução de entrega.

Somente uma entrega que ainda está como `sending`, neste projeto, é alterada. Uma chave que não é encontrada, ou uma entrega em outro estado, fica como está, com um aviso, e uma linha sem chave, ou com um status diferente de `delivered` ou `failed`, é marcada como `failed` com um aviso.

## Modo de lançamento

A etapa segue o [modo de lançamento](/pt-br/guides/workflows/run-a-workflow/#escolher-um-modo-de-lançamento) da execução:

- **Ao vivo** entrega ou resolve.
- **Simular** não envia nem registra nada. Uma entrega que seria feita aparece como `would_deliver`, e a etapa termina com o aviso *Simulate: nothing was sent.* (ou *Simulate: nothing was settled.*).
- **Desativado** ignora a etapa.

## Tabelas ausentes

Uma **Tabela** que não existe, ou que não tem colunas nem linhas, não é um erro: a etapa termina com um aviso e não entrega nada. Uma tabela que não tem uma coluna de que a ação precisa encerra a etapa com um erro que nomeia a coluna. Uma coluna de chave ou de canal que você nomeou e que a tabela não tem faz a etapa terminar com um aviso, e nada é entregue.

## Relacionados

- [Numerar documentos](/pt-br/reference/workflow-steps/export/number-documents/) — dê a cada documento o seu número de uma série sem lacunas.
- [Notify via Email (etapa)](/pt-br/reference/workflow-steps/notifications/notify-via-email/) — envie um e-mail a partir de um fluxo de trabalho, com anexos.
- [Escolher um modo de lançamento](/pt-br/guides/workflows/run-a-workflow/#escolher-um-modo-de-lançamento)
- [Etapas de exportação](/pt-br/reference/workflow-steps/export/)
