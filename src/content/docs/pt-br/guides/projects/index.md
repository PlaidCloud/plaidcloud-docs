---
title: Projetos
description: Configure e gerencie projetos do PlaidCloud para organizar fluxos de trabalho, tabelas, importações de dados e outros objetos de análise por finalidade.
sidebar:
  label: Projetos
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/projects/index.md
---

Um **projeto** é a unidade de trabalho do PlaidCloud. Cada projeto tem seus próprios dados, fluxos de trabalho, dimensões e histórico de auditoria. Os projetos não compartilham estado entre si: são isolados, o que os torna o limite natural para separar análises distintas, processos de negócio ou produtos de dados.

A maioria das equipes começa com um projeto por área de análise: um projeto para alocação de custos de pessoal, outro para análise de receita, outro para o fechamento mensal, ou o que corresponder à forma como a equipe pensa o próprio trabalho.

## O que há nesta seção

- [Gerenciar projetos](/pt-br/guides/projects/managing-projects/) — crie, configure e organize projetos no seu espaço de trabalho
- [Data Foundation: o Common Finance Model](/pt-br/guides/projects/data-foundation/) — traga dados de ERP de vários sistemas e instâncias de ERP, por meio das conexões diretas, para um único Common Finance Model que relatórios, métricas e assistentes de IA leem
- [Primeiros passos com o Data Foundation](/pt-br/guides/projects/data-foundation-getting-started/) — as etapas, de um projeto novo até um modelo carregado, verificado e entregue
- [Comprovação e fechamento mensal do Data Foundation](/pt-br/guides/projects/data-foundation-proof/) — as cinco garantias por trás de cada carga, o quão atualizado está cada sistema, o fechamento de um mês e as notificações que avisam que um projeto precisa de atenção
- [Painéis, métricas e caminhos de análise do Data Foundation](/pt-br/guides/projects/data-foundation-dashboards/) — os dezoito painéis que todo projeto do Data Foundation recebe, quem os vê e as métricas e os caminhos de análise com que o Weave responde
- [Data Foundation com um agente de IA conectado por MCP](/pt-br/integrations/ai-coding-agents/data-foundation/) — peça a um agente de IA, ou à API REST, que leia a situação de um projeto, explique um valor das demonstrações dele, redija o comentário do fechamento mensal e responda às perguntas dele
- [Cost to Serve](/pt-br/guides/projects/cost-to-serve/) — distribua a despesa operacional aos clientes por atividade e veja a margem após o custo de atendê-los
- [Operational Transfer Pricing](/pt-br/guides/projects/operational-transfer-pricing/) — teste o nível de lucro de cada entidade em relação às faixas da sua política e veja o ajuste
- [Página inicial do projeto](/pt-br/guides/projects/project-home/) — veja um projeto de relance e gerencie suas variáveis, agendamentos, acesso, padrões de dados e aplicativos
- [Modelo de dados e elementos de projeto](/pt-br/guides/projects/data-model/) — descreva uma só vez uma coluna que suas tabelas compartilham e veja quais tabelas a compartilham
- [O que mudou](/pt-br/guides/projects/what-changed/) — veja quem ou o que alterou um projeto em um período, recoloque itens e emita relatórios de auditoria
- [Exibir projetos](/pt-br/guides/projects/viewing-projects/) — encontre e abra projetos existentes e acompanhe o que é executado e alterado neles
- [Gerenciar hierarquias](/pt-br/guides/projects/managing-hierarchies/) — estrutura de pastas para organizar muitos projetos
- [Gerenciar tabelas e visões](/pt-br/guides/projects/managing-tables-and-views/) — a camada de dados dentro de um projeto
- [Gerenciar editores de dados](/pt-br/guides/projects/managing-data-editors/) — quem pode modificar os dados do projeto
- [Exibir o log do projeto](/pt-br/guides/projects/viewing-the-project-log/) — trilha de auditoria das alterações
- [Arquivar um projeto](/pt-br/guides/projects/archive-a-project/) — preserve o trabalho concluído sem excluí-lo
- [Trilhas de navegação e links](/pt-br/guides/projects/breadcrumbs-and-shareable-links/) — suba um nível a partir de qualquer janela e compartilhe um link para o que você está vendo
- [Comparar e mesclar projetos](/pt-br/guides/projects/compare-and-merge-projects/) — compare dois projetos e copie alterações selecionadas entre eles
- [Exportar para formato portátil](/pt-br/guides/projects/export-to-portable-format/) — empacote um projeto como um programa independente em Python + DuckDB que roda fora da plataforma
- [Gerenciar o armazenamento](/pt-br/guides/projects/managing-storage/) — veja o que seu espaço de trabalho armazena e defina por quanto tempo as tabelas mantêm o histórico
- [Organizar o trabalho com rótulos](/pt-br/guides/projects/organizing-with-labels/) — marque fluxos de trabalho, etapas, tabelas e outros objetos para agrupá-los e filtrá-los
- [Compartilhar links](/pt-br/guides/projects/sharing-links/) — copie um link da barra de endereços que abre diretamente um projeto, fluxo de trabalho, tabela ou dimensão

## Relacionados

- [Conceitos](/pt-br/get-started/concepts/) — como os projetos se relacionam com espaços de trabalho, membros e o modelo de dados em geral
- [Fluxos de trabalho](/pt-br/guides/workflows/) — a primitiva de automação que vive dentro de um projeto
- [Gerenciamento de acesso](/pt-br/administration/access/) — controles em nível de espaço de trabalho que determinam quem pode ver e editar projetos
