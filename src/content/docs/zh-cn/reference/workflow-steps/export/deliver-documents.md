---
title: 投递文档
description: 通过电子邮件发送表中指明的文档，或将它们复制到文档账户，每份文档只投递一次，并记录每次投递和失败。
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/export/deliver-documents.md
---

## 说明

**投递文档**会发送表中指明的文档：以电子邮件附件的形式发送，或复制到文档账户的某个文件夹中。每份文档对每个目标只投递一次。您可以随意多次运行该步骤：已投递到某个目标的文档不会再次发送到那里，失败的文档会在下次运行时重试。

## 配置

**常规**选项卡有四个部分。

- **操作**：**操作**可选**投递文档**或**处理待确认的文档**。
- **文档**：指明文档的**表**，每次投递一行。对于列名不同的表，**▸ 列名(仅在不同时填写)** 会为每一列打开一个字段。
- **电子邮件**：每封电子邮件的**主题**（留空时为 *PlaidCloud document*）和**消息**（留空时为主题）。两者都可以使用变量。
- **输出**：**结果表**，表的每一行对应一行：`key`、`document_account`、`document_path`、`channel`、`target`、`status`、`attempts`、`last_error` 和 `delivered_at`。

### 表的列

| 列 | 内容 |
|---|---|
| `document_account` | 文档所在的文档账户。 |
| `document_path` | 文档在该账户中的路径。 |
| `channel` | `email` 或 `account`。留空视为 `email`。 |
| `target` | 对于 `email`，为要发送到的地址。对于 `account`，为要复制到的文档账户。 |
| `target_path` | 对于 `account`，为目标账户中的文件夹。 |
| `key` | 可选：该次投递自己的键。 |

要投递到文档账户，您需要拥有对它的写入权限。

## 每份文档只投递一次

每次投递都有一个键。没有 `key` 列时，键由项目、文档、其内容、渠道和目标生成，因此更改过的文档是一次新的投递，未更改的文档绝不会再次发送到同一目标。`key` 列有值时，键就是该值加上目标，因此内容无关紧要：键和目标已经投递过的行不会再次发送，即使是另一份文档也是如此，并且会有一条警告写明已被投递的文档。

结果表中的每一行都有一个 `status`：

- `delivered`：在本次运行中已发送。
- `kept`：已由更早的运行投递，因此不再发送。
- `failed`：发送失败。`last_error` 会说明原因，下次运行会再次尝试。任何投递失败时，步骤都会以一个统计失败数的错误结束，因此步骤的重试策略会再次运行它；再次运行绝不会把已投递的文档发送第二次。
- `not_found`：文档路径下没有文件，并有一条写明该路径的警告。
- `sending`：待确认（见下文）。

### 步骤无法使用的行

没有文档账户、路径或目标的行、渠道不是 `email` 或 `account` 的行、键过长的行，或者对于 `account`，您指定的文件夹列在表中不存在的行，会被标记为 `failed`，步骤会写明前几行此类行并统计其余行：写在警告中，或者在同时有投递失败时写在错误中。再次运行步骤不会改变它们；请修正表。

## 待确认的投递

投递在发送之前会被记录为 `sending`。如果运行在发送文档与记录结果之间停止，该投递会保持 `sending`，因为 PlaidCloud 无法判断它是否已送达。待确认的投递绝不会自行再次发送：在您处理它之前，步骤每次运行都会发出警告，写明被保留的前几个键并统计其余的。

要处理，请先检查文档是否已送达，然后在有两列的表上，用**处理待确认的文档**运行该步骤：

- `key`：该次投递的键，来自结果表或警告。
- `status`：已送达时为 `delivered`；要在下次投递运行时再次发送，则为 `failed`。

只有本项目中仍为 `sending` 的投递才会被更改。找不到的键，或处于其他状态的投递，会保持原样并给出警告；没有键的行，或 status 既不是 `delivered` 也不是 `failed` 的行，会被标记为 `failed` 并给出警告。

## 过账模式

该步骤遵循运行的[过账模式](/zh-cn/guides/workflows/run-a-workflow/#选择过账模式)：

- **实时**会真正投递或处理。
- **模拟**不发送任何内容，也不记录任何内容。将要进行的投递显示为 `would_deliver`，步骤以警告 *Simulate: nothing was sent.*（或 *Simulate: nothing was settled.*）结束。
- **关闭**会跳过该步骤。

## 缺失的表

不存在的**表**，或没有列或没有行的**表**，不是错误：步骤会以警告结束，并且不投递任何内容。缺少该操作所需的某一列的表会使步骤以写明该列的错误结束。您指定的键列或渠道列在表中不存在时，步骤会以警告结束，并且不投递任何内容。

## 相关内容

- [凭证编号](/zh-cn/reference/workflow-steps/export/number-documents/)：从无间断的系列中为每份文档分配编号。
- [Notify Via Email 步骤](/zh-cn/reference/workflow-steps/notifications/notify-via-email/)：从工作流发送带附件的电子邮件。
- [选择过账模式](/zh-cn/guides/workflows/run-a-workflow/#选择过账模式)
- [导出步骤](/zh-cn/reference/workflow-steps/export/)
