---
title: Onde estão os fluxos de trabalho
description: Navegue até os fluxos de trabalho do PlaidCloud em seus projetos e gerencie-os usando a interface de fluxos de trabalho e as ferramentas de navegação do projeto.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/workflows/where-are-workflows.md
---

Os fluxos de trabalho ficam dentro de projetos. Para encontrá-los:

1. No menu superior, abra **Projetos**.
2. Clique no projeto que contém os fluxos de trabalho que você procura.
3. Vá para a guia **Fluxos de trabalho**.

Você verá todos os fluxos de trabalho do projeto, organizados em uma hierarquia no estilo de pastas.

## O que você verá em cada fluxo de trabalho

- **Status** — em execução, concluído normalmente ou finalizado com um aviso ou erro
- Carimbos de data e hora de **Criado** e **Última atualização**, além dos nomes das pessoas responsáveis
- **Organização em pastas** — os fluxos de trabalho podem ser agrupados em pastas aninhadas para facilitar o gerenciamento em projetos grandes

Clique duas vezes em um fluxo de trabalho para abrir o **Workflow Explorer**, onde você pode ver as etapas, executar o fluxo de trabalho inteiro, executar uma única etapa ou escolher um intervalo.

## Por que um fluxo de trabalho pode não estar visível

Os fluxos de trabalho que você pode ver dependem de duas coisas:

- **Acesso ao projeto** — o administrador do seu espaço de trabalho concede acesso a projetos específicos. Se você espera ver um projeto e não o vê, peça a um proprietário do projeto que adicione você.
- **Função de visualização** — dentro de um projeto, você recebe uma de três funções:
  - **Arquiteto** — pode ver e editar tudo
  - **Gerente** — vê o que o projeto mostra aos Gerentes e pode alterar a maior parte dele
  - **Explorador** — vê o que o projeto mostra aos Exploradores e pode executar fluxos de trabalho, mas não alterá-los; consulte [Definir diferentes funções de visualização](/pt-br/guides/projects/managing-projects/#definir-diferentes-funções-de-visualização)

Se você espera ver fluxos de trabalho específicos e não os vê, sua função pode estar filtrando-os. Um Arquiteto do projeto pode confirmar o que você deveria ver.

Sua função também decide se você pode alterar uma etapa. Se você consegue abrir um fluxo de trabalho, mas não modificá-lo, o formulário da etapa abre somente para leitura — seus campos ficam desativados e o botão **Salvar** fica oculto — para que você possa ler a configuração de uma etapa sem poder alterá-la. Isso vale onde quer que o formulário abra: o ícone de engrenagem e o menu de clique com o botão direito da tabela do fluxo de trabalho, a tela visual, a grade de **Etapas** do projeto e o menu **Nova etapa**.

## Alterações não salvas em uma janela de etapa

Uma janela de etapa marca as alterações não salvas com um **•** no título. Fechar a janela com **Esc**, o **X**, **Cancelar** ou o botão da guia pergunta **Descartar alterações não salvas?** para que uma edição não seja perdida por acidente. Escolha **Descartar** para fechar sem salvar, ou volte para continuar editando.

## Um salvamento que não recebe resposta

Enquanto uma janela de etapa carrega a etapa, ou o formulário dela consulta algo, como as colunas de uma tabela, os botões dela, exceto **Cancelar**, ficam desativados e a barra de título mostra que ela está ocupada. Eles voltam quando a última consulta termina.

Um salvamento, uma criação ou uma exclusão que não recebe resposta é interrompido após 30 segundos. Quando ele precisa ser enviado de novo porque o seu login estava sendo renovado naquele momento, a espera pode chegar a cerca de um minuto. Até ser interrompida, a janela não pode ser fechada. Uma solicitação que excedeu o tempo limite ainda pode ter sido concluída; por isso, a janela diz isso em vez de informar uma falha: **A atualização excedeu o tempo limite** pede que você reabra a etapa para ver o que ela contém, e **A criação excedeu o tempo limite** ou **A exclusão excedeu o tempo limite** pede que você atualize o fluxo de trabalho antes de tentar novamente. Depois de **A criação excedeu o tempo limite**, clicar em **Criar** de novo pergunta antes. Atualize o fluxo de trabalho para conferir que a etapa ainda não foi criada e escolha **Criar novamente** para criá-la.

## Uma etapa mudou desde que você a abriu

**Salvar** em um formulário de etapa nunca sobrescreve uma alteração salva depois que você abriu o formulário, seja ela feita pelo Weave ou por outra pessoa. Nada é salvo: o formulário continua aberto com as suas edições, e um aviso intitulado **Falha na atualização** diz *Esta etapa mudou desde que você a abriu. Recarregue para ver a versão mais recente; as suas edições não salvas serão perdidas.* Escolha **Recarregar** para mostrar a etapa como ela está agora e, em seguida, refaça as suas edições. Adicionar ou remover um dos rótulos da etapa não conta como alteração. Se outros salvamentos continuarem chegando à etapa enquanto o seu é gravado, uma mensagem **Falha na atualização** diz *Esta etapa continuou mudando enquanto era salva. Tente novamente.* e nada é salvo; salve de novo quando eles pararem.

Pela API REST, `GET /rest/v1/analyze/projects/{project_id}/transform/{step_id}` retorna a etapa com o `_etag` dela. Envie-o de volta como `if_match` em um `PUT` para o mesmo caminho, e um salvamento sobre uma alteração mais recente é recusado com `412`, sem que nada seja gravado. Sem ele, vale o último salvamento. Um `PUT` que outros salvamentos continuam ultrapassando é recusado com `503` e com a mesma mensagem *Esta etapa continuou mudando enquanto era salva. Tente novamente.*, e nada é gravado. Quando um `PUT` traz `labels` e somente eles não puderam ser gravados, a resposta é `503` com *A etapa foi salva, mas seus rótulos não: eles continuaram mudando enquanto eram gravados. Defina os rótulos novamente.* Os assistentes de IA conectados por MCP recebem a mesma verificação ao passar o `_etag` de `step_describe` como `if_match` para `step_upsert`.

## Próximos passos

- [Workflow Explorer](/pt-br/guides/workflows/workflow-explorer/) — o que fazer dentro de um fluxo de trabalho aberto
- [Criar um fluxo de trabalho](/pt-br/guides/workflows/create-workflow/) — comece um novo
- [Executar um fluxo de trabalho](/pt-br/guides/workflows/run-a-workflow/) — execute de ponta a ponta
