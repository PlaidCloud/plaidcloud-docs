---
title: OAuth 令牌
description: 为 PlaidCloud API 访问设置 OAuth 令牌，用于认证 Jupyter 笔记本、CLI 工具和自定义应用连接。
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/cli/jupyter/oauth-setup.md
---

PlaidCloud 提供 REST API，任何能够发送 HTTP 请求的应用程序都可以使用。请求通过 OAuth 令牌进行保护。JSON-RPC 已弃用；请参阅[JSON-RPC 已弃用](/zh-cn/reference/cli/jupyter/command-line/#json-rpc-已弃用)。


## 获取 OAuth 令牌

OAuth 令牌在 PlaidCloud 应用中生成。要查看分配给您的当前 OAuth 令牌列表并生成新令牌，请前往 `Analyze > Tools > Registered Systems`。

进入后，可以查看现有令牌，也可以选择创建新令牌。请使用**类型**为 **API 客户端**的客户端：**BI / 外部数据源**客户端只适用于 BI 数据源。

已注册系统以您的身份行事。它拥有您的权限，不会更多，并且可以打开您能打开的文档账户、使用您能使用的连接。

## 下载 OAuth PlaidCloud 配置文件
选择“Register a New System”。

填写表单，并记下您输入的名称，以便在列表中找到它。

创建完成后，点击齿轮图标打开已注册系统的记录。这将显示配置文件的文本。

注意：请务必从顶部的下拉列表中选择要使用此连接的项目。项目唯一标识符会被添加到配置中。

将此文本复制到系统上的 plaid.conf 文件中，并将其放在 .plaid 目录中。

## 在本地创建配置文件
在笔记本目录的上一级目录，或计划使用命令行交互的位置的上一级目录中，创建一个名为 `.plaid` 的目录。

在 `.plaid` 目录中创建一个名为 `plaid.conf` 的文件，并将上面复制的内容粘贴到该文件中。保存文件后，即可使用 PlaidCloud 实用工具和 rpc 方法进行连接。


## 证书检查

从 1.29.0 版本起，`plaidcloud-rpc` 默认会检查您工作区的 TLS 证书，无论连接是通过参数、`plaid.conf` 还是 `__PLAID_VERIFY_SSL__` 环境变量配置的。不得检查该证书的连接（例如通过其证书不受您的机器信任的网络代理建立的连接），需要在 `plaid.conf` 中设置 `verify_ssl: false`，在由 PlaidCloud 的环境变量配置连接时将 `__PLAID_VERIFY_SSL__` 设为 `False`，或将 `verify_ssl=False` 作为参数传入。PlaidXL 连接（`PlaidXLConnect`）会对照操作系统信任的证书检查该证书，因此您的计算机已经信任的网络代理仍可正常使用。


## 替换已注册系统的密钥

如果已注册系统的密钥可能已经泄露，请替换该密钥。只有已注册系统的所有者才能执行此操作。在**身份**中打开 **API 客户端**，在该客户端所在行选择**重新生成密钥**，然后选择**重新生成**。窗口会显示新密钥供您复制。只有在您有权更改安全组时，才会显示此操作。

如需改用 REST API 替换，请使用其配置中的客户端 ID：

```text
POST /rest/v1/analyze/oauth/client/rotate-secret?clientid=<client id>
```

响应中包含新密钥。旧密钥不能再用于获取令牌，已签发的令牌在到期前仍然有效，因此请更新所有使用它的 `plaid.conf` 文件。


## 高级用法

虽然将 `.plaid` 文件夹放在靠近使用位置的地方比较方便，但它实际上可以放在上级目录树中的任意位置。初始化过程会沿目录树向上查找，直到找到 `.plaid` 目录。

如果有多个操作都需要访问，但无法共存于同一个较低层级的目录结构中，将 `.plaid` 目录放在更高的层级可能会很有用。


## 可选的路径设置
如果使用本地 Jupyter 笔记本安装或在命令行中操作，可以借助辅助工具导出数据、Excel 文件和其他数据，也可以将本地数据读入 DataFrame。为此需要一个 paths.yaml 文件。

除 `plaid.conf` 文件外，还需创建一个 `paths.yaml` 文件。`paths.yaml` 应与 `.plaid` 目录中的 `plaid.conf` 文件位于同一级。它应包含以下路径信息：

```yaml
paths:
 PROJECT_ROOT: '{WORKING_USER}/Documents'
 LOCAL_STORAGE: '{PROJECT_ROOT}/local_storage'
 DEBUG: '{PROJECT_ROOT}/local_storage'
 REPORTS: '{PROJECT_ROOT}/reports'
 
 create: []
 local: {}
```
