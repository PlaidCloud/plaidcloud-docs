---
title: 가져오기 단계
description: 외부 소스의 데이터를 프로젝트 테이블로 가져오는 워크플로 단계입니다.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/import/index.md
---

외부 소스의 데이터를 프로젝트 테이블로 가져오는 워크플로 단계입니다.

파일 가져오기는 실행하기 전에 대상 테이블을 로드하는 쿼리를 검사합니다. 유형이 지정된 열에 대한 일반 SQL 문 이외의 내용이 포함된 쿼리는 대상 테이블이 생성, 교체 또는 로드되기 전에 거부되므로, 테이블은 이전 상태 그대로 유지됩니다.

테이블의 행을 바꾸는 가져오기는 대부분 새 행을 먼저 로드하며, 모두 로드된 후에야 테이블의 행을 대체합니다. 파일 가져오기든 데이터베이스나 다른 시스템에서 데이터를 가져오는 작업이든, 이러한 가져오기가 실패하면 테이블과 그 행은 이전 상태 그대로 유지됩니다. [Access 가져오기](/ko/reference/workflow-steps/import/import-access/)는 모든 테이블이 로드될 때까지 어떤 테이블도 대체하지 않습니다. 일부 단계는 로드하기 전에 테이블을 비우므로, 로드하는 중에 실패하면 테이블이 빈 상태로 남습니다. 예를 들어 **요소당 1행**을 읽는 [XML 가져오기](/ko/reference/workflow-steps/import/import-xml/) 단계, **기존 데이터에 추가**를 선택하지 않은 [Import Project Variables](/ko/reference/workflow-steps/import/import-project-variables/) 단계, [Import Fusion Bulk Extract](/ko/reference/workflow-steps/oracle-fusion/import-fusion-bulk-extract/) 단계, 대량 내보내기를 사용하는 [Import D365 F&O Entity](/ko/reference/workflow-steps/dynamics-365-fo/import-d365fo-entity/) 단계가 그렇습니다. [SQL 가져오기](/ko/reference/workflow-steps/import/import-sql/)에서 행을 반환하지 않는 쿼리는 테이블을 빈 상태로 두며, 단계는 *쿼리가 행을 반환하지 않았습니다.* 라는 경고를 표시합니다. [외부 데이터베이스 테이블 가져오기](/ko/reference/workflow-steps/import/import-external-database-tables/)에서는 이러한 쿼리가 테이블을 빈 상태로 둡니다. 로드할 경로에 스테이징된 항목이 없는 경우 테이블은 변경되지 않으며, SQL 가져오기나 REST API 가져오기 같은 단계는 해당 경로를 알려 주는 경고를 표시합니다.

소스 파일이 없는 것은 오류가 아닙니다. 가져오기는 경로를 명시한 경고를 표시하고 선언된 열이 있는 빈 대상 테이블을 그대로 두므로, 이후 단계는 행을 0개 읽습니다. 이는 CSV, Excel, JSON, 고정 너비, YXDB, dBASE, ORC, Avro, Parquet, XML, Db2 추출 가져오기에 적용됩니다. 태그가 지정된 XML 가져오기는 필드를 선언한 태그에 대해서만 빈 테이블을 생성합니다. 아카이브 및 Access 가져오기도 경고하지만 열을 선언하지 않으므로 테이블을 생성하지 않습니다. 문서 검색으로 파일을 찾는 아카이브 가져오기는 파일 누락 경고를 표시하지 않습니다.

파일을 읽었지만 레코드를 로드하지 않은 파일 가져오기는 파일 경로를 명시한 경고와 함께 끝납니다.

단계가 실행되기 전에도 마찬가지입니다. 파일 가져오기 매핑의 **채우기**와, REST API 또는 AI 어시스턴트를 통한 파일 열 읽기는 파일이 없거나 비어 있을 때 오류 대신 경로를 명시한 경고와 함께 *채울 항목이 없습니다*(API에서는 빈 열 목록)라고 응답합니다. 문서에서 새 테이블이나 단계로 없는 파일을 가져오면 아무것도 생성되지 않으며, 파일은 **건너뜀**으로 표시되고 경로를 명시한 경고가 표시됩니다.

## 단계

- [Access 가져오기](/ko/reference/workflow-steps/import/import-access/)
- [Alteryx YXDB 가져오기](/ko/reference/workflow-steps/import/import-alteryx-yxdb/)
- [아카이브 가져오기](/ko/reference/workflow-steps/import/import-archive/)
- [Avro 가져오기](/ko/reference/workflow-steps/import/import-avro/)
- [CSV 가져오기](/ko/reference/workflow-steps/import/import-csv/)
- [Delta Lake 가져오기](/ko/reference/workflow-steps/import/import-delta/)
- [DB2 추출 가져오기](/ko/reference/workflow-steps/import/import-db2-extract/)
- [Import dBASE 단계](/ko/reference/workflow-steps/import/import-dbf/)
- [Excel 가져오기](/ko/reference/workflow-steps/import/import-excel/)
- [Import Delimited 단계](/ko/reference/workflow-steps/import/import-delimited/)
- [외부 데이터베이스 테이블 가져오기](/ko/reference/workflow-steps/import/import-external-database-tables/)
- [고정 너비 가져오기](/ko/reference/workflow-steps/import/import-fixed-width/)
- [Google 스프레드시트 가져오기](/ko/reference/workflow-steps/import/import-google-spreadsheet/)
- [Import HDF 단계](/ko/reference/workflow-steps/import/import-hdf/)
- [JSON 가져오기](/ko/reference/workflow-steps/import/import-json/)
- [Kafka 가져오기](/ko/reference/workflow-steps/import/import-kafka/)
- [Monday 가져오기](/ko/reference/workflow-steps/import/import-monday/)
- [MongoDB 가져오기](/ko/reference/workflow-steps/import/import-mongodb/)
- [ORC 가져오기](/ko/reference/workflow-steps/import/import-orc/)
- [Parquet 가져오기](/ko/reference/workflow-steps/import/import-parquet/)
- [Import Project Table 단계](/ko/reference/workflow-steps/import/import-project-table/)
- [Import Project Variables 단계](/ko/reference/workflow-steps/import/import-project-variables/)
- [Import Quandl 단계](/ko/reference/workflow-steps/import/import-quandl/)
- [Import Singer Source 단계](/ko/reference/workflow-steps/import/import-singer/)
- [Import SPSS 단계](/ko/reference/workflow-steps/import/import-spss/)
- [SQL 가져오기](/ko/reference/workflow-steps/import/import-sql/)
- [Import Stata 단계](/ko/reference/workflow-steps/import/import-stata/)
- [XML 가져오기](/ko/reference/workflow-steps/import/import-xml/)
- [테이블 복원](/ko/reference/workflow-steps/import/restore-tables/)
