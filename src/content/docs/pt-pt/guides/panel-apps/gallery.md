---
title: A galeria de aplicações
description: Adicione uma aplicação Studio ou um painel de controlo à galeria ou retire-os e crie uma nova aplicação ou um novo painel de controlo a partir de um listado.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/gallery.md
---

A galeria é a prateleira que a sua área de trabalho mantém com aplicações Panel, aplicações Dash e painéis de controlo prontos a usar. Qualquer pessoa que possa ver o projeto de uma aplicação listada pode criar a sua própria cópia num projeto que possa editar e alterá-la, pelo que uma boa aplicação passa a ser um ponto de partida em vez de algo que as pessoas voltam a construir.

## Criar uma aplicação a partir da galeria

1. Em **Aplicações**, escolha **Novo app** > **Studio**.
2. Em **Começar a partir de**, escolha **A partir da galeria**.
3. Escolha uma aplicação em **Aplicação da galeria**. A sua descrição aparece por baixo do seletor.
4. Dê um nome à sua aplicação, escolha o respetivo **Projeto** e escolha **Criar**.

Também pode escolher **Novo app** > **Da galeria…** para navegar pela galeria isoladamente. Lista cada aplicação com o respetivo nome, projeto e descrição, e **Usar modelo…**. A galeria lista apenas aplicações de projetos que pode ver.

A nova aplicação é uma cópia dos ficheiros da aplicação listada. A sua cópia e o original são independentes: alterar um nunca altera o outro.

## Criar um painel de controlo a partir da galeria

1. Em **Aplicações**, escolha **Novo app** > **Da galeria…**, ou **Galeria** na parte superior da página.
2. Escolha **Painéis de controlo** acima da lista, ou pesquise na galeria. Selecione um painel de controlo.
3. Escolha **Usar modelo…**.
4. Em **Novo dashboard a partir da galeria**, escolha o **Projeto** para onde o copiar e escolha **Criar dashboard**.

Precisa de acesso de edição a esse projeto e tem de poder ver o projeto do modelo. A cópia tem os gráficos do painel de controlo, pertence-lhe, é partilhada com o público-alvo predefinido do projeto e utiliza o [Estilo da área de trabalho](/pt-pt/guides/dashboards/dashboard-styles/#o-estilo-da-área-de-trabalho). É independente do original.

Só são copiados os gráficos do painel de controlo, e apenas os criados com tabelas do projeto do modelo. Cada um fica ligado à tabela com o mesmo nome no seu projeto. Um gráfico cuja tabela não exista no seu projeto, ou que leia uma consulta, fica de fora, tal como um filtro sobre ele. **Dashboard criado com avisos** lista o que ficou de fora e **Abrir painel de controlo** abre a cópia.

## Listar a sua aplicação

Precisa de acesso de edição ao projeto da aplicação. Só as aplicações criadas no [Panel Studio](/pt-pt/guides/panel-apps/studio/) que pertencem a um projeto podem ser listadas; as aplicações de servidor e WASM não podem.

1. Abra a aplicação no Studio e escolha **Galeria…**. O botão só está disponível para uma aplicação que pertence a um projeto.
2. Na galeria, escolha **Listar esta aplicação…**.
3. Introduza uma **Descrição (apresentada no cartão da galeria)**.
4. Escolha **Listar na galeria** e confirme.

Para alterar a descrição, escolha **Atualizar listagem**. Para remover a aplicação da galeria, abra **Galeria…**, escolha **Gerir listagem…** e, depois, **Retirar da galeria**. Mover a aplicação para outro projeto também a retira da galeria.

## Listar o seu painel de controlo

Os proprietários de um painel de controlo e os administradores da área de trabalho podem listá-lo, se pertencer a um projeto. Um painel de controlo gerido por um gerador, como os painéis de controlo Close e Consolidation, não pode ser listado.

1. Em **Análises**, abra **Painéis de controlo** e escolha **Listar na galeria…** na linha do painel de controlo.
2. Introduza uma **Descrição (apresentada no cartão da galeria)**, até 500 carateres.
3. Escolha **Listar na galeria** e confirme.

A janela passa então a indicar **Este dashboard está listado na galeria.** Escolha **Atualizar listagem** para alterar a descrição ou **Retirar da galeria** para o remover. Na própria galeria, selecione o cartão e escolha **Gerir listagem…**.

## Quem pode ver o quê

Todas as pessoas que podem ver o projeto de um painel de controlo listado podem copiá-lo, com os respetivos gráficos, para os seus próprios projetos. Todas as pessoas que podem ver o projeto de uma aplicação listada podem ler o código-fonte da aplicação, incluindo as alterações que publicar mais tarde. Não coloque palavras-passe nem notas privadas nos ficheiros de uma aplicação listada. Escolher listar uma aplicação pede-lhe primeiro que o confirme, e a listagem fica registada no registo de auditoria.

As pessoas que criam a partir da galeria recebem uma cópia dos ficheiros apenas da pasta da própria aplicação. Nunca veem os detalhes do repositório, as ligações nem as definições de webhook da aplicação.

## Passos seguintes

- [Panel Studio](/pt-pt/guides/panel-apps/studio/) — edite e publique a cópia que criar.
- [O kit de aplicações Panel](/pt-pt/guides/panel-apps/app-kit/) — os componentes com que a maioria das aplicações da galeria é criada.
