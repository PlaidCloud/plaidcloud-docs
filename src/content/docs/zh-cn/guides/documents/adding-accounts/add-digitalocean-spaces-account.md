---
title: 添加 DigitalOcean Spaces 账户
description: 将 DigitalOcean Spaces 存储账户添加到 PlaidCloud，以便使用 DigitalOcean 的 S3 兼容对象存储导出数据文件。
sidebar:
  order: 10
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/documents/adding-accounts/add-digitalocean-spaces-account.md
---

## DigitalOcean Spaces 设置

这些步骤需要在 DigitalOcean 控制面板中完成。

1. 登录 [DigitalOcean 控制面板](https://cloud.digitalocean.com)
2. 在左侧边栏中导航到 **Spaces Object Storage**
3. 如果还没有 Space，则创建一个。记下 Space 名称和区域（例如 `nyc3`）。
4. 导航到 **API > Spaces Keys**（位于 Tokens 部分下）
5. 选择 **Generate New Key**
6. 为密钥命名
7. 复制 **Key**（访问密钥）和 **Secret**。保存这两项，供下面的 PlaidCloud 文档设置使用。机密只显示一次。
8. 记下 Space 所在区域的端点 URL。它遵循 `https://{region}.digitaloceanspaces.com` 格式（例如 `https://nyc3.digitaloceanspaces.com`）

现在，您已具备将 DigitalOcean Spaces 账户添加到 PlaidCloud 文档所需的一切。


## PlaidCloud 文档设置

1. 登录 PlaidCloud
2. 选择新文档账户所在的工作区
3. 转到 `Document > Manage`
4. 选择**新建账户**按钮
5. 选择 `DigitalOcean Spaces` 作为服务类型
6. 填写名称和描述
7. 将**起始路径**输入为端点 URL 后跟 Space 名称：`https://nyc3.digitaloceanspaces.com/my-space`
8. 输入**区域**（例如 `nyc3`、`sfo3`、`ams3`）
9. 为您的用例选择合适的**安全模型**。如果不确定，请保留为 `Private`。
10. 将 **Key** 粘贴到“身份验证凭据”下的“访问密钥 ID”字段中
11. 将 **Secret** 粘贴到“身份验证凭据”下的“机密访问密钥”字段中
12. 选择“保存”按钮，新的文档账户即可投入使用

## 此账户可用于哪些操作

导出步骤可以将文件写入此账户。以下操作目前尚不可用：

- 从此账户导入文件或浏览文件
- 大多数 Excel 导出，因为导出会先查找现有工作簿，以保留其中的其他工作表
- 追加到文件或拆分为多个文件的 CSV 导出
- 设置为在文件已存在时失败的任何导出
