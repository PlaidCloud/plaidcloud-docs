---
title: 프로젝트
description: PlaidCloud 프로젝트를 설정하고 관리하여 워크플로, 테이블, 데이터 가져오기 및 기타 분석 개체를 목적별로 정리합니다.
sidebar:
  label: 프로젝트
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/projects/index.md
---

**프로젝트**는 PlaidCloud의 작업 단위입니다. 각 프로젝트는 자체 데이터, 워크플로, 차원, 감사 기록을 소유합니다. 프로젝트끼리는 상태를 공유하지 않고 서로 격리되어 있으므로, 서로 다른 분석, 비즈니스 프로세스, 데이터 제품을 구분하는 자연스러운 경계가 됩니다.

대부분의 팀은 분석 영역마다 프로젝트 하나로 시작합니다. 인건비 배부용 프로젝트, 매출 분석용 프로젝트, 월 마감용 프로젝트처럼 팀이 업무를 구분하는 방식에 맞추면 됩니다.

## 이 섹션의 내용

- [프로젝트 관리](/ko/guides/projects/managing-projects/) — 워크스페이스에서 프로젝트를 만들고, 구성하고, 정리합니다
- [Data Foundation: Common Finance Model](/ko/guides/projects/data-foundation/) — 여러 ERP 시스템과 인스턴스의 ERP 데이터를 직접 연결로 가져와, 보고서, 지표, AI 에이전트가 모두 읽는 하나의 Common Finance Model로 통합합니다
- [Data Foundation 시작하기](/ko/guides/projects/data-foundation-getting-started/) — 새 프로젝트에서 데이터가 로드되고 검사를 마쳐 인계된 모델까지의 단계입니다
- [Data Foundation 검증과 월말 마감](/ko/guides/projects/data-foundation-proof/) — 모든 로드를 뒷받침하는 다섯 가지 보증, 각 시스템의 최신 상태, 월 마감, 프로젝트에 조치가 필요함을 알리는 알림을 다룹니다
- [Data Foundation 대시보드, 지표 및 분석 경로](/ko/guides/projects/data-foundation-dashboards/) — 모든 Data Foundation 프로젝트에 제공되는 18개 대시보드, 이를 볼 수 있는 사용자, Weave가 답변에 사용하는 지표와 분석 경로를 다룹니다
- [MCP로 연결된 AI 에이전트와 Data Foundation 사용](/ko/integrations/ai-coding-agents/data-foundation/) — AI 에이전트나 REST API로 프로젝트의 현재 상태를 확인하고, 재무제표 수치를 설명하고, 월말 코멘터리 초안을 작성하고, 프로젝트의 질문에 답하게 합니다
- [Cost to Serve](/ko/guides/projects/cost-to-serve/) — 영업 비용을 활동별로 고객에게 배분하고, 고객 서비스 비용을 뺀 이후의 마진을 확인합니다
- [Operational Transfer Pricing](/ko/guides/projects/operational-transfer-pricing/) — 각 엔터티의 이익 수준을 정책 범위와 대조해 검사하고 조정액을 확인합니다
- [프로젝트 홈](/ko/guides/projects/project-home/) — 프로젝트를 한눈에 확인하고 변수, 일정, 액세스, 데이터 기본값, 앱을 관리합니다
- [데이터 모델 및 프로젝트 요소](/ko/guides/projects/data-model/) — 테이블이 공유하는 열을 한 번만 설명하고, 어떤 테이블이 이를 공유하는지 확인합니다
- [변경된 내용](/ko/guides/projects/what-changed/) — 기간 동안 누가 또는 무엇이 프로젝트를 변경했는지 확인하고, 항목을 되돌리고, 감사 보고서를 발행합니다
- [프로젝트 보기](/ko/guides/projects/viewing-projects/) — 기존 프로젝트를 찾아서 열고, 프로젝트에서 실행되고 변경되는 내용을 확인합니다
- [계층 관리](/ko/guides/projects/managing-hierarchies/) — 많은 프로젝트를 정리하기 위한 폴더 구조입니다
- [테이블 및 뷰 관리](/ko/guides/projects/managing-tables-and-views/) — 프로젝트 내부의 데이터 계층입니다
- [데이터 편집기 관리](/ko/guides/projects/managing-data-editors/) — 프로젝트 데이터를 수정할 수 있는 사용자를 지정합니다
- [프로젝트 로그 보기](/ko/guides/projects/viewing-the-project-log/) — 변경 사항의 감사 추적입니다
- [프로젝트 보관](/ko/guides/projects/archive-a-project/) — 완료된 작업을 삭제하지 않고 보존합니다
- [이동 경로와 링크](/ko/guides/projects/breadcrumbs-and-shareable-links/) — 어느 창에서든 상위로 이동하고, 보고 있는 항목의 링크를 공유합니다
- [프로젝트 비교 및 병합](/ko/guides/projects/compare-and-merge-projects/) — 두 프로젝트를 비교하고 변경 사항을 선택적으로 복사합니다
- [이식 가능한 형식으로 내보내기](/ko/guides/projects/export-to-portable-format/) — 프로젝트를 플랫폼 밖에서 실행되는 독립형 Python + DuckDB 프로그램으로 패키징합니다
- [스토리지 관리](/ko/guides/projects/managing-storage/) — 워크스페이스가 저장하는 데이터를 확인하고, 테이블의 기록 보관 기간을 설정합니다
- [레이블로 작업 정리](/ko/guides/projects/organizing-with-labels/) — 목록에서 레이블을 선택하고, 색을 지정하고, 한곳에서 이름 바꾸기, 병합, 삭제를 합니다
- [링크 공유](/ko/guides/projects/sharing-links/) — 주소 표시줄의 링크를 복사하여 프로젝트, 워크플로, 테이블 또는 차원을 바로 엽니다

## 관련 항목

- [개념](/ko/get-started/concepts/) — 프로젝트가 워크스페이스, 멤버, 더 넓은 데이터 모델과 어떻게 연결되는지 설명합니다
- [워크플로](/ko/guides/workflows/) — 프로젝트 안에서 동작하는 자동화 기본 요소입니다
- [액세스 관리](/ko/administration/access/) — 프로젝트를 보고 편집할 수 있는 사용자를 제어하는 워크스페이스 수준의 설정입니다
