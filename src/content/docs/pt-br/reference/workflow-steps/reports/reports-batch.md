---
title: Reports Batch
description: Gere relatórios em PDF em lote a partir de uma etapa de fluxo de trabalho do PlaidCloud para produzir vários relatórios a partir de modelos com diferentes entradas de dados.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/reports-batch.md
---

## Descrição



Renderiza vários relatórios em PDF a partir de um único modelo Typst, orientado por uma tabela de controle. É produzido um relatório por linha da tabela de controle, e os valores das colunas de cada linha são usados como parâmetros na renderização daquele relatório.

Uso comum: extratos de clientes (um PDF por cliente), demonstrações financeiras por unidade (um PDF por unidade de negócios), faturas (um PDF por pedido). Compare com [Report Single](/pt-br/reference/workflow-steps/reports/report-single/) para a geração de relatórios avulsos.

O modelo é uma pasta no repositório Git de relatórios do espaço de trabalho. Escolha um em **Modelo de relatório** na guia **Saída** ou selecione **Novo modelo…** para começar a partir de um modelo inicial. **Editar modelo** abre o editor, em que o menu de linhas pré-visualiza qualquer linha do lote. Consulte o [Guia do desenvolvedor de relatórios](/pt-br/reference/workflow-steps/reports/typst-templates/) para escrever modelos e [What a Template Receives](/pt-br/reference/workflow-steps/reports/typst-templates/what-a-template-receives/#um-relatório-para-cada-linha-do-lote) para saber como uma linha do lote chega ao modelo.

Um arquivo que o modelo lê e que não existe é um aviso, não um erro: cada linha renderiza o que puder, e a etapa termina com um aviso que nomeia o caminho. Um modelo que não existe também é um aviso, mas nesse caso a etapa não renderiza nada. Um caminho de arquivo que o modelo monta durante a execução é substituído da mesma forma. Apenas um caminho que nenhum disco pode conter, como um nome longo demais para um arquivo, interrompe a renderização, e o mesmo ocorre com um modelo que lê dentro do substituto vazio de um arquivo de dados como se ele contivesse dados.


## Nomes que o Modelo Lê

O modelo lê cada fonte da guia **Colunas**, e cada coluna de destino do mapeamento **Fonte de dados dos valores de registro do lote** na guia **Origem**, pelo respectivo nome. Não há seção de constantes: cada linha do lote fornece os valores do modelo para o seu relatório. As novas fontes são nomeadas `new_source`, `new_source_2` e assim por diante, e o modelo pode lê-las como estão.


## Usar os valores de uma linha em filtros e expressões

Os filtros e as expressões de coluna de uma origem podem nomear uma coluna do lote entre chaves, para que cada relatório leia as próprias linhas, como em `table.customer == "{customer}"`. O que um valor pode ser depende de onde está o marcador dele:

- **Entre aspas**, pode ser qualquer texto, inclusive com aspas e barras invertidas. Um valor ausente (NULL) entra como a palavra `None`.
- **Fora das aspas**, precisa ser um único número como o Python o escreve (`5`, não `05` nem `5,000`), `True`, `False`, `None` ou uma lista de textos e números. Um valor ausente (NULL) entra como `None`, e um texto vazio é recusado. Coloque entre aspas uma data ou qualquer outro texto.
- **Para escolher uma coluna pelo nome**, escreva `get_column(table, "{measure}")`, não `table.{measure}`.

Uma linha com um valor que não pode ficar onde está falha com uma mensagem que informa a origem, a coluna e o valor. As outras linhas são geradas mesmo assim.


## O Que É Verificado ao Salvar

Todo nome de fonte e de coluna do lote deve ser informado, exclusivo e legível pelo modelo — as mesmas regras de [Report Single](/pt-br/reference/workflow-steps/reports/report-single/), com colunas do lote no lugar de constantes: *Batch column name 'unit id' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*

Salvar com uma tabela de origem do lote escolhida, mas com o mapeamento do lote vazio, preenche o mapeamento a partir dessa tabela, como Populate faria.


## O Que um Modelo Não Pode Executar

Um modelo lê apenas arquivos do repositório de relatórios do espaço de trabalho, não pode gravar um arquivo e não pode baixar um pacote, como em [Report Single](/pt-br/reference/workflow-steps/reports/report-single/#o-que-um-modelo-não-pode-executar).


## Tabela de Lote Vazia

Quando a tabela de origem do lote não tem linhas, a etapa termina com sucesso, com um aviso que nomeia a tabela do lote, e nenhum relatório é produzido.


## Quando uma Linha Falha

Uma linha cujo relatório falha não impede que as outras linhas renderizem seus PDFs. A etapa então termina com um erro que nomeia cada linha com falha pelo número da linha, pelo nome do arquivo, quando ele puder ser montado, e pelo motivo, como em *1 report rows not rendered: row 3 (…): …; 2 report rows not rendered: row 14 (…): …; row 39 (…): …*. A etapa renderiza o lote em partes, e cada contagem no erro abrange uma parte, não o lote inteiro. As linhas são numeradas a partir de 0, na ordem em que a etapa lê a tabela do lote. Um erro longo pode ser cortado, então talvez ele não nomeie todas as linhas com falha.

Antes de renderizar o relatório de uma linha, a etapa remove o arquivo que a última execução dessa linha deixou no mesmo caminho, de modo que uma linha que falha não deixa um PDF antigo para uma etapa posterior entregar como se fosse desta execução. Sem um modelo para renderizar, o arquivo antigo de cada linha é removido e nada é renderizado. Consulte [Cada Execução Substitui o Último PDF](/pt-br/reference/workflow-steps/reports/report-single/#cada-execução-substitui-o-último-pdf).

Quando parte da execução é interrompida antes de terminar e é interrompida de novo quando é repetida, por exemplo porque ficou sem memória ou não conseguiu iniciar, o erro informa esse motivo, com o limite de memória quando ficou sem memória. Ele também diz quantas linhas essa parte da execução estava renderizando e informa até os três primeiros números dessas linhas. Algumas dessas linhas podem já ter o PDF.


## Exemplos

Ainda não há exemplos...
