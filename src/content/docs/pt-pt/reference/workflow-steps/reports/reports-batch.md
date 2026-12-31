---
title: Reports Batch
description: Gere relatórios PDF em lote a partir de um passo de fluxo de trabalho do PlaidCloud, para produzir vários relatórios a partir de modelos com diferentes dados de entrada.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/reports-batch.md
---

## Descrição



Gera muitos relatórios PDF a partir de um único modelo Typst, orientados por uma tabela de controlo. É produzido um relatório por cada linha da tabela de controlo, sendo os valores das colunas de cada linha utilizados como parâmetros na geração desse relatório.

Utilização comum: extratos de clientes (um PDF por cliente), demonstrações financeiras por unidade (um PDF por unidade de negócio), faturas (um PDF por encomenda). Compare com [Report Single](/pt-pt/reference/workflow-steps/reports/report-single/) para a geração de relatórios avulsos.

O modelo é uma pasta no repositório Git de relatórios da área de trabalho. Escolha um em **Modelo de relatório** no separador **Saída**, ou selecione **Novo modelo…** para começar a partir de um modelo inicial. **Editar modelo** abre o editor, onde o menu de linhas pré-visualiza qualquer linha do lote. Consulte o [Guia do programador de relatórios](/pt-pt/reference/workflow-steps/reports/typst-templates/) para saber como escrever modelos e [What a Template Receives](/pt-pt/reference/workflow-steps/reports/typst-templates/what-a-template-receives/#um-relatório-por-cada-linha-do-lote) para saber como uma linha do lote chega ao modelo.

Um ficheiro que o modelo lê e que não exista é um aviso, não um erro: cada linha gera o que consegue e o passo termina com um aviso que indica o caminho. Um modelo que não exista também é um aviso, mas nesse caso o passo não gera nada. Um caminho de ficheiro que o modelo constrói durante a execução é substituído da mesma forma. Apenas um caminho que nenhum disco consegue conter, como um nome demasiado longo para um ficheiro, interrompe a geração, tal como um modelo que lê o conteúdo do substituto vazio de um ficheiro de dados como se contivesse dados.


## Nomes lidos pelo modelo

O modelo lê cada origem do separador **Colunas**, e cada coluna de destino do mapeamento **Origem de dados dos valores de registos do lote** no separador **Origem**, pelo respetivo nome. Não existe uma secção de constantes: cada linha do lote fornece os valores do modelo para o seu relatório. As novas origens chamam-se `new_source`, `new_source_2` e assim sucessivamente, nomes que o modelo consegue ler tal como estão.


## Utilizar os valores de uma linha em filtros e expressões

Os filtros e as expressões de coluna de uma origem podem indicar uma coluna do lote entre chavetas, para que cada relatório leia as suas próprias linhas, como em `table.customer == "{customer}"`. O que um valor pode ser depende de onde está o seu marcador:

- **Entre aspas**, pode ser qualquer texto, incluindo com aspas e barras invertidas. Um valor em falta (NULL) entra como a palavra `None`.
- **Fora das aspas**, tem de ser um único número tal como o Python o escreve (`5`, não `05` nem `5,000`), `True`, `False`, `None` ou uma lista de textos e números. Um valor em falta (NULL) entra como `None`, e um texto vazio é recusado. Coloque entre aspas uma data ou qualquer outro texto.
- **Para escolher uma coluna pelo nome**, escreva `get_column(table, "{measure}")`, não `table.{measure}`.

Uma linha com um valor que não pode ficar onde está falha com uma mensagem que indica a origem, a coluna e o valor. As outras linhas são geradas na mesma.


## O que é verificado ao guardar

Todos os nomes de origens e de colunas do lote têm de ser indicados, próprios e legíveis pelo modelo — as mesmas regras de [Report Single](/pt-pt/reference/workflow-steps/reports/report-single/), com colunas do lote no lugar das constantes: *Batch column name 'unit id' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*

Se guardar com uma tabela de origem do lote escolhida mas com o mapeamento do lote vazio, o mapeamento é preenchido a partir dessa tabela, tal como faria Populate.


## O que um modelo não consegue executar

Um modelo só lê ficheiros do repositório de relatórios da área de trabalho, não consegue escrever um ficheiro nem transferir um pacote, tal como em [Report Single](/pt-pt/reference/workflow-steps/reports/report-single/#o-que-um-modelo-não-consegue-executar).


## Tabela do lote vazia

Quando a tabela de origem do lote não tem linhas, o passo termina com êxito com um aviso que indica a tabela do lote, e não é produzido nenhum relatório.

## Quando uma linha falha

Uma linha cujo relatório falha não impede as outras linhas de gerarem os respetivos PDF. O passo termina então com um erro que identifica cada linha falhada pelo número da linha, pelo nome do ficheiro quando este pode ser construído, e pelo motivo, como em *1 report rows not rendered: row 3 (…): …; 2 report rows not rendered: row 14 (…): …; row 39 (…): …*. O passo gera o lote por partes, e cada contagem no erro abrange uma parte, não o lote inteiro. As linhas são numeradas a partir de 0, pela ordem em que o passo lê a tabela do lote. Um erro longo pode ser truncado, pelo que pode não identificar todas as linhas falhadas.

Antes de gerar o relatório de uma linha, o passo remove o ficheiro que a última execução dessa linha deixou no mesmo caminho, pelo que uma linha que falha não deixa um PDF antigo para um passo posterior entregar como se fosse desta execução. Sem um modelo para gerar, o ficheiro antigo de cada linha é removido e nada é gerado. Consulte [Cada execução substitui o último PDF](/pt-pt/reference/workflow-steps/reports/report-single/#cada-execução-substitui-o-último-pdf).

Quando parte da execução para antes de terminar e volta a parar quando é repetida, por exemplo por ficar sem memória ou não conseguir iniciar-se, o erro indica esse motivo, com o limite de memória quando ficou sem memória. Indica também quantas linhas essa parte da execução estava a gerar e até os três primeiros dos respetivos números de linha. Algumas dessas linhas podem já ter o respetivo PDF.


## Exemplos

Ainda sem exemplos...
