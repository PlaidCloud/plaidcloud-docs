---
title: Report Singleステップ
description: テンプレート、データソース、設定可能なレイアウトオプションを使用して、PlaidCloud のワークフローステップから単一の PDF レポートを生成します。
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/report-single.md
---

## 説明



Typst テンプレートに、1 つ以上の PlaidCloud テーブルのデータを差し込んで PDF レポートを生成します。請求書、財務諸表、規制当局への提出書類、ブランド仕様のサマリーなど、書式の整った正式なレポートに使用します。

テンプレートは、ワークスペースのレポート用 Git リポジトリ内のフォルダーです。テンプレートがレイアウト（ページサイズ、フォント、固定テキスト、テーブルの配置）を定義し、入力テーブルが可変データを提供します。1 つのテンプレートから多数のレポート（顧客ごとに 1 つなど）を生成する場合は、[Reports Batchステップ](/ja/reference/workflow-steps/reports/reports-batch/)と比較してください。

**出力**タブの**レポートテンプレート**でテンプレートを選択するか、**新規テンプレート…** オプションを選択してスターターから作成します。**テンプレートを編集**を選択するとエディターが開き、プレビュー、テストレンダリング、バージョン履歴を利用できます。テンプレートの作成方法は [レポート開発者ガイド](/ja/reference/workflow-steps/reports/typst-templates/)を、ステップが渡すデータについては [What a Template Receives](/ja/reference/workflow-steps/reports/typst-templates/what-a-template-receives/)を参照してください。

存在しないテンプレート、またはテンプレートが読み取るファイルがない場合は、エラーではなく警告になります。ステップは可能な範囲でレンダリングし、そのパスを示す警告とともに終了します。テンプレートが実行中に組み立てるファイルパスも、同じように代替で置き換えられます。ディスクに保持できないパス（ファイル名が長すぎる場合など）だけがレンダリングを停止させ、データファイルの空の代替の中を、データがあるものとして読み取るテンプレートも同様です。


## テンプレートが読み取る名前

テンプレートは、**ソース**タブの各ソースと、**レポート定数（固定値）** の各定数を、それぞれの名前で読み取ります。新しいソースには `new_source`、`new_source_2` のような名前が付き、テンプレートはそのまま読み取れます。内容がわかる名前に変更してください。


## 保存時にチェックされる内容

すべてのソース名と定数名は、次の条件を満たす必要があります。

- **指定されている** — 空白の名前は拒否されます。
- **重複していない** — 2 つのソース、2 つの定数、またはソースと定数が同じ名前を共有することはできません。テンプレートからはそのうちの 1 つしか見えないためです。*Source name 'sales' is also a constant name; rename one of them.*
- **テンプレートが読み取れる** — 英字、数字、アンダースコアのみで、英字またはアンダースコアで始まる必要があります。*Constant name 'fiscal year' can't be read by the template: use letters, digits and underscores, starting with a letter or underscore.*
- **テンプレートの予約語ではない** — `True`、`False`、`None`、`true`、`false`、`none`、`not`、`self` は、データとは別の意味に解釈されます。*Source name 'self' is a word the template reserves, so it can't be read as a name.*


## テンプレートが実行できないこと

テンプレートはそれ専用のプライベートなフォルダー内で描画されるため、そのレポートの外には手が届きません。読み取れるのはワークスペースのレポートリポジトリ内のファイルだけで、ファイルを書き込むことも、パッケージをダウンロードすることもできません。読み込まれるのは、`qr` や `barcode` の基盤となるバーコードパッケージなど、PlaidCloud が提供するものだけです。

テンプレートが要求したファイルがリポジトリにない場合や、ディスクに保持できないパスの場合は、そのパスを示す警告が出力され、空の代替が使用されます。[Template Files in Git](/ja/reference/workflow-steps/reports/typst-templates/files-in-git/#インポート画像データファイル)を参照してください。

## 実行ごとに前回のPDFを置き換える

レポートを描画する前に、ステップは前回の実行が同じパスに残したファイルを削除します。レポートが失敗した場合や開始されなかった場合でも、後続のステップがこの実行のものとして配信してしまう古いPDFは残りません。削除できないファイルは、新しいファイルで上書きされます。[Reports Batchステップ](/ja/reference/workflow-steps/reports/reports-batch/)も、行ごとに同じ処理を行います。

レンダリングするテンプレートがないステップも、古いファイルを削除します。テンプレートが選択されていない場合、そのパスをこの実行の変数で解決できない場合、Typst テンプレートではない場合、リポジトリにない場合です。ステップは何も描画せず、警告とともに終了します。上書きする新しい PDF がないため、古いファイルを削除できないと、ステップは失敗します。

## 実行が途中で停止した場合

ステップの実行が完了前に停止し、再試行でも再び停止した場合（たとえば、メモリ不足になった場合）、[Reports Batchステップ](/ja/reference/workflow-steps/reports/reports-batch/#行が失敗した場合)と同様に、エラーにその理由が示されます。


## 例

例はまだありません...
