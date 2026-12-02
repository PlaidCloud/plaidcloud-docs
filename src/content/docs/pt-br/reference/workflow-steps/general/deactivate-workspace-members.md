---
title: Deactivate Workspace Members (etapa)
description: Desative membros do espaço de trabalho listados em uma tabela de projeto, identificados pelo endereço de e-mail ou pelo nome de usuário.
sidebar:
  order: 12
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/workflow-steps/general/deactivate-workspace-members.md
---

import { Aside } from '@astrojs/starlight/components';

## Descrição

Desativa os membros do espaço de trabalho indicados em uma tabela de origem. Use-a para automatizar o desligamento a partir de uma lista oficial — uma extração de RH ou uma revisão de acessos — em vez de desativar pessoas manualmente.

Use-a em conjunto com [Get Workspace Members (etapa)](/pt-br/reference/workflow-steps/general/get-workspace-members/) para montar a lista de quem não deve mais ter acesso.

<Aside type="caution" title="Isto revoga o acesso">
  Todo membro correspondente perde o acesso quando a etapa é executada. Verifique se a tabela
  de origem contém apenas quem você pretende desativar antes de agendar esta etapa.
</Aside>

## Para quem a etapa é executada

A etapa desativa membros somente para alguém que tem permissão para gerenciar membros. Essa pessoa é quem iniciou a execução. Para uma execução que nenhuma pessoa iniciou, como uma execução agendada, é quem salvou a etapa por último. Quando essa pessoa não tem a permissão, a etapa para antes de desativar qualquer membro, com um erro que diz de quem é a permissão que falta.

## Administradores do espaço de trabalho na lista

[Somente um administrador do espaço de trabalho pode desativar um administrador do espaço de trabalho](/pt-br/administration/access/member-management/#alterar-um-administrador-do-espaço-de-trabalho). A etapa é executada como a conta de serviço do projeto, que nunca é administradora do espaço de trabalho; por isso, quando a lista inclui administradores, ela mantém esses administradores ativos, seja quem for que iniciou a execução, desativa todos os demais e termina com erro, com uma mensagem que informa quantos membros ela desativou e nomeia cada administrador que manteve ativo. Os membros que ela desativou continuam desativados. Para desativar um administrador, peça a um administrador do espaço de trabalho que faça isso no Identity.

## Configuração

### Parâmetro de pesquisa de membros

Como as linhas da tabela de origem são associadas aos membros. Escolha uma:

- **E-mail** (padrão)
- **Nome de usuário**

## Relacionados

- [Etapas gerais](/pt-br/reference/workflow-steps/general/)
- [Get Workspace Members (etapa)](/pt-br/reference/workflow-steps/general/get-workspace-members/)
- [Gerenciamento de membros](/pt-br/administration/access/)
