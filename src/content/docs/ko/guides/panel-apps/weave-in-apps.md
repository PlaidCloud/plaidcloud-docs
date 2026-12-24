---
title: Panel 또는 Dash 앱에 Weave 추가
description: 서버 Panel 앱이나 Dash 앱을 여는 사용자가 앱의 데이터에 대해 Weave에 질문할 수 있게 합니다. 작성자가 구성 요소 하나를 추가하고, 앱 프로젝트의 편집자가 Weave가 읽을 수 있는 내용과 사용 한도를 정합니다.
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/weave-in-apps.md
---

서버 Panel 앱이나 Dash 앱에는 Weave 채팅 상자를 둘 수 있습니다. 보기 사용자는 앱의 데이터에 대해 일상적인 말로 질문하고, Weave는 앱 소유자가 허용한 범위에서 답합니다. 두 사람이 함께 설정합니다.

| 담당 | 하는 일 | 위치 |
|---|---|---|
| 앱 작성자 | 앱에 채팅 상자를 추가합니다 | 앱의 코드 |
| 앱 프로젝트에 대한 편집 권한과 앱 편집 역할이 있는 사용자 | 앱에서 Weave를 켜고 Weave가 읽을 수 있는 내용과 사용 한도를 정합니다 | 앱 편집 창의 **Weave** 섹션 |

두 가지가 모두 끝나기 전에는 Weave가 답하지 않습니다. **Weave** 섹션이 꺼져 있는 앱의 채팅 상자에는 *Weave isn't enabled for this app.* 라고 표시됩니다. 앱의 Weave는 서버 Panel 앱과 Dash 앱용입니다. 브라우저 전용(WASM) 앱에는 **Weave** 섹션이 없습니다.

## Panel 앱에 채팅 추가

채팅 상자는 Panel 기본 이미지(버전 0.11.6 이상)의 `plaidcloud_panel.weave` 모듈에 있는 `WeaveChat`입니다. 이 모듈을 가져오지 않는 앱은 달라지지 않습니다.

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view`는 선택 사항이며, 보기 사용자가 무엇을 보고 있는지 알려 주는 dict 또는 dict를 반환하는 함수입니다. [보기 사용자가 보는 내용을 Weave에 알리기](#보기-사용자가-보는-내용을-weave에-알리기)를 참조하십시오.
- `title`은 상자의 제목입니다. 설정하지 않으면 **Weave**입니다.
- `inline=True`로 지정하면 상자가 컨테이너를 가득 채웁니다. 지정하지 않으면 상자의 너비는 420픽셀, 높이는 600픽셀입니다.

채팅은 앱 스크립트에서 페이지당 한 번만 만드십시오. 같은 페이지에 `WeaveChat`을 하나 더 만들면 하나의 앱에 채팅 상자가 둘 생깁니다.

## Dash 앱에 채팅 추가

채팅 상자는 Dash 기본 이미지(버전 0.3.8 이상)의 `plaidcloud_dash_weave` 모듈에 있는 `weave_chat`입니다. 앱의 모듈을 가져올 때 한 번만 호출하십시오. 이 함수는 Dash 콜백을 등록하므로 같은 ID로 다시 호출하면 콜백이 중복됩니다.

```python
from dash import Dash, dcc, html
import plaidcloud_dash_weave as weave

app = Dash(__name__)
server = app.server

app.layout = html.Div([
    dcc.Store(id="view"),
    # your components, which write what the viewer is looking at to the "view" Store
    weave.weave_chat("weave", app_view_store="view"),
])
```

- 첫 번째 인수는 채팅 상자의 ID입니다.
- `app_view_store`는 선택 사항이며, 보기 사용자가 무엇을 보고 있는지 담은 `dcc.Store`의 ID입니다. [보기 사용자가 보는 내용을 Weave에 알리기](#보기-사용자가-보는-내용을-weave에-알리기)를 참조하십시오. Store에 들어 있는 날짜는 이미 텍스트여야 합니다.
- 페이지는 대화의 마지막 메시지 20개만 유지합니다.

## 새 기본 이미지 적용

앱은 기본 이미지에서 `WeaveChat` 또는 `weave_chat`을 가져오므로, 이전 이미지로 빌드된 앱은 새 이미지로 다시 빌드해야 합니다. 앱의 브랜치에 푸시하거나 앱 행의 **다시 빌드** 아이콘을 클릭하십시오. [Panel 앱 사용](/ko/guides/panel-apps/using/#서버-앱-다시-빌드)과 [Dash 앱 사용](/ko/guides/dash-apps/using/#dash-앱-다시-빌드)을 참조하십시오.

## 보기 사용자가 보는 내용을 Weave에 알리기

보기 사용자의 화면 정보는 힌트일 뿐이며, "이 지역"이나 "선택한 행"이 무엇을 뜻하는지 알 수 있게 해 줍니다. 선택 사항인 세 부분으로 구성됩니다.

- `tab` — 보기 사용자가 보고 있는 탭 또는 페이지의 이름입니다.
- `filters` — 각 필터의 이름과 값 또는 값 목록입니다.
- `selection` — 보기 사용자가 선택한 값의 목록입니다.

값은 텍스트, 숫자, 부울 또는 값 없음입니다. Panel 앱에서는 날짜나 시간도 사용할 수 있고 NumPy 및 pandas 값과 십진수도 사용할 수 있습니다. Dash 앱에서는 날짜가 이미 텍스트여야 합니다. 그 밖의 값은 제외되며 앱의 로그에 경고가 한 번 기록됩니다. Weave는 다음과 같이 유지합니다.

| 부분 | 유지되는 내용 |
|---|---|
| `tab` | 처음 100자 |
| 텍스트 값 또는 필터의 이름 | 처음 200자 |
| `filters` | 처음 50개 필터 |
| 필터 하나의 값, 그리고 `selection` | 각각 처음 100개 |
| 보기 전체 | 최대 8KB. 더 큰 경우 거부되며 채팅에 *This app sent Weave settings it can't read. Tell the app's author.* 라고 표시됩니다. |

보기를 반환하는 함수에서 오류가 발생하면 질문은 보기 없이 전송됩니다.

## Weave를 앱에 켜기

앱의 프로젝트에 대한 편집 권한과 앱 편집 역할이 있는 사용자가 켜기 전까지 앱에서 Weave는 꺼져 있습니다. 설정은 이미 존재하는 앱에 속하므로 먼저 앱을 게시하고 프로젝트에 할당하십시오. 어느 프로젝트에도 속하지 않은 앱은 Weave를 사용할 수 없습니다.

[앱 카탈로그](/ko/guides/projects/app-catalog/#설치가-하는-일)에서 설치한 앱은 게시자가 Weave를 켜 두었으면 게시자의 설정과 함께 Weave가 켜진 상태로 도착합니다. 아래 단계에서 이를 변경할 수 있습니다.

1. **앱**을 열고 앱 행에서 **연필** 아이콘을 클릭합니다.
2. **Weave** 섹션에서 **보기 사용자가 이 앱에 대해 Weave에 질문하도록 허용**을 선택합니다.
3. 아래 설명에 따라 Weave가 읽을 수 있는 내용을 선택하고 한도를 설정합니다.
4. **Weave 설정 저장**을 클릭합니다. 섹션에 *Weave 설정을 저장했습니다.* 라고 표시됩니다.

이 섹션은 자체적으로 저장됩니다. **업데이트**는 이 섹션을 저장하지 않고 이 때문에 앱을 다시 빌드하지도 않으며, 편집 내용을 저장하거나 실행 취소하기 전까지 **업데이트**는 *Weave 설정에 저장하지 않은 변경 사항이 있습니다. 먼저 저장하세요.* 라며 거부됩니다.

Weave를 끄려면 확인란을 선택 해제하고 저장합니다. 그러면 앱의 Weave 설정도 지워집니다.

앱을 다른 프로젝트로 옮기는 경우에도(**앱**의 앱 행에 있는 연필과 눈금자 아이콘(프로젝트에 할당…)으로 옮깁니다) Weave가 꺼지고 설정이 지워집니다. 새 프로젝트에서 Weave를 다시 켜십시오.

### 설정을 변경할 수 있는 사용자

앱 프로젝트에 대한 편집 권한과 앱 편집 역할이 있는 사용자만, 그리고 프로젝트가 잠겨 있지 않고 휴지통에 있지 않을 때만 설정을 변경할 수 있습니다. 앱의 Weave 설정은 그런 사용자에게만 전송됩니다. 그 밖의 사용자에게는 확인란이 비활성화되며 섹션에 *이 앱의 Weave 설정을 변경할 수 없습니다.* 라고 표시됩니다.

앱 자체의 잠금은 이 섹션에 영향을 주지 않습니다. 잠긴 서버 앱이나 Dash 앱은 **연필** 아이콘에서 읽기 전용으로 열리며, Weave 설정을 변경할 수 있는 사용자는 그 설정을 계속 저장할 수 있습니다. *Weave 설정은 별도로 저장되며 잠금의 영향을 받지 않습니다.* 라는 메시지는 그 사용자에게만 표시됩니다. [앱 잠금](/ko/guides/panel-apps/using/#앱-잠금)을 참조하십시오.

### Weave가 읽을 수 있는 내용

| 필드 | 설정하는 내용 |
|---|---|
| **용도** | 앱의 용도이며 최대 500자입니다. Weave는 이 용도와 관련이 없는 질문, 그리고 앱이 보유한 테이블, 지표, 분석 경로와 관련이 없는 질문을 거절합니다. |
| **분석 경로** | Weave가 사용할 수 있는 프로젝트의 분석 경로입니다. 각 경로의 테이블도 범위에 포함됩니다. |
| **테이블** | Weave가 읽을 수 있는 프로젝트의 추가 테이블입니다. |
| **메트릭** | Weave가 사용할 수 있는 프로젝트의 지표입니다. 비워 두면 범위 안의 테이블만 읽는 모든 지표를 허용합니다. 다른 지표를 기반으로 하는 지표는 해당 지표도 범위 안에 있을 때만 포함됩니다. |

각 목록에는 최대 100개 항목을 담을 수 있습니다. 목록에는 앱 자체의 프로젝트가 표시되며, 다른 프로젝트의 테이블, 지표 또는 경로는 추가할 수 없습니다.

범위는 좁히기만 합니다. 각 보기 사용자는 자신의 프로젝트 액세스와 행 수준 보안이 허용하는 내용만 볼 수 있으며, 여기서 설정한 내용이 이를 넓히지는 않습니다. 앱의 Weave는 데이터를 읽고 쿼리할 수 있으며 아무것도 변경하지 않습니다. Weave는 범위 밖의 테이블에 대해 자체 쿼리를 실행하거나 해당 테이블을 설명할 수 없습니다. 사용자가 선택한 지표는 자체 테이블을 읽을 수 있습니다.

저장된 항목이 이후에 삭제되었거나 프로젝트 밖으로 옮겨졌다면 더 이상 Weave에 제공되지 않습니다. 사용자가 볼 수 없는 항목(액세스 권한 때문에 보이지 않거나 이후에 삭제 또는 이동된 항목)은 저장된 상태로 그대로 유지되며, 섹션에 그 개수가 표시됩니다(예: *볼 수 없는 저장된 항목 1개는 그대로 유지됩니다.*).

### 시작 프롬프트

**시작 질문(최대 6개)** 은 채팅이 단추로 제공하는 질문이며, 최대 여섯 개이고 각각 최대 120자입니다. **데이터에서 제안**은 프로젝트의 Data Foundation 요약에 있는 시작 질문으로 빈 필드를 채웁니다. 요약이 없는 프로젝트에는 *이 프로젝트에는 제안된 질문이 없습니다.* 라고 표시됩니다.

### 한도

두 한도는 모두 선택 사항이며, 비워 두면 워크스페이스 자체의 한도가 그대로 적용됩니다. 값은 앱을 그 한도 아래로 제한하기만 할 수 있습니다.

| 필드 | 한도 |
|---|---|
| **보기 사용자당 시간당 질문 수** | 1에서 30 사이의 정수입니다. 30은 앱과 모바일 앱을 합쳐 누구나 한 시간 동안 Weave에 질문할 수 있는 최대 횟수이며, 보기 사용자의 모든 질문이 이 횟수를 함께 사용합니다. |
| **이 앱의 월간 예산(USD)** | 양수이며, 워크스페이스에 월간 AI 한도가 있으면 그 한도 이하입니다. UTC 기준 달력 월로 집계됩니다. |

앱 자체의 시간당 한도에 도달한 보기 사용자에게는 *You've reached the hourly limit for Weave questions in this app. Try again later.* 라고 표시됩니다. 공유 한도인 시간당 질문 30개에 도달한 보기 사용자에게는 *You've reached the hourly limit for Weave questions. Try again later.* 라고 표시됩니다. 월간 예산을 모두 사용한 앱은 보기 사용자에게 *Weave is paused for this app this month. Contact the app's owner.* 라고 알려 줍니다.

## 보기 사용자에게 보이는 내용

로그인한 앱 프로젝트의 멤버는 누구나 앱에서 Weave에 질문할 수 있습니다. 공개 앱을 방문했지만 로그인하지 않은 사용자는 질문할 수 없습니다. 채팅은 앱의 용도와 시작 프롬프트로 사용자를 맞이합니다.

채팅의 자체 단추와 이 페이지에 인용된 메시지는 영어로 표시됩니다. 예외는 Panel 앱으로, 보기 사용자의 브라우저 언어가 요청하거나 페이지 URL에 `?lang=de` 또는 `?lang=fr`가 있으면 독일어 또는 프랑스어로 표시됩니다. Dash 앱의 채팅은 항상 영어입니다.

- **첫 질문 전에.** 이미 수락한 경우(예: 모바일 앱에서)가 아니라면 채팅이 Weave의 데이터 사용 방식에 대한 안내와 함께 **Accept** 단추를 표시합니다. 보기 사용자는 안내의 버전마다 한 번 수락합니다. [Weave의 고객 데이터 사용 방식](/ko/guides/ai-assistant/weave-data-use/)을 참조하십시오.
- **Weave가 작업하는 동안.** 상자에 진행 상황과 **Stop waiting** 단추가 표시됩니다. Weave는 그 질문을 최대 약 250초 동안 계속 처리하므로, 다음 질문에서 *Weave is busy. Try again in a moment.* 가 표시될 수 있습니다.
- **답변.** 답변에는 출처와 데이터를 마지막으로 새로 고친 시점이 나열되며, **Show query**를 선택하면 Weave가 실행한 각 쿼리가 표시됩니다.
- **꺼진 경우.** 워크스페이스 관리자가 [AI 기능](/ko/guides/ai-assistant/weave-ai-features/)에서 Weave 채팅을 끄면 상자에 *Weave is turned off for this workspace.* 라고 표시됩니다.
- **주제와 무관한 질문.** Weave는 *That's outside what this app's Weave can help with.* 라고 답하며, 앱에 시작 프롬프트가 있으면 *Try asking, for example:* 뒤에 그 프롬프트를 나열합니다.

## 앱 사용 방식 확인

Weave를 켜면 **Weave** 섹션의 **Weave 설정 저장** 위에 *최근 30일: 질문 12개, 거부 2건. 이번 달: $0.84 사용.* 과 같은 줄이 표시됩니다. 거절된 질문은 Weave가 앱과 관련이 없다고 판단해 받지 않은 질문입니다. 지출은 UTC 기준 달력 월이며, 월간 예산이 적용되는 기준과 같은 월입니다.

워크스페이스의 활동 보고서는 각 질문을 앱 이름과 함께 **Asked Weave in an app**으로 나열합니다. [Get Workspace Usage 단계](/ko/reference/workflow-steps/general/get-workspace-usage/)를 참조하십시오.

## 다음 단계

- [데이터와 로그인한 사용자 읽기](/ko/guides/panel-apps/accessing-data/) — Panel 앱이 보기 사용자의 권한으로 데이터를 읽는 방법입니다.
- [Dash 앱에서 데이터와 로그인한 사용자 읽기](/ko/guides/dash-apps/accessing-data/) — Dash에 대한 동일한 내용입니다.
- [Panel 앱 사용](/ko/guides/panel-apps/using/) — 빌드 상태, 앱 잠금과 편집입니다.
