---
title: Fonts, Limits and Warnings
description: Typst 보고서 템플릿에서 사용할 수 있는 글꼴(중국어, 일본어, 한국어 대체 글꼴 포함), 미리 보기와 실행의 시간 및 메모리 제한, 각 경고의 의미입니다.
sidebar:
  order: 8
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings.md
---

## 글꼴

렌더러는 편집기의 미리 보기와 단계의 실행에서 다음 글꼴 패밀리를 갖추고 있습니다.

| 패밀리 | 참고 |
|---|---|
| Liberation Sans, Liberation Serif, Liberation Mono | Arial, Times New Roman, Courier New와 동일한 메트릭입니다. |
| DejaVu Sans, DejaVu Serif, DejaVu Sans Mono | 테마의 기본값은 DejaVu Sans입니다. |
| Noto Sans CJK SC, JP, KR, TC | 중국어(간체 및 번체), 일본어, 한국어입니다. |
| Amiri | 아랍어입니다. |
| Libertinus Serif, New Computer Modern | Typst의 기본 텍스트 및 수식 글꼴입니다. |

Arial, Times New Roman, Courier New를 포함한 Microsoft 핵심 글꼴 전체는 단계의 실행에만 설치되어 있습니다. 미리 보기에서는 다른 글꼴로 대체되므로 페이지의 줄바꿈이 다르게 나타날 수 있습니다. 두 곳에서 같은 레이아웃을 원하면 Liberation 패밀리를 사용하십시오.

렌더러에 없는 패밀리는 다른 글꼴로 대체되며, 편집기는 위 목록과 함께 *The font "…" is not installed on the server, so a fallback font is used.*라고 알려 줍니다.

### 중국어, 일본어, 한국어

`themed`는 테마의 본문 글꼴과 제목 글꼴을 설정하고 각각 뒤에 Noto Sans CJK SC를 붙이므로, 테마의 글꼴에 없는 문자는 이 글꼴로 그려집니다. `themed`를 쓰지 않는 템플릿은 자체 대체 글꼴을 나열합니다.

```typ
#set text(font: ("Liberation Sans", "Noto Sans CJK SC"))
```

Typst는 문자 하나씩 대체 글꼴을 적용합니다. 공통 문자를 일본어, 한국어 또는 번체 중국어 자형으로 표시해야 하는 텍스트에는 `"SC"` 대신 `"Noto Sans CJK JP"`, `"KR"`, `"TC"`를 사용하십시오. [Export to PDF](/ko/reference/workflow-steps/export/export-to-pdf/) 단계와 구성된 보고서 단계도 같은 대체 글꼴을 설정합니다.

## 제한

| | 미리 보기, **테스트 렌더링**, **테스트 메일 받기** | 단계의 실행 |
|---|---|---|
| 시간 | 렌더링에 20초이며, 요청은 45초 후에 포기합니다 | 보고서당 10분 |
| 메모리 | 약 1 GiB | 보고서 파드의 메모리 한도에서 1 GiB를 뺀 값이며 최소 1 GiB, 기본값은 약 6 GiB |
| 읽는 행 | 각 테이블의 처음 100개 | 모든 행 |
| 페이지 | 미리 보기는 처음 5페이지를 그리며, 테스트 PDF에는 모든 페이지가 있습니다 | 전체 |

- 제한을 넘은 렌더링은 *render stopped: time limit* 또는 *render stopped: memory limit*와 함께 중단됩니다. 렌더러가 너무 바쁘면 *render stopped: the renderer was busy for too long, try again*이라고 표시하고, 렌더러가 실패하면 *render stopped: the renderer failed, try again*이라고 표시합니다. 45초를 모두 사용한 미리 보기는 *The render did not finish in 45 seconds. Look for a loop over a very large table.*이라고 표시합니다.
- 이런 식으로 중단된 단계의 행은 그 행만 실패하며 단계의 오류에 이름이 표시됩니다. 자세한 내용은 [행이 실패할 때](/ko/reference/workflow-steps/reports/reports-batch/#행이-실패할-때)에 있습니다.
- 렌더링이 느릴 때 렌더러가 지목하는 것은 매우 큰 테이블에 대한 반복문입니다. 합계와 필터링은 템플릿이 아니라 소스의 쿼리에서 처리하십시오.
- 저장은 최대 200개 파일과 5 MB까지 가능합니다. **변경 사항 표시**는 200,000자를 넘는 파일, 그리고 비교한 글자 수의 합계가 그만큼에 도달한 이후의 파일에는 텍스트 비교를 표시하지 않습니다.
- **Export to PDF**는 큰 테이블을 각각 렌더러의 메모리에 들어가는 여러 부분으로 나누어 배치한 뒤 합칩니다. 각 부분은 헤더를 반복하고 새 페이지에서 시작하므로, 부분이 나뉘는 지점의 페이지만 짧을 수 있습니다.

## 경고

경고는 보고서를 중단시키지 않습니다. 편집기는 각 경고를 **문제 및 경고** 아래에 **경고**로 나열하고, 단계는 경고와 함께 완료됩니다. 이미지와 글꼴 검사는 편집기, 미리 보기, **테스트 렌더링**, **테스트 메일 받기**에서만 실행되므로 단계를 실행하기 전에 수정하십시오. 표의 다른 경고는 모든 렌더링에서 발생합니다. **오류**는 보고서를 중단시킵니다. 기본값 없이 읽은 필드의 철자가 틀린 것처럼 컴파일되지 않는 템플릿은 파일, 줄, 열이 표시되며 실행에서 해당 행이 실패합니다.

| 경고 | 의미 |
|---|---|
| *missing file: statement/logo.png* | 템플릿이 보고서 저장소에 없는 파일을 읽었습니다. 빈 대체 항목이 사용되었으므로 보고서는 그대로 렌더링되었습니다. 파일을 추가하거나 `img(.., missing: ..)`로 그리십시오. |
| *missing file (named in the template, this render may not read it): …* | 템플릿이 텍스트로 이미지 경로를 지정했는데 파일이 없습니다. 렌더링이 그 파일을 읽지 않았을 수 있습니다. |
| *file not usable: … (…)* | 파일이 될 수 없는 이름입니다. 너무 길거나 폴더입니다. |
| *not a number or date, shown as given: abc* | `number`, `money`, `percent`, `date`가 읽을 수 없는 값을 받아 그대로 출력했습니다. |
| *barcode: ean13 cannot encode this value, an empty box was drawn* | 해당 종류가 거부하는 `barcode` 또는 `qr` 값이거나 데이터가 없는 값입니다. [라이브러리의 바코드 표](/ko/reference/workflow-steps/reports/typst-templates/library-reference/#바코드)를 참고하십시오. |
| *a chart drew an empty or non-numeric value as 0* | 막대 차트나 원형 차트가 숫자가 아닌 값을 받았습니다. |
| *a pie chart drew a negative value as 0* | 원형 차트의 조각은 음수가 될 수 없습니다. |
| *The chart is cut off by the page: it is 214 mm wide and the page has 110 mm. Reduce its width.* | 차트의 `width`가 들어갈 공간보다 커서 페이지에서 잘립니다. `100%` 같은 비율이나 더 짧은 길이를 사용하십시오. |
| *The barcode's narrowest bar is 0.11 mm, under the 0.17 mm a 300 dpi printer can print. Make the barcode wider.* | 값을 깔끔하게 인쇄하기에는 고정 길이 `width`가 너무 좁은 1D 바코드입니다. [300 dpi 프린터용 크기 조정](/ko/reference/workflow-steps/reports/typst-templates/library-reference/#300-dpi-프린터용-크기-조정)을 참고하십시오. |
| *logo.png is stretched: 300 x 150 pixels at 100 x 50 mm is 76 dpi, under the 150 a printer needs. Use a larger image or make it smaller.* | 템플릿이 `width` 또는 `height`로 그려서 인치당 150픽셀 미만이 되는 이미지입니다. 크기가 밀리미터, 센티미터, 포인트 또는 인치로 고정된 `img(..)` 또는 `image(..)` 호출만 검사합니다. |
| *No installed font has the Thai text (for example "ก"). It will print as blanks. Ask an administrator to install a font for it.* | 템플릿이나 그 데이터에 있는 텍스트가 렌더러의 어떤 글꼴로도 그려지지 않는 문자 체계입니다. U+024F보다 위의 문자와 표시만 검사하므로 일반 라틴 문자 텍스트, 기호, 이모지는 검사하지 않으며, 렌더러의 백그라운드 글꼴 검색이 끝날 때까지는 검사를 건너뜁니다. [글꼴](#글꼴)을 참고하십시오. |
| *_theme/theme.json: "paper" must be a paper size Typst knows, …, so the default is used* | 라이브러리가 사용할 수 없는 테마 값입니다. [The Workspace Theme](/ko/reference/workflow-steps/reports/typst-templates/workspace-theme/)을 참고하십시오. |
| *unknown font family: …* | 렌더러에 없는 글꼴에 대한 Typst 자체의 경고입니다. [글꼴](#글꼴)을 참고하십시오. |
| *no PDF written: template not found: statement/main.typ* | 단계의 템플릿 경로가 저장소에 없는 파일을 가리킵니다. 아무것도 기록되지 않았으며, 단계는 경고와 함께 완료됩니다. |
| *This step has no template picked yet, so nothing was rendered.* | **보고서 템플릿**이 비어 있습니다. |
| *The template … is not a Typst template (.typ), so no report was rendered.* | 경로가 `.typ`로 끝나지 않습니다. |
| *The template path '…' could not be resolved with this run's variables, so no report was rendered.* | 경로의 `{name}`에 이번 실행에서 값이 없습니다. |
| *The workspace's repository … doesn't exist yet; it is created on the workspace's next platform update.* 또는 *This workspace has no PlaidCloud Git.* | 읽을 보고서 저장소가 없습니다. |
| *The batch table … has no rows; no reports were generated.* | Reports Batch 전용: 배치 소스가 비어 있습니다. |
