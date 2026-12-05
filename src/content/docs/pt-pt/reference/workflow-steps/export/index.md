---
title: Passos de exportação
description: Passos de fluxo de trabalho que escrevem tabelas de projeto em destinos externos — formatos de ficheiro, contas de documentos, bases de dados externas.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/index.md
---

Passos de fluxo de trabalho que escrevem tabelas de projeto em destinos externos — formatos de ficheiro, contas de documentos, bases de dados externas.

## Passos

- [Arquivar tabelas](/pt-pt/reference/workflow-steps/export/archive-tables/)
- [Entregar documentos](/pt-pt/reference/workflow-steps/export/deliver-documents/) — envie documentos por correio eletrónico ou copie-os para uma conta de documentos, uma só vez cada
- [Export External Database Tables](/pt-pt/reference/workflow-steps/export/export-external-tables/)
- [Exportar Kafka](/pt-pt/reference/workflow-steps/export/export-kafka/)
- [Exportar MongoDB](/pt-pt/reference/workflow-steps/export/export-mongodb/)
- [Exportar arquivo do projeto](/pt-pt/reference/workflow-steps/export/export-project-archive/)
- [Export Project Table](/pt-pt/reference/workflow-steps/export/export-project-table/)
- [Export Quandl](/pt-pt/reference/workflow-steps/export/export-quandl/)
- [Exportar SQL](/pt-pt/reference/workflow-steps/export/export-sql/)
- [Export Templated](/pt-pt/reference/workflow-steps/export/export-templated/)
- [Export to Avro](/pt-pt/reference/workflow-steps/export/export-to-avro/)
- [Export To CSV](/pt-pt/reference/workflow-steps/export/export-to-csv/)
- [Export To Excel](/pt-pt/reference/workflow-steps/export/export-to-excel/)
- [Export To Excel Sheets](/pt-pt/reference/workflow-steps/export/export-to-excel-sheets/)
- [Export To Google Spreadsheet](/pt-pt/reference/workflow-steps/export/export-to-google-spreadsheet/)
- [Export To HDF](/pt-pt/reference/workflow-steps/export/export-to-hdf/)
- [Export To JSON](/pt-pt/reference/workflow-steps/export/export-to-json/)
- [Export to ORC](/pt-pt/reference/workflow-steps/export/export-to-orc/)
- [Export to Parquet](/pt-pt/reference/workflow-steps/export/export-to-parquet/)
- [Export to PDF](/pt-pt/reference/workflow-steps/export/export-to-pdf/)
- [Export To Table Archive](/pt-pt/reference/workflow-steps/export/export-to-table-archive/)
- [Export To XML](/pt-pt/reference/workflow-steps/export/export-to-xml/)
- [Numerar documentos](/pt-pt/reference/workflow-steps/export/number-documents/) — atribua a cada documento o seu número a partir de uma série sem lacunas
- [Contabilizar documentos](/pt-pt/reference/workflow-steps/export/post-documents/) — lance uma tabela de documentos em qualquer sistema ERP que tenha configurado
- [Exportação de ficheiro espacial](/pt-pt/reference/workflow-steps/spatial/spatial-file-export/)
- [Publish to Tableau](/pt-pt/reference/workflow-steps/export/export-to-tableau/)
- [Tableau Hyper Export](/pt-pt/reference/workflow-steps/export/export-hyper/)

## Colunas escritas

A maioria dos passos de exportação escreve todas as colunas da tabela de origem, tal como se encontra quando o passo é executado e pela ordem das colunas da tabela, quando o Data Mapper não indica colunas de destino, ou seja, quando a tabela do lado direito do separador **Colunas** está vazia. Por isso, um passo configurado apenas parcialmente exporta a tabela inteira para o destino em vez de falhar, pelo que deve verificar o Data Mapper antes de executar uma exportação para um destino externo.

Se não houver colunas mapeadas e a tabela de origem não tiver colunas, uma exportação para CSV, JSON, SQL, Excel, PDF, Google Spreadsheet ou Kafka não escreve nada e termina com um aviso. Numa exportação de várias tabelas, como XML, Parquet, ORC, Avro ou Excel Sheets, essa tabela é ignorada com um aviso que a identifica. Export MongoDB, Export External Database Tables, Tableau Hyper Export, Spatial File Export e Run SAP PCM Hyper Loader fazem o mesmo: terminam com êxito com um aviso que indica a origem ou o destino, e uma tabela externa mantém as linhas anteriores.
