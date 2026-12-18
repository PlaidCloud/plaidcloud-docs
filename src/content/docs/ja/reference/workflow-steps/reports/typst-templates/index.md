---
title: レポート開発者ガイド
description: Report Single または Reports Batch ステップ用の Typst テンプレートを作成し、ワークスペースのレポート用 Git リポジトリに保存して、PlaidCloud のレポートライブラリとテーマで描画します。
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/index.md
---

[Report Single](/ja/reference/workflow-steps/reports/report-single/) または [Reports Batch](/ja/reference/workflow-steps/reports/reports-batch/) ステップは、ドキュメント用のマークアップ言語である [Typst](https://typst.app/) で書かれたテンプレートから、PDF を 1 つずつ描画します。テンプレートは、ワークスペースの **reports** Git リポジトリ内のフォルダーです。そのため、保存するたびにバージョンが作られ、比較や復元ができます。

このガイドでは、PlaidCloud が追加する部分だけを説明します。エディター、テンプレートが受け取るデータ、Git 内のファイル、ワークスペーステーマ、`/plaid/v1` ライブラリです。PlaidCloud は Typst 0.15.1 で描画します。言語そのものについては、Typst 自身のドキュメントを参照してください。[チュートリアル](https://typst.app/docs/tutorial/)、[リファレンス](https://typst.app/docs/reference/)、および[スクリプト](https://typst.app/docs/reference/scripting/)と[テーブル](https://typst.app/docs/reference/model/table/)のページです。Typst のサイトには最新リリースの内容が表示されるため、そちらのページが実際の表示と一致しない場合は、[変更履歴](https://typst.app/docs/changelog/0.15.1/)を参照してください。

- [What a Template Receives](/ja/reference/workflow-steps/reports/typst-templates/what-a-template-receives/) — `data`、変数、定数、行ピッカー。
- [Template Files in Git](/ja/reference/workflow-steps/reports/typst-templates/files-in-git/) — フォルダー、インポート、画像、履歴、保存できるユーザー。
- [The Workspace Theme](/ja/reference/workflow-steps/reports/typst-templates/workspace-theme/) — ロゴ、色、フォント、用紙、フッター。
- [The Report Library](/ja/reference/workflow-steps/reports/typst-templates/library-reference/) — 書式設定、ページの装飾要素、`keep-table`、`qr`、`barcode`、グラフ。
- [Fonts, Limits and Warnings](/ja/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/) — レンダラーが備えているもの、限界、各警告の意味。
- [Report Cookbook](/ja/reference/workflow-steps/reports/typst-templates/cookbook/) — 各スターターのレシピ。

存在しないテンプレート、またはテンプレートが読み取るファイルがない場合は、エラーではなく警告になります。ステップは可能な範囲で描画し、そのパスを示す警告とともに終了します。フィールドから組み立てるなど、テンプレートが実行中に組み立てるファイルパスも、同じように代替で置き換えられます。ディスクに保持できないパス（ファイル名が長すぎる場合など）だけがレンダリングを停止させ、データファイルが存在しない場合の空の代替の中を、データがあるものとして読み取るテンプレートも同様です。フィールド名のつづりの誤りなど、テンプレート自体の誤りはエラーとなり、エディターに行番号とともに表示されます。

## はじめに

1. Report Single または Reports Batch ステップで、**出力**タブを開きます。**レポートテンプレート**グループに**レポートテンプレート**リストがあり、その横に**テンプレートを編集**ボタンと**新規テンプレート…** ボタンがあります。
2. **新規テンプレート…** ボタンを選択します。ワークスペースの Git に貢献する権限がない場合、このボタンは無効になり、*Changing report templates needs permission to contribute to the workspace's Git.* というツールチップが表示されます。
3. **新規レポートテンプレート**で、**開始元**でスターターを選択し、**ワークスペースのレポートリポジトリ内のフォルダー**に作成するフォルダーを入力して、**作成して開く**を選択します。ダイアログには、作成されるファイルが *Will create statement/main.typ* のように表示されます。ファイルがすでにあるフォルダーを指定すると、先に *statement already holds a template. Replace it?* と確認され、**置き換え**を選択すると、そのフォルダーの他のファイルは削除されます。
4. `main.typ` を編集します。入力を止めてからしばらくするとプレビューが再描画されます。**プレビューを更新**を選択すると、すぐに再描画されます。
5. **保存**を選択すると、変更されたファイルが、あなたの名前で 1 つのバージョンとしてコミットされます。
6. **テストレンダリング**を選択すると、実際の PDF を 1 つダウンロードできます。**テストを自分に送信**を選択すると、その PDF を自分宛てにメールで送信できます。
7. ステップに戻り、**レポートテンプレート**でフォルダーを選びます。

### スターター

**このステップのデータから**以外のスターターはワークスペーステーマを使用するため、ロゴ、色、フッターはあらかじめ正しく設定されています。各スターターの考え方は [The Report Cookbook](/ja/reference/workflow-steps/reports/typst-templates/cookbook/) で確認できます。

| スターター | 内容 |
|---|---|
| **明細書** | 顧客 1 社につき PDF 1 つ。明細行、残高、条件。 |
| **請求書** | 請求先、明細行、税額、請求合計額。 |
| **レター** | レターヘッド、宛先ブロック、差し込み段落。 |
| **表形式レポート** | 見出し付きのテーブル。ヘッダーはすべてのページで繰り返されます。 |
| **表紙ページ** | 任意のレポートセットの先頭に付ける表紙。 |
| **空白** | テーマ、見出し、フィールドの読み取り方を示す 1 行です。 |
| **このステップのデータから** | ステップのデータのすべてのフィールドを、最初の下書きとして、独自の A4 ページ（余白 2 cm）にレイアウトします。 |

**このステップのデータから**は、ステップのソース、変数、定数を読み取るため、ダイアログをステップから開いた場合にのみ表示されます。

### テンプレートを開く、またはパスを入力する

**テンプレートを編集**は、リストに表示されているテンプレートを開きます。**レポートテンプレート**のリストの先頭の項目は空で、*Pick a template* と表示されます。それ以降の項目は、レポートリポジトリ内で `main.typ` を含むフォルダーです。**パスを入力…** オプションを選択すると**テンプレートのパス**が開き、テンプレートのフォルダーまたはそのメインファイル（`statement/main.typ` など）を入力して、**このパスを使用**を選択します。パスには `{name}` 変数を含めることができ、ステップの実行時に値が入ります（例: `{year}/statement`）。このようなパスは 1 つのテンプレートではないため、**テンプレートを編集**は、解決先のフォルダーを編集するよう案内します。

## エディター

**レポートテンプレート**ウィンドウには、ファイル、ステップのフィールド、プレビュー、検出された問題が表示されます。

| パーツ | 機能 |
|---|---|
| **保存**、**履歴** | **保存**は変更されたファイルをコミットします。[**履歴**](/ja/reference/workflow-steps/reports/typst-templates/files-in-git/#履歴比較復元)にはバージョンが一覧表示されます。 |
| **テストレンダリング**、**テストを自分に送信** | ステップのデータを PDF に描画し、ダウンロードするか、あなた宛てにだけメールで送信します。 |
| **ワークスペーステーマ** | [テーマエディター](/ja/reference/workflow-steps/reports/typst-templates/workspace-theme/)を開きます。 |
| **ファイル** | テンプレートのフォルダー。**新規ファイル**と**画像をアップロード**があります。ワークスペーステーマのファイルも、*_theme/theme.json (workspace theme)* のように一覧表示されます。 |
| **フィールド** | ステップのソース、**変数**、**定数**。**フィールドを検索**があります。フィールドをクリックすると、カーソル位置に挿入されます。 |
| **プレビュー** | 描画結果の最初の数ページ。行ピッカーがあります。 |
| **問題と警告** | 問題ごとに 1 行で、**種類**（**エラー**または**警告**）、**場所**、**メッセージ**が表示されます。行を開くと、ファイル内のその位置に移動します。 |

### プレビュー、テストレンダリング、テストを自分に送信

3 つとも、未保存の編集内容を使って実行され、ステップ自身の設定も、保存済みかどうかに関係なく、フォームの現在の内容で読み取られます。

- プレビューには最初の 5 ページまでが描画され、それより多い場合は *Showing the first 3 of 12 pages.* と表示されます。
- **テストレンダリング**は、実際の PDF を 1 つ描画してダウンロードします。ドキュメントアカウントには何も書き込まれません。
- **テストを自分に送信**は、ステップと同じ方法で行を描画し、PDF を、PlaidCloud アカウントのアドレス宛てに、あなただけにメールで送信します。件名は *Test: statement, row 1* のようになり、警告はメールに一覧表示されます。アカウントにメールアドレスがない場合は、送信を拒否します。

プレビュー、**テストレンダリング**、**テストを自分に送信**は、各テーブルの最初の 100 行を読み取り、[Fonts, Limits and Warnings](/ja/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#制限) にある対話的な時間制限で停止します。ステップの実行では、すべての行を読み取ります。

### 保存

**保存**は、変更されたすべてのファイルを 1 つのバージョンとしてコミットします。エディターを開いた後に他のユーザーがそのフォルダーを保存した場合は、*The template changed since you opened it.* と表示されて拒否されます。その警告に**編集内容を保持して再読み込み**が表示され、選択すると、相手のバージョンを読み込みつつ、エディター内のあなたの編集内容はそのまま保持されます。1 回の保存で扱えるのは、最大 200 ファイル、5 MB までです。
