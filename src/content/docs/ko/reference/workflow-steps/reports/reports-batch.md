---
title: Reports Batch 단계
description: PlaidCloud 워크플로 단계에서 배치 PDF 보고서를 생성하여, 서로 다른 데이터 입력을 가진 템플릿으로 여러 보고서를 만듭니다.
sidebar:
  order: 2
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/reports-batch.md
---

## 설명



제어 테이블을 기반으로 하나의 Typst 템플릿에서 여러 PDF 보고서를 렌더링합니다. 제어 테이블의 행마다 보고서가 하나씩 생성되며, 각 행의 열 값이 해당 보고서를 렌더링할 때 매개변수로 사용됩니다.

일반적인 용도는 고객 명세서(고객당 PDF 하나), 사업부별 재무제표(사업부당 PDF 하나), 청구서(주문당 PDF 하나)입니다. 일회성 보고서를 생성하려면 [Report Single](/ko/reference/workflow-steps/reports/report-single/) 단계를 비교해 보십시오.

템플릿은 워크스페이스의 보고서 Git 저장소에 있는 폴더입니다. **출력** 탭의 **보고서 템플릿**에서 템플릿을 선택하거나, **새 템플릿…** 을 선택해 스타터에서 시작하십시오. **템플릿 편집**을 선택하면 편집기가 열리며, 행 메뉴로 모든 배치 행을 미리 볼 수 있습니다. 템플릿 작성은 [보고서 개발자 가이드](/ko/reference/workflow-steps/reports/typst-templates/)를, 배치 행이 템플릿에 전달되는 방식은 [What a Template Receives](/ko/reference/workflow-steps/reports/typst-templates/what-a-template-receives/#배치-행마다-보고서-하나)을 참고하십시오.

템플릿이 읽는 파일이 없으면 오류가 아니라 경고입니다. 각 행은 렌더링할 수 있는 부분을 렌더링하고, 단계는 경로를 명시한 경고와 함께 완료됩니다. 템플릿이 없는 경우에도 경고이지만, 이때 단계는 아무것도 렌더링하지 않습니다. 템플릿이 실행 중에 만드는 파일 경로도 같은 방식으로 대체됩니다. 파일 이름이 너무 긴 경우처럼 디스크에 둘 수 없는 경로만 렌더링을 중단하며, 데이터 파일의 빈 대체 항목 안을 데이터가 들어 있는 것처럼 읽는 템플릿도 마찬가지입니다.


## 템플릿이 읽는 이름

템플릿은 **열** 탭의 각 소스와 **소스** 탭의 **배치 레코드 값 데이터 소스** 매핑의 각 대상 열을 이름으로 읽습니다. 상수 섹션은 없으며, 각 배치 행이 해당 보고서에 대한 템플릿의 값을 제공합니다. 새 소스의 이름은 `new_source`, `new_source_2` 등으로 지정되며 템플릿이 그대로 읽을 수 있습니다.


## 저장할 때 검사하는 항목

모든 소스 및 배치 열 이름은 지정되어 있고, 고유하며, 템플릿이 읽을 수 있어야 합니다. 이는 [Report Single](/ko/reference/workflow-steps/reports/report-single/) 단계와 같은 규칙이며, 상수 대신 배치 열에 적용됩니다. *Batch column name 'unit id' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*

배치 소스 테이블을 선택했지만 배치 매핑이 비어 있는 상태로 저장하면, 채우기를 실행한 것처럼 해당 테이블에서 매핑이 채워집니다.


## 템플릿이 실행할 수 없는 것

템플릿은 워크스페이스의 보고서 저장소에 있는 파일만 읽고, 파일을 쓸 수 없으며, 패키지를 다운로드할 수 없습니다. 이는 [Report Single](/ko/reference/workflow-steps/reports/report-single/#템플릿이-실행할-수-없는-것)과 같습니다.


## 빈 배치 테이블

배치 소스 테이블에 행이 없으면 단계는 배치 테이블을 명시한 경고와 함께 성공적으로 완료되며, 보고서는 생성되지 않습니다.

## 행이 실패할 때

보고서가 실패한 행이 있어도 다른 행은 계속 PDF를 렌더링합니다. 그런 다음 단계는 실패한 각 행을 행 번호, 만들 수 있는 경우 파일 이름, 사유로 명시하는 오류와 함께 끝납니다. 예: *1 report rows not rendered: row 3 (…): …; 2 report rows not rendered: row 14 (…): …; row 39 (…): …*. 단계는 배치를 여러 부분으로 나누어 렌더링하며, 오류의 각 개수는 배치 전체가 아니라 한 부분에 해당합니다. 행 번호는 0부터 시작하며, 단계가 배치 테이블을 읽는 순서를 따릅니다. 오류가 길면 잘릴 수 있으므로 실패한 모든 행이 명시되지 않을 수 있습니다.

행의 보고서를 렌더링하기 전에 단계는 그 행의 마지막 실행이 같은 경로에 남긴 파일을 제거하므로, 실패한 행이 이후 단계가 이번 실행의 결과로 전달할 이전 PDF를 남기지 않습니다. 렌더링할 템플릿이 없으면 모든 행의 이전 파일이 제거되고 아무것도 렌더링되지 않습니다. [각 실행은 이전 PDF를 대체합니다](/ko/reference/workflow-steps/reports/report-single/#각-실행은-이전-pdf를-대체합니다)를 참조하십시오.

실행의 일부가 끝나기 전에 중단되고 다시 시도해도 다시 중단되면(예: 메모리 부족 또는 시작 실패), 오류에 그 사유가 표시되며 메모리 부족인 경우 메모리 한도도 함께 표시됩니다. 또한 실행의 해당 부분이 렌더링 중이던 행의 개수와 그중 처음 최대 세 개의 행 번호도 알려 줍니다. 그 행 중 일부는 이미 PDF가 생성되었을 수 있습니다.


## 예제

아직 예제가 없습니다...
