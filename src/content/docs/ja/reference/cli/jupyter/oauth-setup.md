---
title: OAuthトークン
description: PlaidCloud APIアクセス用のOAuthトークンを設定し、Jupyterノートブック、CLIツール、カスタムアプリケーションの接続を認証します。
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/cli/jupyter/oauth-setup.md
---

PlaidCloud には、HTTP リクエストを送信できるあらゆるアプリケーションから利用できる REST API があります。リクエストは OAuth トークンで保護されます。JSON-RPC は非推奨です。[JSON-RPC は非推奨](/ja/reference/cli/jupyter/command-line/#json-rpc-は非推奨)を参照してください。


## OAuthトークンの取得

OAuthトークンは、PlaidCloud アプリで生成します。自分に割り当てられている現在のOAuthトークンの一覧を表示したり、新しいトークンを生成したりするには、`Analyze > Tools > Registered Systems` に移動します。

移動したら、既存のトークンを確認することも、新しいトークンを作成することもできます。**タイプ**が **API クライアント**のクライアントを使用してください。**BI / 外部データフィード**クライアントは、BI フィードでのみ動作します。

登録済みシステムは、あなたとして動作します。あなたの権限だけを持ち、それ以上は持たず、あなたが開けるドキュメントアカウントを開き、あなたが使用できる接続を使用します。

## OAuth PlaidCloud設定ファイルのダウンロード
「Register a New System」を選択します。

フォームに入力し、一覧で見つけられるように、入力した名前を控えておきます。

作成したら、歯車アイコンをクリックして、登録済みシステムのレコードを開きます。設定ファイルのテキストが表示されます。

注：上部のドロップダウンから、この接続で使用するプロジェクトを必ず選択してください。選択したプロジェクトの一意の識別子が設定に追加されます。

このテキストを、お使いのシステム上の plaid.conf ファイルにコピーします。このファイルは .plaid ディレクトリに配置します。

## 設定ファイルをローカルに作成する
ノートブックのディレクトリ、またはコマンドラインで操作する予定の場所より1つ上の階層にディレクトリを作成します。ディレクトリの名前は `.plaid` にします。

`.plaid` ディレクトリの中に `plaid.conf` というファイルを作成し、上でコピーした内容を貼り付けます。ファイルを保存すると、PlaidCloudユーティリティとrpcメソッドを使って接続できるようになります。


## 証明書のチェック

バージョン 1.29.0 以降、`plaidcloud-rpc` は、接続が引数、`plaid.conf`、`__PLAID_VERIFY_SSL__` 環境変数のいずれで構成されている場合でも、デフォルトでワークスペースの TLS 証明書をチェックします。ネットワークプロキシ経由の接続でプロキシの証明書をお使いのマシンが信頼していないなど、証明書をチェックしてはならない接続では、`plaid.conf` の `verify_ssl: false`、PlaidCloud の環境変数で接続を構成する場合は `False` に設定した `__PLAID_VERIFY_SSL__`、または引数として渡す `verify_ssl=False` が必要です。PlaidXL 接続（`PlaidXLConnect`）は、証明書をオペレーティングシステムが信頼する証明書に照らしてチェックするため、お使いのコンピューターがすでに信頼しているネットワークプロキシは引き続き機能します。


## 登録済みシステムのシークレットを置き換える

登録済みシステムのシークレットが漏洩した可能性がある場合は、その構成にあるクライアント ID を使用し、REST API で置き換えます。

```text
POST /rest/v1/analyze/oauth/client/rotate-secret?clientid=<client id>
```

登録済みシステムのシークレットを置き換えられるのは、そのシステムのオーナーだけです。レスポンスには新しいシークレットが含まれ、古いシークレットは直ちに使用できなくなります。そのシークレットを使用しているすべての `plaid.conf` ファイルを更新してください。


## 高度な使い方

`.plaid` フォルダーは、使用する場所の近くに置くと便利ですが、実際には上位のディレクトリツリーのどこにでも配置できます。初期化処理は、`.plaid` ディレクトリが見つかるまでディレクトリツリーをさかのぼります。

複数の処理がアクセスを必要とし、下位階層の同じディレクトリ構造に共存させられない場合は、`.plaid` ディレクトリをより上位に配置すると便利なことがあります。


## パスの指定（オプション）
ローカルのJupyterノートブックをインストールして使用している場合、またはコマンドラインから操作している場合は、ヘルパーツールを使って、データ、Excelファイル、その他のデータをエクスポートしたり、ローカルのデータをデータフレームに読み込んだりできます。そのためには、paths.yaml ファイルが必要です。

`plaid.conf` ファイルに加えて、`paths.yaml` ファイルを作成します。`paths.yaml` は、`.plaid` ディレクトリ内の `plaid.conf` ファイルと同じ階層に置きます。次のパス情報を記述します。

```yaml
paths:
 PROJECT_ROOT: '{WORKING_USER}/Documents'
 LOCAL_STORAGE: '{PROJECT_ROOT}/local_storage'
 DEBUG: '{PROJECT_ROOT}/local_storage'
 REPORTS: '{PROJECT_ROOT}/reports'
 
 create: []
 local: {}
```
