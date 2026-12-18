---
title: 보고서 단계
description: Typst 템플릿과 표 형식 데이터로 서식이 지정된 PDF 보고서를 렌더링하는 워크플로 단계입니다.
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/index.md
---

Typst 템플릿과 표 형식 데이터로 서식이 지정된 PDF 보고서를 렌더링하는 워크플로 단계입니다. 템플릿은 워크스페이스의 보고서 Git 저장소에 있는 폴더이며, 템플릿 편집기에서 작성하고 미리 봅니다.

## 단계

- [Report Single](/ko/reference/workflow-steps/reports/report-single/) 단계
- [Reports Batch](/ko/reference/workflow-steps/reports/reports-batch/) 단계
- [보고서: 패키지 매크로](/ko/reference/workflow-steps/reports/report-packaged-macro/) 단계

## 템플릿 작성

- [보고서 개발자 가이드](/ko/reference/workflow-steps/reports/typst-templates/) — 편집기, 템플릿이 받는 것, Git의 파일, 워크스페이스 테마, 보고서 라이브러리, 글꼴과 제한, 쿡북입니다.

## 보고서 구성 요소

변환된 Alteryx 보고 워크플로는 다음 단계로 문서를 조립합니다. Chart, Image, Map, Table, Text 단계는 각각 보고서의 한 부분을 렌더링하고, Layout, Visual Layout, Overlay 단계는 각 부분을 배치하며, Render 단계는 구성된 결과를 PDF로 기록합니다.

- [Report Chart](/ko/reference/workflow-steps/reports/report-chart/) 단계
- [Report Image](/ko/reference/workflow-steps/reports/report-image/) 단계
- [Report Layout](/ko/reference/workflow-steps/reports/report-layout/) 단계
- [Report Map](/ko/reference/workflow-steps/reports/report-map/) 단계
- [Report Overlay](/ko/reference/workflow-steps/reports/report-overlay/) 단계
- [Report Render](/ko/reference/workflow-steps/reports/report-render/) 단계
- [Report Table](/ko/reference/workflow-steps/reports/report-table/) 단계
- [Report Text](/ko/reference/workflow-steps/reports/report-text/) 단계
- [Report Visual Layout](/ko/reference/workflow-steps/reports/report-visual-layout/) 단계
