---
title: Passos de importação
description: Passos de fluxo de trabalho que trazem dados de origens externas para tabelas de projeto.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/import/index.md
---

Passos de fluxo de trabalho que trazem dados de origens externas para tabelas de projeto.

Uma importação de ficheiros verifica a consulta que carrega a respetiva tabela de destino antes de ser executada. Uma consulta que contenha algo diferente de uma instrução SQL simples sobre colunas com tipo é recusada antes de a tabela de destino ser criada, substituída ou carregada, pelo que a tabela fica exatamente como estava.

Uma importação que substitui as linhas da sua tabela carrega primeiro as novas linhas, que só tomam o lugar das linhas da tabela depois de todas terem sido carregadas. Uma importação que falha, seja uma importação de ficheiros ou uma extração de dados de uma base de dados ou de outro sistema, deixa a tabela e as suas linhas como estavam. Há duas exceções: uma [importação do Access](/pt-pt/reference/workflow-steps/import/import-access/) e um passo [Importar XML](/pt-pt/reference/workflow-steps/import/import-xml/) que lê **Uma linha por elemento** esvaziam uma tabela antes de a carregar, pelo que um que falha ao carregar uma tabela deixa essa tabela vazia. Uma consulta que não devolve linhas em [Importar SQL](/pt-pt/reference/workflow-steps/import/import-sql/) deixa a tabela vazia, e o passo emite o aviso *A consulta não devolveu nenhuma linha.* Em [Importar tabelas de bases de dados externas](/pt-pt/reference/workflow-steps/import/import-external-database-tables/), uma consulta deste tipo deixa a sua tabela vazia. Uma extração que não encontra nada preparado no caminho a partir do qual carrega deixa a tabela inalterada, e um passo como Importar SQL ou uma importação de API REST emite um aviso com esse caminho.

Um ficheiro de origem em falta não é um erro. A importação emite um aviso com o caminho e deixa a tabela de destino vazia com as colunas declaradas, pelo que os passos seguintes leem zero linhas. Isto aplica-se às importações de CSV, Excel, JSON, largura fixa, YXDB, dBASE, ORC, Avro, Parquet, XML e extração Db2. Uma importação de XML com etiquetas cria uma tabela vazia apenas para cada etiqueta que declare campos. As importações de arquivo e de Access também emitem um aviso, mas não declaram colunas, pelo que não criam nenhuma tabela. Uma importação de arquivo que encontra os seus ficheiros através de uma pesquisa de documentos não emite aviso de ficheiro em falta.

O mesmo acontece antes de um passo ser executado. **Preencher** no mapeamento de uma importação de ficheiros, e a leitura das colunas de um ficheiro através da API REST ou de um assistente de IA, respondem *Nada para preencher* (uma lista de colunas vazia através da API) com um aviso que indica o caminho quando o ficheiro está em falta ou vazio, em vez de um erro. Importar um ficheiro em falta para uma nova tabela ou passo a partir de Documentos não cria nada, marca o ficheiro como **ignorado** e mostra um aviso que indica o caminho.

## Passos

- [Importar Access](/pt-pt/reference/workflow-steps/import/import-access/)
- [Importar Alteryx YXDB](/pt-pt/reference/workflow-steps/import/import-alteryx-yxdb/)
- [Importar arquivo](/pt-pt/reference/workflow-steps/import/import-archive/)
- [Importar Avro](/pt-pt/reference/workflow-steps/import/import-avro/)
- [Importar CSV](/pt-pt/reference/workflow-steps/import/import-csv/)
- [Importar Delta Lake](/pt-pt/reference/workflow-steps/import/import-delta/)
- [Importar extração DB2](/pt-pt/reference/workflow-steps/import/import-db2-extract/)
- [Importar dBASE](/pt-pt/reference/workflow-steps/import/import-dbf/)
- [Importar Excel](/pt-pt/reference/workflow-steps/import/import-excel/)
- [Importar delimitado](/pt-pt/reference/workflow-steps/import/import-delimited/)
- [Importar tabelas de bases de dados externas](/pt-pt/reference/workflow-steps/import/import-external-database-tables/)
- [Importar largura fixa](/pt-pt/reference/workflow-steps/import/import-fixed-width/)
- [Importar Google BigQuery](/pt-pt/reference/workflow-steps/import/import-google-bigquery/)
- [Importar folha de cálculo Google](/pt-pt/reference/workflow-steps/import/import-google-spreadsheet/)
- [Importar HDF](/pt-pt/reference/workflow-steps/import/import-hdf/)
- [Importar JSON](/pt-pt/reference/workflow-steps/import/import-json/)
- [Importar Kafka](/pt-pt/reference/workflow-steps/import/import-kafka/)
- [Importar Monday](/pt-pt/reference/workflow-steps/import/import-monday/)
- [Importar MongoDB](/pt-pt/reference/workflow-steps/import/import-mongodb/)
- [Importar ORC](/pt-pt/reference/workflow-steps/import/import-orc/)
- [Importar Parquet](/pt-pt/reference/workflow-steps/import/import-parquet/)
- [Importar tabela de projeto](/pt-pt/reference/workflow-steps/import/import-project-table/)
- [Importar variáveis de projeto](/pt-pt/reference/workflow-steps/import/import-project-variables/)
- [Importar Quandl](/pt-pt/reference/workflow-steps/import/import-quandl/)
- [Importar: Origem Singer](/pt-pt/reference/workflow-steps/import/import-singer/)
- [Importar SPSS](/pt-pt/reference/workflow-steps/import/import-spss/)
- [Importar SQL](/pt-pt/reference/workflow-steps/import/import-sql/)
- [Importar Stata](/pt-pt/reference/workflow-steps/import/import-stata/)
- [Importar XML](/pt-pt/reference/workflow-steps/import/import-xml/)
- [Restaurar tabelas](/pt-pt/reference/workflow-steps/import/restore-tables/)
