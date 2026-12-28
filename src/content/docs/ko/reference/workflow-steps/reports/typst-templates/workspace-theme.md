---
title: The Workspace Theme
description: 워크스페이스의 모든 테마 적용 Typst 보고서 템플릿이 공유하는 로고, 회사 이름, 색상, 글꼴, 용지 크기, 여백, 바닥글을 설정하는 방법과 템플릿이 이를 읽는 방법입니다.
sidebar:
  order: 6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/workspace-theme.md
---

워크스페이스 테마는 보고서 저장소의 `_theme/theme.json` 파일 하나입니다. `#show: themed`로 시작하는 모든 템플릿은 머리글, 바닥글, 글꼴, 용지, 여백을 이 파일에서 가져오므로, 변경 사항은 해당하는 모든 보고서의 다음 렌더링에 반영됩니다. **레이블**과 **이 단계의 데이터에서**를 제외한 모든 스타터가 이렇게 하며, 이 둘은 자체 페이지를 설정합니다.

템플릿 편집기에서 **워크스페이스 테마**로 엽니다. **워크스페이스 보고서 테마** 창은 왼쪽에 필드를, 오른쪽에 **샘플 페이지**를 표시합니다. *Used by 4 templates. They pick up changes on their next render.*는 `themed`를 쓰든 쓰지 않든 `main.typ`가 있는 템플릿 폴더의 수를 센 것입니다. **표시할 템플릿** 아래에서 **기본 제공 샘플**이나 폴더 중 하나(*statement (with no data)*)를 선택하면 내 템플릿에 적용된 테마를 볼 수 있습니다.

## 필드

| 그룹 | 필드 | `theme.json` 키 | 기본값 |
|---|---|---|---|
| **브랜드** | **로고** | `logo` | 없음. `_theme` 폴더에 있는 이미지의 파일 이름입니다. |
| **브랜드** | **회사 이름** | `company` | 비어 있음. 머리글 오른쪽에 표시됩니다. |
| **색상** | **기본 색상** | `primary` | `#1f4e79`. 제목과 회사 이름입니다. |
| **색상** | **강조색** | `accent` | `#c55a11`. 템플릿이 그리는 선과 강조 표시에 사용됩니다. |
| **색상** | **차트 색상** | 없음 | 필드가 아닙니다. 여덟 개의 견본으로 이루어진 한 줄이며, 라이브러리의 차트가 사용하는 색상을 계열마다 하나씩 보여 주는 미리 보기입니다. 계열 1과 2는 **기본 색상**과 **강조색**을 변경하면 따라 바뀌고, 계열 3~8은 고정되어 있습니다. |
| **색상** | **텍스트** | `text` | `#222222`. 본문 텍스트입니다. |
| **유형 및 페이지** | **제목** | `heading_font` | DejaVu Sans |
| **유형 및 페이지** | **본문** | `body_font` | DejaVu Sans |
| **유형 및 페이지** | **용지** | `paper` | `a4`. 편집기는 `a4`, `us-letter`, `us-legal`, `a3`, `a5`를 제공합니다. |
| **유형 및 페이지** | **여백** | `margins` | `20mm` |
| **바닥글** | **바닥글 텍스트** | `footer_text` | 비어 있음. 바닥글 왼쪽에 표시됩니다. |
| **바닥글** | **페이지 번호** | `page_numbers` | 켜짐: 바닥글 오른쪽에 *Page 2 of 3*이 표시됩니다. |

- 템플릿의 차트는 첫 번째 계열을 **기본 색상**으로, 두 번째 계열을 **강조색**으로 그린 다음 고정된 여섯 가지 색상을 사용하므로, 테마를 변경하면 차트 색도 바뀝니다. 자체 `colors`를 전달하는 차트는 그 색을 유지합니다. [차트](/ko/reference/workflow-steps/reports/typst-templates/library-reference/#차트)를 참조하십시오.
- **로고 업로드**는 이미지를 즉시 버전으로 `_theme`에 추가하고 **로고**에 그 이름을 채웁니다. *Save the theme to use it.*
- **theme.json 직접 편집**은 필드가 없는 키를 다루기 위해 파일의 텍스트로 전환하고 다시 돌아옵니다. `page_label`과 `page_of`에는 필드가 없습니다. 이 둘은 *Page 2 of 3*의 `Page`와 `of`라는 단어이며, 다른 언어로 쓰는 워크스페이스를 위한 것입니다. 파일이 올바른 JSON이 아니거나, 객체가 아니거나, 필드로 표시할 수 없는 값이 있으면 텍스트로 열립니다.
- **버리기**는 편집 내용을 버립니다. **테마 저장**은 `theme.json`을 하나의 버전으로 커밋합니다.
- 색상은 `#rgb` 또는 `#rrggbb`로 작성합니다. **용지**는 Typst가 아는 용지 크기 이름입니다. **여백**은 `20mm`나 `0.75in`과 같은 하나의 길이입니다. `company`에 숫자를 넣는 것처럼 기본값과 형식이 다른 키는 저장할 때 거부됩니다: *theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter.* 라이브러리가 모르는 키는 유지되고 무시됩니다.
- 중국어, 일본어, 한국어 텍스트는 글꼴이 무엇이든 Noto Sans CJK로 대체되며, 글꼴 목록은 [Fonts, Limits and Warnings](/ko/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#글꼴)에 있습니다.
- 테마를 저장하려면 템플릿을 저장할 때와 같은 권한이 필요하며, 자세한 내용은 [Template Files in Git](/ko/reference/workflow-steps/reports/typst-templates/files-in-git/#읽기-및-저장-권한)에 있습니다.

저장된 테마가 없으면 기본값이 적용됩니다. 잘못된 값이 있는 테마를 저장소에 푸시해도 보고서가 실패하지 않습니다. 렌더링에서 그 값을 제외하고 *_theme/theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter, so the default is used*와 같이 경고합니다. JSON 객체가 아닌 파일은 *_theme/theme.json is not a JSON object, so the default theme is used*라고 경고합니다.

## 템플릿이 테마를 사용하는 방법

`#show: themed`는 모든 페이지를 테마에 따라 배치합니다.

- 머리글에는 왼쪽에 높이 10 mm의 로고가, 오른쪽에 기본 색상의 회사 이름이 들어갑니다.
- 바닥글에는 왼쪽에 바닥글 텍스트가 들어가고, **페이지 번호**가 켜져 있으면 오른쪽에 8 pt로 페이지 번호가 들어갑니다.
- 본문 텍스트는 본문 글꼴을 사용하고, 제목은 기본 색상의 제목 글꼴을 사용하며, 둘 다 Noto Sans CJK 대체 글꼴이 적용됩니다. 본문 텍스트는 텍스트 색상의 10 pt입니다.
- 칸보다 넓은 회사 이름이나 바닥글 텍스트는 칸 안에서 줄바꿈됩니다. 여백은 머리글이나 바닥글을 담을 수 있도록 커지며, 페이지 높이의 3분의 1보다 커지게 되면 말줄임표와 함께 한 줄로 잘립니다. **여백** 설정은 페이지의 짧은 변의 3분의 1로 제한됩니다.

`theme`도 템플릿에서 사용할 수 있으며, 저장된 값이 기본값 위에 적용된 딕셔너리이므로 템플릿이 같은 색상으로 그릴 수 있습니다.

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

#text(size: 22pt, weight: "bold", fill: rgb(theme.primary))[Statement]
#line(length: 100%, stroke: 1.5pt + rgb(theme.accent))
```

`themed`를 호출하지 않는 템플릿은 자체 페이지를 설정하지만 여전히 `theme`을 읽을 수 있습니다. 일부만 재정의하려면 **표 형식 보고서** 스타터가 `#set page(flipped: true)`로 하는 것처럼 `#show: themed` 뒤에 자신의 `#set page(...)`를 넣으십시오.
