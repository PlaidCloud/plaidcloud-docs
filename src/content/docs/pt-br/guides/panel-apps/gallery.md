---
title: A galeria de aplicativos
description: Adicione um aplicativo Studio ou um painel à galeria ou remova-o, e crie um novo aplicativo ou painel a partir de um já listado.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/gallery.md
---

A galeria é a prateleira em que seu espaço de trabalho mantém aplicativos Panel, aplicativos Dash e painéis prontos para uso. Qualquer pessoa que possa visualizar o projeto de um aplicativo listado pode criar a própria cópia em um projeto que possa editar e alterá-la. Assim, um bom aplicativo se torna um ponto de partida, em vez de algo que as pessoas precisam refazer.

## Criar um aplicativo a partir da galeria

1. Em **Aplicativos**, escolha **Novo app** > **Studio**.
2. Em **Começar de**, escolha **A partir da galeria**.
3. Selecione um aplicativo em **Aplicativo da galeria**. A descrição dele aparece abaixo do seletor.
4. Dê um nome ao seu aplicativo, escolha o **Projeto** e selecione **Criar**.

Você também pode escolher **Novo app** > **Da galeria…** para navegar pela galeria separadamente. Ela lista cada aplicativo com nome, projeto e descrição, além de **Usar modelo…**. A galeria lista apenas aplicativos em projetos que você pode visualizar.

O novo aplicativo é uma cópia dos arquivos do aplicativo listado. Sua cópia e o original são independentes: alterar um nunca altera o outro.

## Criar um painel a partir da galeria

1. Escolha **Novo app** > **Da galeria…** em **Aplicativos**, ou **Galeria** na parte superior da página.
2. Escolha **Painéis** acima da lista, ou pesquise na galeria. Selecione um painel.
3. Escolha **Usar modelo…**.
4. Em **Novo dashboard da galeria**, escolha o **Projeto** para onde copiá-lo e escolha **Criar dashboard**.

Você precisa de acesso de edição a esse projeto e deve poder visualizar o projeto do modelo. A cópia tem os gráficos do painel, pertence a você, é compartilhada com o público padrão do projeto e usa o [estilo do espaço de trabalho](/pt-br/guides/dashboards/dashboard-styles/#o-estilo-do-espaço-de-trabalho). Ela é independente do original.

Somente os gráficos do painel são copiados, e somente os criados com tabelas do projeto do modelo. Cada um é conectado à tabela de mesmo nome no seu projeto. Um gráfico cuja tabela não existe no seu projeto, ou que lê uma consulta, fica de fora, assim como um filtro dele. **Dashboard criado com avisos** lista o que ficou de fora, e **Abrir painel** abre a cópia.

## Listar seu aplicativo

Você precisa de acesso de edição ao projeto do aplicativo. Somente aplicativos criados no [Panel Studio](/pt-br/guides/panel-apps/studio/) que pertencem a um projeto podem ser listados; aplicativos de servidor e WASM não podem.

1. Abra o aplicativo no Studio e escolha **Galeria…**. O botão só está disponível para um aplicativo que pertence a um projeto.
2. Na galeria, escolha **Listar este app…**.
3. Informe uma **Descrição (exibida no cartão da galeria)**.
4. Escolha **Listar na galeria** e confirme.

Para alterar a descrição, escolha **Atualizar listagem**. Para remover o aplicativo da galeria, abra **Galeria…**, escolha **Gerenciar listagem…** e depois **Remover da galeria**. Mover o aplicativo para outro projeto também o remove da galeria.

## Listar seu painel

Os proprietários de um painel e os administradores do espaço de trabalho podem listá-lo, se ele pertencer a um projeto. Um painel gerenciado por um gerador, como os painéis de fechamento e de consolidação, não pode ser listado.

1. Em **Insights**, abra **Painéis** e escolha **Listar na galeria…** na linha do painel.
2. Informe uma **Descrição (exibida no cartão da galeria)**, com até 500 caracteres.
3. Escolha **Listar na galeria** e confirme.

A janela passa a exibir **Este dashboard está listado na galeria.** Escolha **Atualizar listagem** para alterar a descrição ou **Remover da galeria** para removê-lo. Na própria galeria, selecione o cartão e escolha **Gerenciar listagem…**.

## Quem pode ver o quê

Todas as pessoas que podem visualizar o projeto de um painel listado podem copiá-lo, com seus gráficos, para os próprios projetos. Todas as pessoas que podem visualizar o projeto de um aplicativo listado podem ler o código-fonte do aplicativo, inclusive as alterações que você publicar depois. Não coloque senhas nem anotações privadas nos arquivos de um aplicativo listado. Ao optar por listar um aplicativo, você precisa confirmar isso antes, e a listagem fica registrada no log de auditoria.

Quem cria a partir da galeria recebe uma cópia apenas dos arquivos da pasta do próprio aplicativo. Essas pessoas nunca veem os detalhes do repositório, as conexões nem as configurações de webhook do aplicativo.

## Próximas etapas

- [Panel Studio](/pt-br/guides/panel-apps/studio/) — edite e publique a cópia que você criar.
- [O Panel App Kit](/pt-br/guides/panel-apps/app-kit/) — os componentes com que a maioria dos aplicativos da galeria é feita.
