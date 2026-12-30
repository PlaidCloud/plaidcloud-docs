---
title: 보고서 개발자 가이드
description: Report Single 또는 Reports Batch 단계용 Typst 템플릿을 작성하고, 워크스페이스의 보고서 Git 저장소에 보관하며, PlaidCloud의 보고서 라이브러리와 테마로 렌더링합니다.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/index.md
---

[Report Single](/ko/reference/workflow-steps/reports/report-single/) 또는 [Reports Batch](/ko/reference/workflow-steps/reports/reports-batch/) 단계는 문서용 마크업 언어인 [Typst](https://typst.app/)로 작성한 템플릿으로 각 PDF를 렌더링합니다. 템플릿은 워크스페이스의 **reports** Git 저장소에 있는 폴더이므로, 저장할 때마다 비교하고 복원할 수 있는 버전이 만들어집니다.

이 가이드는 PlaidCloud가 추가한 부분만 다룹니다. 편집기, 템플릿이 받는 데이터, Git의 파일, 워크스페이스 테마, `/plaid/v1` 라이브러리입니다. PlaidCloud는 Typst 0.15.1로 렌더링합니다. 언어 자체는 Typst의 공식 문서를 참고하십시오. [튜토리얼](https://typst.app/docs/tutorial/), [레퍼런스](https://typst.app/docs/reference/), 그리고 [스크립팅](https://typst.app/docs/reference/scripting/)과 [테이블](https://typst.app/docs/reference/model/table/) 페이지가 있습니다. Typst 사이트에는 최신 릴리스 내용이 표시되므로, 그곳의 페이지가 실제 동작과 다르면 [변경 내역](https://typst.app/docs/changelog/0.15.1/)을 읽어 보십시오.

- [What a Template Receives](/ko/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) — `data`, 변수, 상수, 행 선택기입니다.
- [Template Files in Git](/ko/reference/workflow-steps/reports/typst-templates/files-in-git/) — 폴더, 가져오기, 이미지, 기록, 저장 권한입니다.
- [The Workspace Theme](/ko/reference/workflow-steps/reports/typst-templates/workspace-theme/) — 로고, 색상, 글꼴, 용지, 바닥글입니다.
- [The Report Library](/ko/reference/workflow-steps/reports/typst-templates/library-reference/) — 서식 지정, 페이지 구성 요소, `keep-table`, `qr`, `barcode`, 차트입니다.
- [Fonts, Limits and Warnings](/ko/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/) — 렌더러가 갖춘 것, 한계, 각 경고의 의미입니다.
- [Report Cookbook](/ko/reference/workflow-steps/reports/typst-templates/cookbook/) — 스타터별 레시피입니다.

템플릿이 읽는 파일이 없는 경우는 오류가 아니라 경고입니다. 단계는 렌더링할 수 있는 부분을 렌더링하고, 경로를 명시한 경고와 함께 완료됩니다. 템플릿이 없는 경우에도 경고이지만, 이때 단계는 아무것도 렌더링하지 않습니다. 필드 등을 이용해 템플릿이 실행 중에 만드는 파일 경로도 같은 방식으로 대체됩니다. 파일 이름이 너무 긴 경우처럼 디스크에 둘 수 없는 경로만 렌더링을 중단하며, 누락된 데이터 파일의 빈 대체 항목 안을 데이터가 들어 있는 것처럼 읽는 템플릿도 마찬가지입니다. 필드 이름 오타처럼 템플릿 자체의 실수는 오류이며, 편집기에 해당 줄과 함께 표시됩니다.

## 시작하기

1. Report Single 또는 Reports Batch 단계에서 **출력** 탭을 엽니다. **보고서 템플릿** 그룹에 **보고서 템플릿** 목록이 있고, 그 옆에 **템플릿 편집**과 **새 템플릿…** 이 있습니다.
2. **새 템플릿…** 을 선택합니다. 워크스페이스 Git에 기여할 권한이 없으면 이 버튼은 *Changing report templates needs permission to contribute to the workspace's Git.*라는 툴팁과 함께 비활성화됩니다.
3. **새 보고서 템플릿**에서 **시작 기준** 아래의 스타터를 선택하고, **워크스페이스 보고서 저장소의 폴더**에 만들 폴더를 입력한 다음 **만들고 열기**를 선택합니다. 대화 상자에는 만들 파일이 *Will create statement/main.typ*과 같이 표시됩니다. 이미 파일이 들어 있는 폴더이면 먼저 *statement already holds a template. Replace it?*라고 묻고, **바꾸기**를 선택하면 그 폴더의 다른 파일이 삭제됩니다.
4. `main.typ`를 편집합니다. 입력을 멈추면 잠시 후 미리 보기가 다시 그려지며, **미리보기 새로 고침**을 선택하면 즉시 다시 그려집니다.
5. **저장**을 선택하면 변경된 파일이 사용자 이름으로 하나의 버전으로 커밋됩니다.
6. **테스트 렌더링**을 선택하면 실제 PDF 하나를 다운로드하고, **테스트 메일 받기**를 선택하면 본인에게 이메일로 보냅니다.
7. 단계로 돌아가 **보고서 템플릿**에서 폴더를 선택합니다.

### 스타터

**이 단계의 데이터에서**를 제외한 모든 스타터는 워크스페이스 테마를 사용하므로 로고, 색상, 바닥글이 이미 맞게 설정되어 있으며, **레이블**은 레이블 자체가 작은 페이지이므로 테마의 글꼴과 색상만 사용합니다. 대화 상자의 각 스타터 카드에는(아이콘을 유지하는 **이 단계의 데이터에서** 제외) 워크스페이스 테마에 샘플 데이터로 그린 첫 페이지가 표시되며, 테마를 변경하면 다시 그려집니다. 각 스타터의 아이디어는 [Report Cookbook](/ko/reference/workflow-steps/reports/typst-templates/cookbook/)에서 볼 수 있습니다.

| 스타터 | 제공하는 것 |
|---|---|
| **명세서** | PDF 하나에 고객 한 명: 항목, 잔액, 조건. |
| **송장** | 청구 대상, 품목, 세금, 지불할 총액. |
| **레터** | 레터헤드, 주소 블록, 병합된 단락. |
| **표 형식 보고서** | 모든 페이지에서 헤더가 반복되는 제목이 있는 테이블. |
| **표지 페이지** | 어떤 묶음 앞에도 놓을 수 있는 표지. |
| **경영 보고서** | 표지에 이어 데이터의 각 섹션별 요약 테이블이 나오며, 숫자 열과 텍스트 열이 있는 각 테이블 아래에 막대 차트가 있습니다. |
| **레이블** | 행마다 텍스트와 바코드가 있는 100 × 60 mm 레이블 하나. |
| **비어 있음** | 테마, 제목 하나, 필드를 읽는 방법을 보여 주는 한 줄. |
| **이 단계의 데이터에서** | 단계 데이터의 모든 필드를 여백 2 cm의 자체 A4 페이지에 초안으로 배치함. |

**이 단계의 데이터에서**는 단계의 소스, 변수, 상수를 읽으므로 단계에서 대화 상자를 열 때만 나타납니다.

### 템플릿 열기 또는 입력

**템플릿 편집**은 목록에 표시된 템플릿을 엽니다. **보고서 템플릿** 목록의 첫 항목은 비어 있으며 *Pick a template*이라고 표시됩니다. 그 뒤의 항목은 보고서 저장소에서 `main.typ`가 있는 폴더입니다. **경로 입력…** 은 **템플릿 경로**를 열며, 여기에 템플릿의 폴더나 `statement/main.typ`와 같은 메인 파일을 입력하고 **이 경로 사용**을 선택합니다. 경로에는 `{year}/statement`처럼 단계가 실행될 때 채워지는 `{name}` 변수를 넣을 수 있습니다. 이런 경로는 하나의 템플릿이 아니므로, **템플릿 편집**은 그 경로가 가리키는 폴더를 편집하라고 안내합니다.

## 편집기

**보고서 템플릿** 창에는 파일, 단계의 필드, 미리 보기, 발견된 문제가 표시됩니다.

| 부분 | 기능 |
|---|---|
| **저장**, **기록** | **저장**은 변경된 파일을 커밋합니다. [**기록**](/ko/reference/workflow-steps/reports/typst-templates/files-in-git/#기록-비교-복원)은 버전을 나열합니다. |
| **테스트 렌더링**, **테스트 메일 받기** | 단계의 데이터를 PDF로 렌더링하여 다운로드하거나 본인에게만 이메일로 보냅니다. |
| **워크스페이스 테마** | [테마 편집기](/ko/reference/workflow-steps/reports/typst-templates/workspace-theme/)를 엽니다. |
| **삽입** | 커서 위치에 스니펫을 추가하며 Alt+I로도 열 수 있습니다. **QR 코드**, **바코드**, **차트**(**막대 차트**, **선 차트**, **원형 차트**, **도넛 차트** 또는 **스파크라인**), **합계 테이블**, **머리글 및 바닥글**이 있습니다. 스니펫은 단계에 필드가 있으면 그 필드를 읽으며, 코드는 링크나 ID처럼 보이는 첫 번째 필드를 사용하며, 없으면 첫 번째 필드를 사용합니다. |
| **파일** | 템플릿의 폴더이며 **새 파일**, **이미지 업로드**, **다운로드**가 있습니다. 워크스페이스 테마의 파일도 *_theme/theme.json (workspace theme)*과 같이 나열됩니다. **다운로드**에서는 **템플릿 및 샘플 데이터 (.zip)** 항목을 제공합니다. `plaid/v1` 라이브러리와 `sample.json`이 포함된 저장된 폴더이므로 표준 Typst 명령줄 도구로 컴파일됩니다. |
| **필드** | 단계의 소스, **변수**, **상수**이며 **필드 검색**이 있습니다. 필드를 클릭하면 커서 위치에 삽입됩니다. |
| **미리 보기** | 행 선택기와 함께 렌더링 결과의 첫 페이지들을 표시합니다. 렌더링에 오류가 없으면 제목 옆에 *현재 컴파일러에서 확인됨*이 나타나고, 위에 마우스를 올리면 Typst 버전이 표시됩니다. |
| **문제 및 경고** | 문제마다 한 줄이 있으며 **종류**(**오류** 또는 **경고**), **위치**, **메시지**가 표시됩니다. 줄을 열면 파일의 해당 위치로 이동합니다. **Weave로 수정**은 선택한 오류에 적용됩니다. |

### Weave로 수정

**문제 및 경고**에서 오류를 선택한 다음 **Weave로 수정**을 선택합니다. Weave는 화면의 파일과 오류를 받고, 수정한 파일이 편집기의 텍스트를 실행 취소 한 단계로 대체하며 변경 내용을 설명하는 참고가 함께 표시됩니다. 아무것도 저장되지 않으므로 변경 내용을 검토한 다음 **저장**을 선택하십시오. 이 버튼은 열려 있는 파일의 오류에만 작동하며 경고에는 작동하지 않고, **저장**에 필요한 권한이 있어야 합니다. Weave가 작업하는 동안 파일을 편집하면 Weave의 수정은 적용되지 않습니다. 워크스페이스에 Weave가 없으면 다음 메시지가 표시됩니다. *이 워크스페이스에서는 Weave를 사용할 수 없습니다.* AI 기능이 꺼져 있거나 사용 한도에 도달했거나 제공업체 오류가 발생하는 등 그 밖의 실패에는 *Weave가 이 파일을 수정하지 못했습니다.* 메시지가 표시됩니다.

### 미리 보기, 테스트 렌더링, 테스트 메일 받기

세 가지 모두 저장하지 않은 편집 내용을 실행하며, 단계 자체의 설정은 저장 여부와 관계없이 폼에 있는 그대로 읽습니다.

- 미리 보기는 최대 처음 다섯 페이지를 그리며, 더 있으면 *Showing the first 3 of 12 pages.*라고 표시됩니다.
- **테스트 렌더링**은 실제 PDF 하나를 렌더링하여 다운로드합니다. 문서 계정에는 아무것도 기록되지 않습니다.
- **테스트 메일 받기**는 단계가 렌더링하는 것과 같은 방식으로 행을 렌더링하여 PlaidCloud 계정의 주소로 본인에게만 PDF를 이메일로 보냅니다. 제목은 *Test: statement, row 1*로 표시되고, 경고는 이메일에 나열됩니다. 계정에 이메일 주소가 없으면 거부됩니다.

미리 보기, **테스트 렌더링**, **테스트 메일 받기**는 각 테이블의 처음 100개 행을 읽고, [Fonts, Limits and Warnings](/ko/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#제한)에 나온 대화형 시간 제한에서 멈춥니다. 단계를 실행하면 모든 행을 읽습니다.

### 저장

**저장**은 변경된 모든 파일을 하나의 버전으로 커밋합니다. 폴더를 연 뒤에 다른 사람이 저장했다면 *The template changed since you opened it.*라며 거부됩니다. 그러면 경고에 **내 편집 내용을 유지하고 다시 불러오기**가 나타나며, 이를 선택하면 상대방의 버전을 읽으면서 편집기의 내 편집 내용은 유지합니다. 저장은 최대 200개 파일과 5 MB까지 가능합니다.
