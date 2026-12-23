---
title: PanelアプリまたはDashアプリにWeaveを追加する
description: サーバー Panel アプリまたは Dash アプリを開いた人が、アプリのデータについてWeaveに質問できるようにします。作成者がコンポーネントを1つ追加し、アプリのプロジェクトの編集者が、Weaveが読み取れる内容と利用量の上限を設定します。
sidebar:
  order: 5
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/weave-in-apps.md
---

サーバー Panel アプリまたは Dash アプリには、Weaveのチャットボックスを追加できます。閲覧者はアプリのデータについて自然な言葉で質問でき、Weaveはアプリのオーナーが許可した範囲から回答します。次の2人の作業で機能します。

| 誰が | 何をするか | どこで |
|---|---|---|
| アプリの作成者 | アプリにチャットボックスを追加する | アプリのコード |
| アプリのプロジェクトの編集アクセス権を持つ人 | アプリでWeaveをオンにし、Weaveが読み取れる内容と利用量の上限を設定する | アプリの編集ウィンドウの**Weave**セクション |

両方の作業が終わるまで何も表示されません。**Weave**セクションがオフのアプリのチャットボックスには、*Weave isn't enabled for this app.* と表示されます。アプリでのWeaveは、サーバー Panel アプリと Dash アプリ向けです。ブラウザーのみで動作する（WASM）アプリには**Weave**セクションがありません。

## Panelアプリにチャットを追加する

チャットボックスは `WeaveChat` で、Panelベースイメージ（バージョン0.11.6以降）の `plaidcloud_panel.weave` モジュールに含まれています。このモジュールをインポートしないアプリは変わりません。

```python
import panel as pn
import plaidcloud_panel.weave as weave

pn.extension()

region = pn.widgets.Select(name="Region", options=["East", "West"])
chat = weave.WeaveChat(app_view=lambda: {"filters": {"region": region.value}})

pn.Row(region, chat).servable()
```

- `app_view` は省略できます。閲覧者が見ている内容を示す辞書、またはそれを返す関数です。[Weaveに閲覧者の表示内容を伝える](#weaveに閲覧者の表示内容を伝える)を参照してください。
- `title` はボックスの見出しです。設定しない場合は**Weave**になります。
- `inline=True` を指定すると、ボックスがコンテナーいっぱいに広がります。指定しない場合、ボックスは幅420ピクセル、高さ600ピクセルです。

チャットは、アプリのスクリプトで1ページにつき1回だけ作成してください。同じページに2つ目の `WeaveChat` を作成すると、1つのアプリにチャットボックスが2つ表示されます。

## Dashアプリにチャットを追加する

チャットボックスは `weave_chat` で、Dashベースイメージ（バージョン0.3.8以降）の `plaidcloud_dash_weave` モジュールに含まれています。アプリのモジュールがインポートされるときに1回だけ呼び出してください。Dashコールバックを登録するため、同じIDで2回呼び出すとコールバックが重複します。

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

- 最初の引数はチャットボックスのIDです。
- `app_view_store` は省略できます。閲覧者が見ている内容を保持する `dcc.Store` のIDです。[Weaveに閲覧者の表示内容を伝える](#weaveに閲覧者の表示内容を伝える)を参照してください。Storeに含める日付は、あらかじめテキストにしておく必要があります。
- ページに保持されるのは、会話の直近20件のメッセージだけです。

## 新しいベースイメージを取り込む

アプリは、ベースイメージから `WeaveChat` または `weave_chat` を取得します。そのため、以前のイメージで作成したアプリは、新しいイメージで再度ビルドする必要があります。アプリのブランチにプッシュするか、アプリの行で**再ビルド**を選択します。[Panelアプリの使い方](/ja/guides/panel-apps/using/#サーバーアプリの再ビルド)と[Dashアプリの使用](/ja/guides/dash-apps/using/#dashアプリの再ビルド)を参照してください。

## Weaveに閲覧者の表示内容を伝える

表示内容は「この地域」や「選択した行」といった表現に意味を持たせるためのヒントにすぎません。次の3つの任意の項目があります。

- `tab` — 閲覧者が開いているタブまたはページの名前。
- `filters` — 各フィルターの名前と、その値または値のリスト。
- `selection` — 閲覧者が選択した値のリスト。

値には、テキスト、数値、ブール値、または空を使用できます。Panelアプリでは、日付や時刻、NumPyやpandasの値、小数も使用できます。Dashアプリでは、日付はあらかじめテキストにしておく必要があります。それ以外の値は除外され、アプリのログに警告が1件記録されます。Weaveが保持する内容は次のとおりです。

| 項目 | 保持される内容 |
|---|---|
| `tab` | 先頭の100文字 |
| テキストの値またはフィルターの名前 | 先頭の200文字 |
| `filters` | 先頭の50件のフィルター |
| 1つのフィルターの値と `selection` | それぞれ先頭の100件 |
| 表示内容全体 | 最大8 KB。これより大きい場合は拒否され、チャットに *This app sent Weave settings it can't read. Tell the app's author.* と表示されます。 |

表示内容を返す関数でエラーが発生した場合、質問は表示内容なしで送信されます。

## アプリでWeaveをオンにする

アプリのプロジェクトの編集アクセス権を持つ人がオンにするまで、アプリのWeaveはオフです。設定は既存のアプリに対して行うため、先にアプリを公開し、プロジェクトに割り当ててください。プロジェクトに属していないアプリではWeaveを使用できません。

1. **アプリ**を開き、アプリの行にある**鉛筆**アイコンをクリックします。
2. **Weave**セクションで、**閲覧者がこのアプリについてWeaveに質問できるようにする**をオンにします。
3. 以下の説明に従って、Weaveが読み取れる内容を選択し、上限を設定します。
4. **Weave設定を保存**をクリックします。セクションに *Weave settings saved.* と表示されます。

このセクションは個別に保存されます。**更新**では保存されず、Weave設定のためにアプリが再ビルドされることもありません。編集内容を保存または取り消すまで、**更新**は *The Weave settings have unsaved changes. Save them first.* と表示されて実行されません。

Weaveをオフにするには、チェックボックスをオフにして保存します。これにより、アプリのWeave設定もクリアされます。

### 設定を変更できる人

設定を変更できるのは、アプリのプロジェクトの編集アクセス権を持つ人だけで、プロジェクトがロックもゴミ箱への移動もされていない場合に限られます。アプリのWeave設定は、そのような人にのみ送信されます。それ以外の人には、セクションが無効になり、*You can't change Weave settings for this app.* と表示されます。

アプリ自体のロックは、このセクションに影響しません。ロックされたサーバーアプリまたは Dash アプリは、**鉛筆**アイコンから読み取り専用で開き、*Weave settings are saved separately and the lock does not affect them.* と表示されます。Weave設定は引き続き保存できます。[アプリのロック](/ja/guides/panel-apps/using/#アプリのロック)を参照してください。

### Weaveが読み取れる内容

| フィールド | 設定する内容 |
|---|---|
| **目的** | アプリの用途（500文字以内）。Weaveは、この用途と無関係な質問、およびアプリが保持するテーブル、メトリック、分析パスと無関係な質問には回答しません。 |
| **分析パス** | Weaveが使用できるプロジェクトの分析パス。各パスのテーブルも対象範囲に含まれます。 |
| **テーブル** | Weaveが読み取れるプロジェクトのその他のテーブル。 |
| **メトリクス** | Weaveが使用できるプロジェクトのメトリック。空のままにすると、対象範囲のテーブルだけを読み取るすべてのメトリックが許可されます。他のメトリックに基づいて作成されたメトリックは、それらも対象範囲に含まれている場合にのみ対象になります。 |

各リストに含められるのは最大100件です。リストには、アプリ自身のプロジェクトのものが表示されます。他のプロジェクトのテーブル、メトリック、パスは追加できません。

対象範囲は絞り込む方向にのみ働きます。各閲覧者には、本人のプロジェクトアクセスと行レベルセキュリティで許可された内容だけが表示され、ここでの設定がそれを広げることはありません。アプリ内のWeaveはデータの読み取りとクエリを実行できますが、何も変更しません。対象範囲外のテーブルを読み取るクエリは、*That table isn't part of this app.* と表示されて拒否されます。

保存した項目が後で削除された場合や、プロジェクトの外へ移動された場合は、Weaveには提供されなくなります。ご自身のアクセス権では表示できない項目は、保存しても対象範囲に残り、セクションにその件数が表示されます（例: *1 saved item you can't see is kept.*）。

### スターターのプロンプト

**Starter prompts (up to 6)** は、チャットにボタンとして表示される質問です。最大6件で、各120文字以内です。**データから提案**をクリックすると、空のフィールドに、プロジェクトのData Foundationのサマリーにあるスターターの質問が入力されます。サマリーがないプロジェクトでは、*This project has no suggested questions.* と表示されます。

### 上限

どちらの上限も任意で、空白のままにすると、ワークスペース自体の上限が適用されます。ここで設定した値は、アプリの利用量をそれらの上限より低く抑えることしかできません。

| フィールド | 上限 |
|---|---|
| **閲覧者1人あたりの1時間の質問数** | 1から30までの整数。30は、1時間にREST経由でWeaveに質問できる最大数です（モバイルアプリも同じ方法で質問します）。そのため、閲覧者の質問はそれらすべてで共有されます。 |
| **このアプリの月間予算（USD）** | 正の金額。ワークスペースに月間のAI上限がある場合は、その金額以下にします。UTCの暦月で集計されます。 |

上限に達した閲覧者には、*You've reached the hourly limit for Weave questions in this app. Try again later.* と表示されます。月間予算を使い切ったアプリでは、閲覧者に *Weave is paused for this app this month. Contact the app's owner.* と表示されます。

## 閲覧者に表示される内容

アプリを開ける人は、そのアプリでWeaveに質問できます。つまり、アプリのプロジェクトのメンバーです。チャットには、アプリの目的とスターターのプロンプトが表示されます。

- **最初の質問。** Weaveがデータの利用方法についての通知を、**承認する**ボタンとともに表示します。閲覧者は、通知のバージョンごとに1回承認します。[Weaveによるお客様のデータの利用について](/ja/guides/ai-assistant/weave-data-use/)を参照してください。
- **Weaveの処理中。** ボックスに進行状況と**Stop waiting**ボタンが表示されます。Weaveはその質問を最大で約250秒間処理し続けるため、次の質問をすると *Weave is busy. Try again in a moment.* と表示されることがあります。
- **回答。** 回答には、情報源とデータの最終更新日時が示され、**Show query**をクリックすると、Weaveが実行した各クエリが表示されます。
- **オフの場合。** ワークスペース管理者が[AI機能](/ja/guides/ai-assistant/weave-ai-features/)でWeaveチャットをオフにしている場合、ボックスに *Weave is turned off for this workspace.* と表示されます。

## アプリの利用状況を確認する

Weaveをオンにすると、**Weave**セクションの末尾に、*Last 30 days: 12 questions, 2 declined. This month: $0.84 spent.* のような行が表示されます。回答しなかった質問とは、アプリと無関係だとしてWeaveが断った質問のことです。支出額は、月間予算の対象となるUTCの暦月で集計されます。

ワークスペースのアクティビティレポートには、各質問がアプリ名とともに**Asked Weave in an app**として表示されます。[Get Workspace Usage](/ja/reference/workflow-steps/general/get-workspace-usage/)を参照してください。

## 次のステップ

- [データとサインイン中のユーザーの読み取り](/ja/guides/panel-apps/accessing-data/) — Panelアプリが閲覧者としてデータを読み取る方法。
- [Dashアプリでのデータとサインイン中のユーザーの読み取り](/ja/guides/dash-apps/accessing-data/) — Dashアプリの場合の同様の内容。
- [Panelアプリの使い方](/ja/guides/panel-apps/using/) — ビルドステータス、アプリのロックと編集。
