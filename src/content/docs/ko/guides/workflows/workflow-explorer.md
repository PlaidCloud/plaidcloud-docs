---
title: 워크플로 탐색기
description: PlaidCloud 워크플로 탐색기를 사용하여 워크플로 세부 정보, 단계 구성, 실행 이력, 종속성 정보를 확인합니다.
sidebar:
  order: 1.1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/workflow-explorer.md
---

워크플로 안의 세부 정보를 보려면 프로젝트에서 워크플로를 찾아 두 번 클릭하여 탐색기에서 엽니다.

![워크플로 탐색기](/images/workflow_explorer.png)

여기에서 워크플로 단계를 관리할 수 있습니다. 워크플로 단계를 만들거나 기존 단계를 수정하고, 순서를 변경하고, 단계를 실행하는 등의 작업이 가능합니다.

## 단계 만들기

**단계 만들기**를 클릭하고 단계 유형을 선택합니다. 이 메뉴는 고급 워크플로 캔버스의 [단계 팔레트](/ko/guides/workflows/advanced-workflows/#단계-팔레트)와 같은 폴더에 단계 유형을 분류하며, 프로젝트의 **단계** 탭에서도 **새로 만들기** → **새 단계**에서 같은 메뉴를 제공합니다. 목록에서 단계 하나를 선택한 경우, 새 Table Extract, Table Inner Join, Table Outer Join, Table Anti Join, Table Cross Join 또는 Table Lookup 단계는 선택한 단계가 기록하는 테이블에서 시작합니다. 그 테이블이 새 단계의 소스가 되며(조인 또는 조회의 경우 왼쪽 테이블), 열은 **소스 검사**가 채울 때와 같이 채워집니다. 양식 맨 아래의 참고 문구에 이 내용이 표시됩니다. 새 단계가 다른 대상을 읽어야 한다면 소스를 변경하십시오. 단계를 저장하기 전에는 아무것도 저장되지 않습니다.

## 단계 섹션 크기 조정

단계 양식의 **일반** 탭, 소스 필터가 결과 필터 위쪽에 있는 **필터** 탭, Allocation Split의 **드라이버 필터**, Table Inner Join, Table Outer Join, Table Anti Join, Table Lookup의 **출력** 탭, Table Create with Data의 **설정** 탭, 그리고 SQL 추출, TM1: 큐브 쿼리, User Defined Transform 같은 단계의 **소스** 탭에서는 설정이 주 테이블 또는 편집기 하나 위쪽에 있고, 둘 사이에 막대가 있습니다. 막대를 드래그하면 테이블이나 편집기, 또는 설정에 더 많은 공간을 줄 수 있습니다. 막대를 두 번 클릭하면 기본값으로 돌아갑니다.

설정한 크기는 이 브라우저에 기억됩니다. 주 테이블 또는 편집기는 최소 6개 행을 화면에 유지합니다. 창이 너무 낮으면 먼저 막대 위쪽의 설정이 더 작은 영역에서 스크롤되고, 그래도 6개 행을 둘 공간이 남지 않을 때만 탭이 스크롤됩니다. 조인의 필드 맵은 행 수만큼의 높이이며, 2개에서 6개 행까지이고 그보다 많으면 스크롤됩니다.
