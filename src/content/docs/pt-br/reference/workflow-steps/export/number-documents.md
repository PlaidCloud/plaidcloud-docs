---
title: Numerar documentos
description: Dê a cada documento de uma tabela o seu número de uma série sem lacunas, libere os números de documentos que falharam ou devolva uma série ao sistema de onde ela veio.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/number-documents.md
---

## Descrição

**ERP: Numerar documentos** dá a cada documento de uma tabela o próximo número da sua série, sem lacunas e sem dar um número duas vezes. Um documento mantém o seu número: quando o mesmo documento passa novamente, nesta execução ou em uma posterior, ele recebe o número que já tem. Use-a antes de lançar quando os documentos precisam de números que o ERP não atribui, como números de fatura que devem seguir sem lacunas.

Uma série é identificada pela sua chave em todo o espaço de trabalho, então defina a chave de cada série por empresa e ambiente, como `PROD:1000`. Uma série pertence ao projeto que primeiro a semeia ou emite, libera ou reverte a partir dela, e somente as etapas desse projeto a alteram:

- Em outro projeto, a etapa deixa a série como está. Os documentos dela recebem o status `not_owned`, uma semente para ela não é aplicada, uma reversão a ignora, e um aviso diz que a série pertence a outro projeto.
- Quando o projeto dono de uma série é excluído, a série passa a pertencer ao próximo projeto que a usar. Uma série que foi revertida passa a pertencer ao próximo projeto que a semear.
- Uma série criada antes de o seu espaço de trabalho ser atualizado para esta versão pertence ao primeiro projeto que a usar após a atualização.

## Configuração

A guia **Configurações** tem quatro seções.

- **O que fazer** — a **Ação**: **Emitir números**, **Liberar os números de documentos com falha** ou **Reverter uma série**.
- **Documentos** — a **Tabela** de documentos, a sua **Coluna da série** (`series_key` quando deixada em branco) e a sua **Coluna de documento** (`document_key` quando deixada em branco). Uma chave de documento identifica o documento entre execuções: as linhas que compartilham uma recebem um único número. As linhas sem série ou sem chave de documento ficam de fora, com um aviso que as conta.
- **Semente** — a **Tabela de valores iniciais**, com as colunas `series_key` e `last_value`.
- **Saída** — a **Tabela de resultado**, com uma linha por documento: `series_key`, `document_key`, `number` e `status`.

### Emitir números

Cada documento que ainda não tem número recebe o próximo número da sua série, na ordem da chave do documento. Um documento que já tem um número o mantém, com o status `kept`; um número novo tem o status `issued`.

Uma série começa a partir de uma semente. Até que uma série tenha uma semente, ela não emite nada: seus documentos recebem o status `not_seeded`, e um aviso diz para adicionar a série a uma tabela de valores iniciais. Em uma tabela de valores iniciais, `last_value` é o último número entregue, então o primeiro número emitido é o seguinte a ele, e `0` começa a série em 1. Uma semente só faz uma série avançar:

- Uma série que já emitiu além da semente fica onde está, com um aviso.
- Uma semente acima de onde a série está leva a série até a semente, com um aviso: outro sistema entregou os números intermediários, e eles nunca são emitidos aqui.

Uma linha de semente sem `last_value`, ou com um valor que não é um número inteiro, é ignorada com um aviso, assim como uma série que aparece mais de uma vez na tabela de valores iniciais.

### Liberar os números de documentos com falha

Liberar retoma os números de documentos que falharam e que não serão apresentados novamente, para que os próximos documentos emitidos os reutilizem. Somente o fim de uma série pode ser retomado:

- Dos documentos da tabela, aquele que tem o último número da série é liberado, com o status `released`, depois aquele que tem o número abaixo dele, e assim por diante, enquanto cada um tiver o último número restante.
- Um número abaixo do número de outro documento permanece com o seu documento, com o status `not_tail`, e um aviso conta esses documentos. Apresentar esse documento de novo reutiliza o seu número; se ele nunca for apresentado novamente, o número dele é uma lacuna.
- Um número igual ou abaixo da semente da série nunca é liberado.
- Um documento sem número tem o status `not_issued`.
- Se o último número da série [pode ter sido lançado](#números-que-podem-ter-sido-lançados), ele não é liberado: o documento o mantém, com o status `posted`, e um aviso conta esses documentos. Os documentos abaixo dele mantêm os seus, com o status `not_tail`.

Libere os mesmos documentos toda vez que a etapa for executada: um número que permaneceu porque outros tinham números depois dele é liberado quando esses são liberados. Nunca libere um documento que possa ter sido lançado, nem um que falhou uma vez e foi lançado depois. Liberar não lê a tabela de valores iniciais.

### Reverter uma série

Reverter devolve uma série ao sistema de onde ela veio. Ela lê apenas a **Tabela de valores iniciais**, em que `last_value` é o maior número que foi lançado. Todo número acima dele é anulado, com o status `voided`, a menos que [possa ter sido lançado](#números-que-podem-ter-sido-lançados), e a série é removida, então ela não emite nada até receber uma semente de novo. Os números até `last_value` permanecem registrados.

Um número acima de `last_value` que [pode ter sido lançado](#números-que-podem-ter-sido-lançados) não é anulado: ele permanece registrado com o status `posted`, e todo outro número abaixo dele permanece com o status `kept`. Um aviso nomeia o maior número mantido, e o sistema a que você devolve a série deve continuar a partir dele.

- Um `last_value` em branco reverte a série até a sua semente.
- Um `last_value` abaixo da semente da série é ignorado, com um aviso, porque a semente foi definida ou aumentada depois que o último número foi lançado.
- Uma série que este espaço de trabalho não tem é ignorada.

Pare toda execução que usa a série antes de revertê-la.

### Números que podem ter sido lançados

Liberar e reverter mantêm todo número que pode ter sido lançado, então nenhum número é dado duas vezes; um número que é mantido mas nunca lançado é uma lacuna. Um número pode ter sido lançado quando um lançamento em modo Ao vivo no [Registro de lançamentos](/pt-br/guides/connections/posting-register/) o carrega, ou quando um lançamento em modo Ao vivo que não carrega número e não foi rejeitado foi gravado ou atualizado em qualquer parte do espaço de trabalho depois que o número foi emitido.

Para que a liberação e a reversão saibam quais números foram lançados, mantenha as colunas `series_key`, `number` e `document_key` da **Tabela de resultado** desta etapa na tabela que a etapa [Lançar documentos](/pt-br/reference/workflow-steps/export/post-documents/) lê. Cada lançamento dela então carrega o número do seu documento, e um lançamento Ao vivo é recusado a menos que esse número tenha sido emitido para o documento (consulte [Documentos numerados](/pt-br/guides/connections/post-documents/#documentos-numerados)).

## Modo de lançamento

A etapa segue o [modo de lançamento](/pt-br/guides/workflows/run-a-workflow/#escolher-um-modo-de-lançamento) da execução:

- **Ao vivo** emite, libera ou reverte de verdade.
- **Simular** calcula o mesmo resultado e não guarda nada dele. Um número emitido aparece como `would_issue`, com o número que uma execução em modo Ao vivo daria, e um número que uma liberação retomaria permanece `kept`. Uma reversão lista os números que anularia como `voided`, e o aviso dela diz que eles seriam anulados. Os avisos sobre o que uma execução em modo Ao vivo alteraria começam com `Simulate:`.
- **Desativado** ignora a etapa.

## Tabelas ausentes

Uma **Tabela** ou **Tabela de valores iniciais** que não existe, ou que não tem uma das colunas que a etapa lê, não é um erro: a etapa a ignora com um aviso que a nomeia e não emite nada para ela. Uma tabela sem documentos também termina com um aviso.

## Relacionados

- [Entregar documentos](/pt-br/reference/workflow-steps/export/deliver-documents/) — envie documentos numerados por e-mail ou copie-os para uma conta de documentos, uma vez cada.
- [Lançar documentos](/pt-br/reference/workflow-steps/export/post-documents/) — lance uma tabela de documentos nos sistemas ERP que você configurou.
- [Escolher um modo de lançamento](/pt-br/guides/workflows/run-a-workflow/#escolher-um-modo-de-lançamento)
- [Etapas de exportação](/pt-br/reference/workflow-steps/export/)
