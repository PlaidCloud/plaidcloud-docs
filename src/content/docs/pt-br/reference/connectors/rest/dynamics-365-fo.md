---
title: Conector REST do Dynamics 365 Finance & Operations
description: Configure uma conexão com o Dynamics 365 Finance & Operations no PlaidCloud para importar entidades OData/DMF e lançar lançamentos contábeis de forma assíncrona.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/connectors/rest/dynamics-365-fo.md
---

## Documentação da API

Os [endpoints OData v4](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/odata) e o [Data Management Framework](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-import-export) do D365 F&O documentam os endpoints e o caminho de extração em massa usados por este conector.

## Como funciona a autenticação

A conexão se autentica como um aplicativo usando **credenciais de cliente** do Entra ID (Azure AD): o ID do cliente e o segredo de um registro de aplicativo são trocados por um token de acesso, com escopo no recurso do ambiente. Não há login interativo.

## Configuração

| Campo | Tipo | Descrição |
|---|---|---|
| Nome | Texto | Nome de exibição desta conexão. |
| URL do ambiente | Texto | A URL do seu ambiente D365 F&O, por exemplo `https://yourorg.operations.dynamics.com`. |
| ID do cliente | Texto | O ID do aplicativo (cliente) do registro de aplicativo do Entra. |
| Segredo do cliente | Texto | O segredo do cliente do registro de aplicativo. Armazenado de forma criptografada. |
| ID do tenant | Texto | O ID do seu tenant do Azure AD. |
| Entidade legal / Empresa (dataAreaId) | Texto | A empresa usada pelo lançamento de diários e pelas exportações em massa, por exemplo, `USMF`. Uma extração OData não a usa. |

## Entidades disponíveis para importação

A etapa **Import D365 F&O Entity** cobre 15 entidades, de contas principais e clientes a linhas de faturas de cliente e transações de estoque. Cada extração chama o OData diretamente, com filtros nos campos da sua entidade, ou executa uma exportação em massa pelo Data Management Framework. Consulte a etapa [Import D365 F&O Entity](/pt-br/reference/workflow-steps/dynamics-365-fo/import-d365fo-entity/) para a referência completa dos campos.

## Lançamento de lançamentos contábeis

A etapa **D365 F&O: Post Journal Entry** lança lançamentos contábeis do razão geral pelo pipeline de gravação de ERP compartilhado do PlaidCloud: envia para a ação assíncrona de lançamento de diário do serviço personalizado do D365 F&O, consulta até um estado final e confirma antes de informar que um lançamento foi efetuado. Uma correção lança um novo lançamento de estorno, com débito e crédito invertidos, em vez de editar o original. Consulte a etapa [D365 F&O: Post Journal Entry](/pt-br/reference/workflow-steps/dynamics-365-fo/dynamics-365-fo-post/) para a referência dos campos e [Conectar ao Dynamics 365 Finance & Operations](/pt-br/guides/connections/dynamics-365-fo/) para o passo a passo completo de lançamento.

## Limitações conhecidas

| Limitação | O que significa |
|---|---|
| Uma exportação em massa demora mais para começar | Ela aguarda um trabalho no D365 F&O e, por isso, demora muito mais que uma extração OData do mesmo tamanho. |
| Não é possível filtrar os cabeçalhos de diário do razão geral por data nem por dimensão financeira | Eles chegam sem nenhuma das duas, por isso um fluxo de trabalho também não pode filtrá-los depois. |
## Relacionados

- [Conectar ao Dynamics 365 Finance & Operations (guia)](/pt-br/guides/connections/dynamics-365-fo/) — passo a passo: criar a conexão, testá-la, importar uma entidade e lançar um diário.
- [Import D365 F&O Entity](/pt-br/reference/workflow-steps/dynamics-365-fo/import-d365fo-entity/)
- [D365 F&O: Post Journal Entry](/pt-br/reference/workflow-steps/dynamics-365-fo/dynamics-365-fo-post/)
- [Revisar o histórico de lançamentos de ERP](/pt-br/guides/connections/erp-post-history/)
