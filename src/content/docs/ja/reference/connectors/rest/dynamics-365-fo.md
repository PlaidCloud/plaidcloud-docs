---
title: Dynamics 365 Finance & Operations RESTコネクター
description: PlaidCloudでDynamics 365 Finance & Operations接続を設定し、OData/DMFエンティティをインポートして、仕訳を非同期で転記します。
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/connectors/rest/dynamics-365-fo.md
---

## APIドキュメント

D365 F&Oの[OData v4エンドポイント](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/odata)と[Data Management Framework](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-import-export)に、このコネクターが使用するエンドポイントと一括抽出パスが記載されています。

## 認証の仕組み

この接続は、Entra ID（Azure AD）の**クライアント資格情報**を使用してアプリケーションとして認証します。アプリ登録のクライアントIDとシークレットを、環境のリソースにスコープされたアクセストークンに交換します。対話型のサインインはありません。

## 設定

| フィールド | タイプ | 説明 |
|---|---|---|
| 名前 | テキスト | この接続の表示名。 |
| 環境URL | テキスト | D365 F&Oの環境URL（例：`https://yourorg.operations.dynamics.com`）。 |
| クライアントID | テキスト | Entraアプリ登録のアプリケーション（クライアント）ID。 |
| クライアントシークレット | テキスト | アプリ登録のクライアントシークレット。暗号化して保存されます。 |
| テナントID | テキスト | Azure ADのテナントID。 |
| 法人/会社（dataAreaId） | テキスト | 仕訳帳の転記と一括エクスポートで使用する会社です（例: `USMF`）。ODataによる取得では使用しません。 |

## インポートできるエンティティ

**Import D365 F&O Entity**ステップは、主勘定や顧客から顧客請求書明細行や在庫トランザクションまで、15のエンティティに対応しています。各取得は、エンティティのフィールドに対するフィルターを使用してODataを直接呼び出すか、Data Management Frameworkを通じて一括エクスポートを実行します。フィールドの詳細は[Import D365 F&O Entity](/ja/reference/workflow-steps/dynamics-365-fo/import-d365fo-entity/)ステップを参照してください。

## 仕訳の転記

**D365 F&O: Post Journal Entry**ステップは、PlaidCloudの共通ERP書き込みパイプラインを通じて総勘定元帳の仕訳を転記します。D365 F&Oの非同期カスタムサービスの仕訳転記アクションに送信し、最終状態になるまでポーリングし、確認してから仕訳を転記済みとして報告します。訂正では、元の仕訳を編集するのではなく、借方と貸方を入れ替えた新しい取消仕訳を転記します。フィールドのリファレンスは[D365 F&O: Post Journal Entry](/ja/reference/workflow-steps/dynamics-365-fo/dynamics-365-fo-post/)ステップを、転記の手順全体は[Dynamics 365 Finance & Operationsへの接続](/ja/guides/connections/dynamics-365-fo/)を参照してください。

## 既知の制限事項

| 制限事項 | 意味 |
|---|---|
| 一括エクスポートは開始までに時間がかかる | D365 F&Oのジョブを待つため、同じサイズのODataによる取得よりもはるかに長くかかります。 |
| 総勘定元帳の仕訳帳ヘッダーは、日付や財務ディメンションでフィルターすることはできない | どちらも含まれずに届くため、後からワークフローでフィルターすることもできません。 |
## 関連項目

- [Dynamics 365 Finance & Operationsへの接続（ガイド）](/ja/guides/connections/dynamics-365-fo/) — 接続の作成、テスト、エンティティのインポート、仕訳の転記までの手順。
- [Import D365 F&O Entity](/ja/reference/workflow-steps/dynamics-365-fo/import-d365fo-entity/)
- [D365 F&O: Post Journal Entry](/ja/reference/workflow-steps/dynamics-365-fo/dynamics-365-fo-post/)
- [ERP転記履歴の確認](/ja/guides/connections/erp-post-history/)
