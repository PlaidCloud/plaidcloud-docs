---
title: The Workspace Theme
description: ワークスペース内のテーマを適用するすべての Typst レポートテンプレートが共有する、ロゴ、会社名、色、フォント、用紙サイズ、余白、フッターの設定方法と、テンプレートからそれらを読み取る方法を説明します。
sidebar:
  order: 6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/reports/typst-templates/workspace-theme.md
---

ワークスペーステーマは、レポートリポジトリ内の 1 つのファイル `_theme/theme.json` です。`#show: themed` で始まるすべてのテンプレートは、ヘッダー、フッター、フォント、用紙、余白をこのファイルから取得するため、変更はそのようなすべてのレポートに、次回の描画で反映されます。**ラベル**と**このステップのデータから**を除くすべてのスターターがこの方法を使用しています。この 2 つは独自にページを設定します。

テンプレートエディターの**ワークスペーステーマ**から開きます。**ワークスペースレポートテーマ**ウィンドウでは、左側にフィールド、右側に**サンプルページ**が表示されます。*Used by 4 templates. They pick up changes on their next render.* は、`main.typ` を含むテンプレートフォルダーの数を、`themed` を使用しているかどうかにかかわらず数えたものです。**表示に使うテンプレート**で、**組み込みのサンプル**か、*statement (with no data)* のようなフォルダーのいずれかを選択すると、ご自身のテンプレートでテーマを確認できます。

## フィールド

| グループ | フィールド | `theme.json` のキー | デフォルト |
|---|---|---|---|
| **ブランド** | **ロゴ** | `logo` | なし。`_theme` フォルダー内の画像のファイル名です。 |
| **ブランド** | **会社名** | `company` | 空です。ヘッダーの右側に表示されます。 |
| **色** | **プライマリ** | `primary` | `#1f4e79`。見出しと会社名です。 |
| **色** | **アクセント** | `accent` | `#c55a11`。テンプレートが描画する罫線と強調表示に使います。 |
| **色** | **グラフの色** | なし | フィールドではありません。ライブラリのグラフが使用する色のプレビューで、8 色のスウォッチが並び、系列ごとに 1 色が対応します。系列 1 と 2 は、**プライマリ**と**アクセント**を変更するとそれに追従し、系列 3〜8 は固定です。 |
| **色** | **テキスト** | `text` | `#222222`。本文のテキストです。 |
| **種類とページ** | **見出し** | `heading_font` | DejaVu Sans |
| **種類とページ** | **本文** | `body_font` | DejaVu Sans |
| **種類とページ** | **用紙** | `paper` | `a4`。エディターでは `a4`、`us-letter`、`us-legal`、`a3`、`a5` を選択できます。 |
| **種類とページ** | **余白** | `margins` | `20mm` |
| **フッター** | **フッターのテキスト** | `footer_text` | 空です。フッターの左側に表示されます。 |
| **フッター** | **ページ番号** | `page_numbers` | オン: フッターの右側に *Page 2 of 3* と表示されます。 |

- テンプレートのグラフは、最初の系列を**プライマリ**、2 番目の系列を**アクセント**で描画し、続いて 6 色の固定色を使用するため、テーマを変更するとグラフの色も変わります。独自の `colors` を渡すグラフは、その色を維持します。[グラフ](/ja/reference/workflow-steps/reports/typst-templates/library-reference/#グラフ)を参照してください。
- **ロゴをアップロード**は、画像をバージョンとして直ちに `_theme` に追加し、**ロゴ**にその名前を入力します。*Save the theme to use it.*
- **theme.json を直接編集**は、ファイルのテキスト表示とフィールド表示を切り替えます。フィールドのないキーはテキスト表示で編集します。`page_label` と `page_of` にはフィールドがありません。これらは、*Page 2 of 3* の `Page` と `of` にあたる語で、ほかの言語で表記するワークスペース向けです。ファイルが有効な JSON ではない場合、オブジェクトではない場合、またはフィールドで表示できない値がある場合は、テキストとして開きます。
- **破棄**は編集内容を破棄します。**テーマを保存**は `theme.json` を 1 つのバージョンとしてコミットします。
- 色は `#rgb` または `#rrggbb` の形式で書きます。**用紙**は、Typst が認識する用紙サイズの名前です。**余白**は、`20mm` や `0.75in` のような 1 つの長さです。`company` に数値を指定するなど、デフォルトと異なる型のキーは、保存時に拒否されます。*theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter.* ライブラリが認識しないキーは、保持されますが無視されます。
- 中国語、日本語、韓国語のテキストは、フォントに関係なく Noto Sans CJK にフォールバックします。フォントの一覧は [Fonts, Limits and Warnings](/ja/reference/workflow-steps/reports/typst-templates/fonts-limits-and-warnings/#フォント) にあります。
- テーマの保存には、テンプレートの保存と同じ権限が必要です。詳しくは [Template Files in Git](/ja/reference/workflow-steps/reports/typst-templates/files-in-git/#読み取りと保存ができるユーザー) を参照してください。

テーマが保存されていない場合は、デフォルトが適用されます。不正な値を含むテーマがリポジトリにプッシュされても、レポートは失敗しません。描画ではその値を除外して警告します。たとえば *_theme/theme.json: "paper" must be a paper size Typst knows, such as a4 or us-letter, so the default is used* のようになります。JSON オブジェクトではないファイルの場合は、*_theme/theme.json is not a JSON object, so the default theme is used* と警告します。

## テンプレートでテーマを使用する方法

`#show: themed` は、すべてのページをテーマに従ってレイアウトします。

- ヘッダーには、左側に高さ 10 mm のロゴ、右側にプライマリカラーの会社名が入ります。
- フッターには、左側にフッターのテキストが入り、**ページ番号**がオンの場合は、右側に 8 pt のページ番号が入ります。
- 本文には本文フォント、見出しにはプライマリカラーの見出しフォントが使われ、どちらも Noto Sans CJK へのフォールバックがあります。本文は、テキストの色で 10 pt です。
- スロットより幅が広い会社名やフッターのテキストは、スロット内で折り返されます。余白は、ヘッダーやフッターを収めるために広がります。ただし、ページの高さの 3 分の 1 を超える場合は、省略記号を付けて 1 行に切り詰められます。**余白**の設定は、ページの短い方の辺の 3 分の 1 までに抑えられます。

`theme` はテンプレートでも使用でき、保存された値をデフォルトに重ねたディクショナリとして提供されるため、テンプレートで同じ色を使って描画できます。

```typ
#import "/plaid/v1/lib.typ": *
#show: themed

#text(size: 22pt, weight: "bold", fill: rgb(theme.primary))[Statement]
#line(length: 100%, stroke: 1.5pt + rgb(theme.accent))
```

`themed` を呼び出さないテンプレートは、独自にページを設定しますが、`theme` は引き続き読み取れます。一部だけを上書きするには、**表形式レポート**スターターが `#set page(flipped: true)` で行っているように、`#show: themed` の後に独自の `#set page(...)` を記述します。
