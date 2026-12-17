---
title: Numerar documentos
description: Atribua a cada documento de uma tabela o seu número a partir de uma série sem lacunas, liberte os números dos documentos que falharam ou devolva uma série ao sistema de onde veio.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/number-documents.md
---

## Descrição

**ERP: Numerar documentos** atribui a cada documento de uma tabela o número seguinte da sua série, sem lacunas e sem repetir nenhum número. Um documento mantém o seu número: quando o mesmo documento volta a passar, nesta execução ou numa posterior, recebe o número que já tem. Utilize-o antes do lançamento quando os documentos precisam de números que o ERP não atribui, como números de fatura que têm de seguir sem lacunas.

Uma série é identificada pela sua chave em toda a área de trabalho, pelo que deve atribuir uma chave a cada série por empresa e ambiente, como `PROD:1000`. Uma série pertence ao projeto que primeiro a inicializa ou que emite, liberta ou reverte a partir dela, e só os passos desse projeto a alteram:

- Noutro projeto, o passo deixa a série como está. Os seus documentos ficam com o estado `not_owned`, um valor inicial para ela não é aplicado, uma reversão ignora-a e um aviso diz que a série pertence a outro projeto.
- Quando o projeto proprietário de uma série é eliminado, a série passa a pertencer ao projeto seguinte que a usar. Uma série que é revertida passa a pertencer ao projeto seguinte que a inicializar.
- Uma série criada antes de a sua área de trabalho ser atualizada para esta versão pertence ao primeiro projeto que a usar depois da atualização.

## Configuração

O separador **Definições** tem quatro secções.

- **O que fazer** — a **Ação**: **Emitir números**, **Libertar os números de documentos falhados** ou **Reverter uma série**.
- **Documentos** — a **Tabela** de documentos, a respetiva **Coluna da série** (`series_key` quando fica em branco) e a respetiva **Coluna de documento** (`document_key` quando fica em branco). A chave de documento identifica o documento entre execuções: as linhas que partilham uma recebem um único número. As linhas sem série ou sem chave de documento ficam de fora, com um aviso que as conta.
- **Semente** — a **Tabela de valores iniciais**, com as colunas `series_key` e `last_value`.
- **Saída** — a **Tabela de resultados**, com uma linha por documento: `series_key`, `document_key`, `number` e `status`.

### Emitir números

Cada documento que ainda não tem número recebe o número seguinte da sua série, por ordem de chave de documento. Um documento que já tem um número mantém-no, com o estado `kept`; um número novo tem o estado `issued`.

Uma série parte de um valor inicial. Enquanto uma série não tiver valor inicial, não emite nada: os seus documentos ficam com o estado `not_seeded`, e um aviso diz para adicionar a série a uma tabela de valores iniciais. Numa tabela de valores iniciais, `last_value` é o último número atribuído, pelo que o primeiro número emitido é o seguinte, e `0` inicia a série em 1. Um valor inicial só faz avançar uma série:

- Uma série que já emitiu para além do valor inicial mantém-se onde está, com um aviso.
- Um valor inicial acima do ponto em que a série se encontra leva-a até ao valor inicial, com um aviso: outro sistema atribuiu os números intermédios, e estes nunca são emitidos aqui.

Uma linha de valor inicial sem `last_value`, ou com um valor que não é um número inteiro, é ignorada com um aviso, tal como uma série que aparece mais de uma vez na tabela de valores iniciais.

### Libertar os números de documentos falhados

Libertar recupera os números dos documentos que falharam e não voltarão a ser apresentados, para que os documentos emitidos a seguir os reutilizem. Só é possível recuperar o fim de uma série:

- Entre os documentos da tabela, é libertado o que tem o último número da série, com o estado `released`, depois o que tem o número imediatamente abaixo, e assim sucessivamente, enquanto cada um tiver o último número que resta.
- Um número abaixo do número de outro documento fica com o seu documento, com o estado `not_tail`, e um aviso conta esses documentos. Apresentar esse documento novamente reutiliza o seu número; se nunca voltar a ser apresentado, o seu número é uma lacuna.
- Um número igual ou inferior ao valor inicial da série nunca é libertado.
- Um documento sem número tem o estado `not_issued`.
- Se o último número da série [puder ter sido lançado](#números-que-podem-ter-sido-lançados), não é libertado: o seu documento mantém-no, com o estado `posted`, e um aviso conta esses documentos. Os documentos abaixo dele mantêm os seus, com o estado `not_tail`.

Liberte os mesmos documentos sempre que o passo é executado: um número que ficou porque outros tinham números a seguir é libertado quando esses o forem. Nunca liberte um documento que possa ter sido lançado, nem um que falhou uma vez e foi lançado mais tarde. Libertar não lê a tabela de valores iniciais.

### Reverter uma série

Reverter devolve uma série ao sistema de onde veio. Lê apenas a **Tabela de valores iniciais**, em que `last_value` é o número mais alto que foi lançado. Todos os números acima dele são anulados, com o estado `voided`, a menos que [possa ter sido lançado](#números-que-podem-ter-sido-lançados), e a série é removida, pelo que não emite nada até voltar a ter um valor inicial. Os números até `last_value` permanecem registados.

Um número acima de `last_value` que [pode ter sido lançado](#números-que-podem-ter-sido-lançados) não é anulado: permanece registado com o estado `posted`, e todos os outros números abaixo dele permanecem com o estado `kept`. Um aviso indica o número mais alto mantido, e o sistema a que devolve a série deve continuar a partir dele.

- Um `last_value` em branco reverte a série até ao seu valor inicial.
- Um `last_value` abaixo do valor inicial da série é ignorado, com um aviso, porque o valor inicial foi definido ou aumentado depois de o último número ser lançado.
- Uma série que esta área de trabalho não tem é ignorada.

Pare todas as execuções que usam a série antes de a reverter.

### Números que podem ter sido lançados

Libertar e reverter mantêm todos os números que possam ter sido lançados, pelo que nenhum número é atribuído duas vezes; um número que é mantido mas nunca foi lançado é uma lacuna. Um número pode ter sido lançado quando um lançamento Real no [Registo de lançamentos](/pt-pt/guides/connections/posting-register/) o transporta, ou quando um lançamento Real que não transporta número e não foi rejeitado foi escrito ou atualizado em qualquer parte da área de trabalho depois de o número ter sido emitido.

Para que a libertação e a reversão possam distinguir os números que foram lançados, mantenha as colunas `series_key`, `number` e `document_key` da **Tabela de resultados** deste passo na tabela que o passo [Contabilizar documentos](/pt-pt/reference/workflow-steps/export/post-documents/) lê. Cada um dos seus lançamentos passa então a transportar o número do respetivo documento, e um lançamento Real é recusado, a menos que esse número tenha sido atribuído ao documento (consulte [Documentos numerados](/pt-pt/guides/connections/post-documents/#documentos-numerados)).

## Modo de lançamento

O passo segue o [modo de lançamento](/pt-pt/guides/workflows/run-a-workflow/#escolher-um-modo-de-lançamento) da execução:

- **Real** emite, liberta ou reverte a sério.
- **Simular** calcula o mesmo resultado e não guarda nada dele. Um número emitido surge como `would_issue`, com o número que uma execução Live atribuiria, e um número que uma libertação recuperaria continua como `kept`. Uma reversão lista como `voided` os números que anularia, e o seu aviso diz que seriam anulados. Os avisos sobre o que uma execução Live alteraria começam por `Simulate:`.
- **Desligado** ignora o passo.

## Tabelas em falta

Uma **Tabela** ou **Tabela de valores iniciais** que não existe, ou a que falta uma das colunas que o passo lê, não é um erro: o passo ignora-a com um aviso que a indica e não emite nada para ela. Uma tabela sem documentos também termina com um aviso.

## Relacionado

- [Entregar documentos](/pt-pt/reference/workflow-steps/export/deliver-documents/) — envie documentos numerados por correio eletrónico ou copie-os para uma conta de documentos, uma só vez cada.
- [Contabilizar documentos](/pt-pt/reference/workflow-steps/export/post-documents/) — lance uma tabela de documentos nos sistemas ERP que configurou.
- [Escolher um modo de lançamento](/pt-pt/guides/workflows/run-a-workflow/#escolher-um-modo-de-lançamento)
- [Passos de exportação](/pt-pt/reference/workflow-steps/export/)
