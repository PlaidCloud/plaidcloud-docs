---
title: Import Steps
description: Workflow steps that bring data from external sources into project tables.
---

Workflow steps that bring data from external sources into project tables.

A file import checks the query that loads its target table before it runs. A query that carries anything other than a plain SQL statement over typed columns is refused before the target table is created, replaced or loaded, so the table is left exactly as it was.

Most imports that replace their table's rows load the new rows first, and they take the place of the table's rows only once they have all loaded. One that fails, whether a file import or a pull of data from a database or another system, leaves the table and its rows as they were. An [Access import](/reference/workflow-steps/import/import-access/) replaces none of its tables until all of them have loaded. Some steps empty their table before they load it, so one that fails while loading leaves that table empty: for example, an [Import XML](/reference/workflow-steps/import/import-xml/) step that reads **One Row Per Element**, an [Import Project Variables](/reference/workflow-steps/import/import-project-variables/) step with **Append to Existing Data** cleared, an [Import Fusion Bulk Extract](/reference/workflow-steps/oracle-fusion/import-fusion-bulk-extract/) step, and an [Import D365 F&O Entity](/reference/workflow-steps/dynamics-365-fo/import-d365fo-entity/) step that does a bulk export. A query that returns no rows in [Import SQL](/reference/workflow-steps/import/import-sql/) leaves the table empty, and the step warns *The query returned no rows.* In [Import External Database Tables](/reference/workflow-steps/import/import-external-database-tables/), such a query leaves its table empty. A pull that finds nothing staged under the path it loads from leaves the table unchanged, and a step such as Import SQL or a REST API import warns with that path.

A missing source file is not an error. The import warns with the path and leaves the target table empty with its declared columns, so later steps read zero rows. This applies to CSV, Excel, JSON, fixed-width, YXDB, dBASE, ORC, Avro, Parquet, XML and Db2 extract imports. A tagged XML import creates an empty table only for each tag that declares fields. Archive and Access imports also warn, but they declare no columns, so they create no table. An archive import that finds its files by a document search gives no missing-file warning.

A file import that reads its file but loads no records finishes with a warning that names the file's path.

The same holds before a step runs. **Populate** on a file import's mapping, and reading a file's columns through the REST API or an AI assistant, answer *Nothing to populate* (an empty column list through the API) with a warning naming the path when the file is missing or empty, instead of an error. Importing a missing file into a new table or step from Documents creates nothing, marks the file **skipped**, and shows a warning naming the path.

## Steps

- [Import Access](/reference/workflow-steps/import/import-access/)
- [Import Alteryx YXDB](/reference/workflow-steps/import/import-alteryx-yxdb/)
- [Import Archive](/reference/workflow-steps/import/import-archive/)
- [Import Avro](/reference/workflow-steps/import/import-avro/)
- [Import CSV](/reference/workflow-steps/import/import-csv/)
- [Import Delta Lake](/reference/workflow-steps/import/import-delta/)
- [Import Db2 Extract](/reference/workflow-steps/import/import-db2-extract/)
- [Import dBASE](/reference/workflow-steps/import/import-dbf/)
- [Import Excel](/reference/workflow-steps/import/import-excel/)
- [Import Delimited](/reference/workflow-steps/import/import-delimited/)
- [Import External Database Tables](/reference/workflow-steps/import/import-external-database-tables/)
- [Import Fixed Width](/reference/workflow-steps/import/import-fixed-width/)
- [Import Google Spreadsheet](/reference/workflow-steps/import/import-google-spreadsheet/)
- [Import HDF](/reference/workflow-steps/import/import-hdf/)
- [Import JSON](/reference/workflow-steps/import/import-json/)
- [Import Kafka](/reference/workflow-steps/import/import-kafka/)
- [Import Monday](/reference/workflow-steps/import/import-monday/)
- [Import MongoDB](/reference/workflow-steps/import/import-mongodb/)
- [Import ORC](/reference/workflow-steps/import/import-orc/)
- [Import Parquet](/reference/workflow-steps/import/import-parquet/)
- [Import Project Table](/reference/workflow-steps/import/import-project-table/)
- [Import Project Variables](/reference/workflow-steps/import/import-project-variables/)
- [Import Quandl](/reference/workflow-steps/import/import-quandl/)
- [Import Singer Source](/reference/workflow-steps/import/import-singer/)
- [Import SPSS](/reference/workflow-steps/import/import-spss/)
- [Import SQL](/reference/workflow-steps/import/import-sql/)
- [Import Stata](/reference/workflow-steps/import/import-stata/)
- [Import XML](/reference/workflow-steps/import/import-xml/)
- [Restore Tables](/reference/workflow-steps/import/restore-tables/)
