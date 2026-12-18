---
title: Fonts, Limits and Warnings
description: Typst レポートテンプレートで使用できるフォント（中国語、日本語、韓国語のフォールバックを含む）、プレビューと実行の時間とメモリの制限、各警告の意味を説明します。
sidebar:
  order: 8
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings.md
---

## フォント

レンダラーには、エディターのプレビューでもステップの実行でも、次のフォントファミリーがあります。

| ファミリー | 備考 |
|---|---|
| Liberation Sans、Liberation Serif、Liberation Mono | Arial、Times New Roman、Courier New と同じメトリクスです。 |
| DejaVu Sans、DejaVu Serif、DejaVu Sans Mono | テーマのデフォルトは DejaVu Sans です。 |
| Noto Sans CJK SC、JP、KR、TC | 中国語（簡体字と繁体字）、日本語、韓国語です。 |
| Amiri | アラビア語です。 |
| Libertinus Serif、New Computer Modern | Typst のデフォルトのテキスト用フォントと数式用フォントです。 |

Arial、Times New Roman、Courier New を含む Microsoft コアフォントのセット全体がインストールされているのは、ステップの実行用のみです。プレビューでは別のフォントにフォールバックするため、ページの折り返しが異なる場合があります。両方で同じレイアウトにするには、Liberation ファミリーを使用してください。

レンダラーにないファミリーは別のフォントにフォールバックし、エディターには、上記の一覧とともに *The font "…" is not installed on the server, so a fallback font is used.* と表示されます。

### 中国語、日本語、韓国語

`themed` は、テーマから本文と見出しのフォントを設定し、それぞれの後ろに Noto Sans CJK SC を続けます。そのため、テーマのフォントにない文字は Noto Sans CJK SC で描画されます。`themed` を使用しないテンプレートでは、独自のフォールバックを指定します。

```typ
#set text(font: ("Liberation Sans", "Noto Sans CJK SC"))
```

Typst は 1 文字ずつフォールバックします。共通する文字の日本語、韓国語、繁体字中国語の字形が必要なテキストには、`"SC"` の代わりに `"Noto Sans CJK JP"`、`"KR"`、`"TC"` を使用します。[Export to PDF ステップ](/ja/reference/workflow-steps/export/export-to-pdf/)と構成済みレポートのステップでも、同じフォールバックが設定されています。

## 制限

| | プレビュー、**テストレンダリング**、**テストを自分に送信** | ステップの実行 |
|---|---|---|
| 時間 | 描画に 20 秒。リクエストは 45 秒で打ち切られます | レポートごとに 10 分 |
| メモリ | 約 1 GiB | レポートポッドのメモリ制限から 1 GiB を引いた値（1 GiB 未満にはなりません）。デフォルトでは約 6 GiB |
| 読み取る行 | 各テーブルの最初の 100 行 | すべての行 |
| ページ | プレビューには最初の 5 ページが描画されます。テスト用 PDF にはすべてのページが含まれます | すべて |

- 制限を超えた描画は、*render stopped: time limit* または *render stopped: memory limit* で停止します。レンダラーがビジー状態の場合は *render stopped: the renderer was busy for too long, try again*、レンダラーが失敗した場合は *render stopped: the renderer failed, try again* と表示されます。プレビューが 45 秒間まるごとかかった場合は、*The render did not finish in 45 seconds. Look for a loop over a very large table.* と表示されます。
- ステップの行がこのように停止した場合は、その行だけが失敗し、[行が失敗した場合](/ja/reference/workflow-steps/reports/reports-batch/#行が失敗した場合)に説明されているとおり、ステップのエラーにその行が示されます。
- 描画が遅い場合にレンダラーが指摘するのは、非常に大きなテーブルに対するループです。集計と絞り込みは、テンプレート内ではなく、ソースのクエリで行ってください。
- 1 回の保存で扱えるのは、最大 200 ファイル、5 MB までです。**変更を表示**は、200,000 文字を超えるファイルと、比較の文字数の合計がそこに達した後のファイルについては、テキストの比較を表示しません。
- **Export to PDF** は、大きなテーブルを、それぞれがレンダラーのメモリに収まる複数のパートに分けてレイアウトし、結合します。各パートではヘッダーが繰り返され、新しいページから始まるため、短くなる可能性があるのはパートの境界にあるページだけです。

## 警告

警告でレポートが停止することはありません。エディターでは、各警告が**問題と警告**に**警告**として一覧表示され、ステップは警告とともに終了します。**エラー**はレポートを停止します。たとえば、デフォルトを指定せずに読み取ったフィールド名のつづりの誤りなど、コンパイルできないテンプレートは、ファイル、行、列が表示され、実行ではその行が失敗します。

| 警告 | 意味 |
|---|---|
| *missing file: statement/logo.png* | テンプレートが、レポートリポジトリにないファイルを読み取りました。空の代替が使用されたため、レポートは描画されました。ファイルを追加するか、`img(.., missing: ..)` で描画してください。 |
| *missing file (named in the template, this render may not read it): …* | テンプレートがテキストで画像のパスを指定していますが、そのファイルがありません。この描画では読み取られなかった可能性があります。 |
| *file not usable: … (…)* | ファイルになれない名前です。長すぎるか、フォルダーです。 |
| *not a number or date, shown as given: abc* | `number`、`money`、`percent`、`date` が読み取れない値を受け取り、そのまま出力しました。 |
| *barcode: ean13 cannot encode this value, an empty box was drawn* | `barcode` または `qr` の値が、その種類では受け付けられないか、データがありません。[ライブラリのバーコードの表](/ja/reference/workflow-steps/reports/typst-templates/library-reference/#バーコード)を参照してください。 |
| *a chart drew an empty or non-numeric value as 0* | 棒グラフまたは円グラフが、数値ではない値を受け取りました。 |
| *a pie chart drew a negative value as 0* | 円グラフのスライスは負の値にできません。 |
| *_theme/theme.json: "paper" must be a paper size Typst knows, …, so the default is used* | ライブラリが使用できないテーマの値です。[The Workspace Theme](/ja/reference/workflow-steps/reports/typst-templates/workspace-theme/)を参照してください。 |
| *unknown font family: …* | レンダラーにないフォントに対する Typst 自身の警告です。[フォント](#フォント)を参照してください。 |
| *no PDF written: template not found: statement/main.typ* | ステップのテンプレートのパスが、リポジトリにないファイルを指しています。何も書き込まれず、ステップは警告とともに終了します。 |
| *This step has no template picked yet, so nothing was rendered.* | **レポートテンプレート**が空です。 |
| *The template … is not a Typst template (.typ), so no report was rendered.* | パスが `.typ` で終わっていません。 |
| *The template path '…' could not be resolved with this run's variables, so no report was rendered.* | パスの `{name}` に、この実行での値がありません。 |
| *The workspace's repository … doesn't exist yet; it is created on the workspace's next platform update.* または *This workspace has no PlaidCloud Git.* | 読み取るレポートリポジトリがありません。 |
| *The batch table … has no rows; no reports were generated.* | Reports Batch のみ: バッチのソースが空です。 |
