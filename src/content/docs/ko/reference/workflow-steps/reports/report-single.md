---
title: Report Single 단계
description: 템플릿, 데이터 소스, 구성 가능한 레이아웃 옵션을 사용하여 PlaidCloud 워크플로 단계에서 단일 PDF 보고서를 생성합니다.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/report-single.md
---

## 설명



하나 이상의 PlaidCloud 테이블 데이터를 채워 넣은 Typst 템플릿으로 PDF 보고서를 렌더링합니다. 청구서, 재무제표, 규제 신고서, 브랜드 요약 자료와 같이 서식을 갖춘 공식 보고서에 사용하십시오.

템플릿은 워크스페이스의 보고서 Git 저장소에 있는 폴더입니다. 템플릿은 레이아웃(페이지 크기, 글꼴, 고정 텍스트, 테이블 위치)을 정의하고, 입력 테이블은 가변 데이터를 제공합니다. 하나의 템플릿으로 많은 보고서(예를 들어 고객별 보고서 하나씩)를 생성해야 한다면 [Reports Batch](/ko/reference/workflow-steps/reports/reports-batch/) 단계를 비교해 보십시오.

**출력** 탭의 **보고서 템플릿**에서 템플릿을 선택하거나, **새 템플릿…** 을 선택해 스타터에서 시작하십시오. **템플릿 편집**을 선택하면 미리 보기, 테스트 렌더링, 버전 기록이 있는 편집기가 열립니다. 템플릿 작성은 [보고서 개발자 가이드](/ko/reference/workflow-steps/reports/typst-templates/)를, 단계가 넘겨주는 데이터는 [What a Template Receives](/ko/reference/workflow-steps/reports/typst-templates/what-a-template-receives/)을 참고하십시오.

템플릿이 읽는 파일이 없으면 오류가 아니라 경고입니다. 단계는 렌더링할 수 있는 부분을 렌더링하고, 경로를 명시한 경고와 함께 완료됩니다. 템플릿이 없는 경우에도 경고이지만, 이때 단계는 아무것도 렌더링하지 않습니다. 템플릿이 실행 중에 만드는 파일 경로도 같은 방식으로 대체됩니다. 파일 이름이 너무 긴 경우처럼 디스크에 둘 수 없는 경로만 렌더링을 중단하며, 데이터 파일의 빈 대체 항목 안을 데이터가 들어 있는 것처럼 읽는 템플릿도 마찬가지입니다.


## 템플릿이 읽는 이름

템플릿은 **소스** 탭의 각 소스와 **보고서 상수(고정 값)** 아래의 각 상수를 이름으로 읽습니다. 새 소스의 이름은 `new_source`, `new_source_2` 등으로 지정되며 템플릿이 그대로 읽을 수 있습니다. 담고 있는 내용을 알 수 있도록 이름을 바꾸십시오.

소스의 필터와 열 식에서는 배치 열과 같은 규칙으로 상수도 중괄호로 묶어 지정할 수 있습니다. [필터와 식에서 행의 값 사용하기](/ko/reference/workflow-steps/reports/reports-batch/#필터와-식에서-행의-값-사용하기)를 참조하십시오.


## 저장할 때 검사하는 항목

모든 소스 및 상수 이름은 다음 조건을 충족해야 합니다.

- **지정되어 있어야 합니다** — 빈 이름은 거부됩니다.
- **고유해야 합니다** — 템플릿에서는 둘 중 하나만 보이므로, 소스 두 개, 상수 두 개 또는 소스 하나와 상수 하나가 같은 이름을 공유할 수 없습니다. *Source name 'sales' is also a constant name; rename one of them.*
- **템플릿이 읽을 수 있어야 합니다** — 문자, 숫자, 밑줄만 사용하며 문자 또는 밑줄로 시작해야 합니다. *Constant name 'fiscal year' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*
- **템플릿이 예약한 단어가 아니어야 합니다** — `True`, `False`, `None`, `true`, `false`, `none`, `not`, `self`는 데이터가 아닌 다른 것으로 읽힙니다. *Source name 'self' is a word the template reserves, so it can't be read as a name.*


## 템플릿이 실행할 수 없는 것

템플릿은 자체 비공개 폴더에서 렌더링되므로 해당 보고서 밖으로 접근할 수 없습니다. 워크스페이스의 보고서 저장소에 있는 파일만 읽고, 파일을 쓸 수 없으며, 패키지를 다운로드할 수 없습니다. `qr`과 `barcode`의 바탕이 되는 바코드 패키지처럼 PlaidCloud가 제공하는 것만 로드됩니다.

템플릿이 요청한 파일이 저장소에 없거나 디스크에 둘 수 없는 경로이면 해당 경로를 명시한 경고가 표시되고 빈 대체 항목이 사용됩니다. [Template Files in Git](/ko/reference/workflow-steps/reports/typst-templates/files-in-git/#가져오기-이미지-데이터-파일)을 참고하십시오.

## 각 실행은 이전 PDF를 대체합니다

보고서를 렌더링하기 전에 단계는 지난 실행이 같은 경로에 남긴 파일을 제거합니다. 실패했거나 시작되지 않은 보고서는 이후 단계가 이번 실행의 결과로 전달할 이전 PDF를 남기지 않습니다. 제거할 수 없는 파일은 새 파일로 덮어씁니다. [Reports Batch](/ko/reference/workflow-steps/reports/reports-batch/)도 행마다 같은 작업을 합니다.

렌더링할 템플릿이 없는 단계도 이전 파일을 제거합니다. 템플릿을 선택하지 않았거나, 이번 실행의 변수로 경로를 확인할 수 없거나, Typst 템플릿이 아니거나, 저장소에 없는 경우입니다. 단계는 아무것도 렌더링하지 않고 경고와 함께 완료됩니다. 덮어쓸 새 PDF가 없으므로 이전 파일을 제거할 수 없으면 단계가 실패합니다.

## 실행이 일찍 중단될 때

단계의 실행이 끝나기 전에 중단되고 다시 시도해도 다시 중단되면(예: 메모리 부족), [Reports Batch](/ko/reference/workflow-steps/reports/reports-batch/#행이-실패할-때)와 마찬가지로 오류가 그 사유를 알려 줍니다.


## 예제

아직 예제가 없습니다...
