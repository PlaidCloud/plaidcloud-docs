---
title: Identidade visual do projeto e projetos das aplicações
description: Defina uma só vez as cores da marca e um logótipo para um projeto, para que todas as aplicações Panel nele fiquem coerentes, e atribua aplicações Panel a um projeto ao publicá-las ou depois.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/branding.md
---

Uma aplicação Panel pertence a um projeto. O projeto faz duas coisas pela aplicação: é onde a aplicação lê as suas tabelas por predefinição e contém as cores e o logótipo que a aplicação apresenta. Defina a identidade visual uma só vez e todas as aplicações do projeto a adotam.

## Definir a identidade visual de um projeto

1. Abra o projeto e vá ao respetivo separador **Início**.
2. No grupo **Panel App Branding**, clique em **Edit Branding**.
3. Defina qualquer uma das cores. Clique numa amostra para escolher uma cor, ou escreva um valor hexadecimal como `#0078d4`.
4. Opcionalmente, escolha um logótipo.
5. Verifique a **Pré-visualização** e clique em **Guardar**.

Só os Gestores e os Arquitetos podem guardar a identidade visual. Os outros membros do projeto veem o formulário só de leitura.

**Reset to default** limpa todas as cores e o logótipo. Guardar substitui toda a identidade visual, pelo que uma cor que deixe em branco volta à predefinição do PlaidCloud.

### Cores

| Definição | O que colore |
|---|---|
| **Brand** | Botões, o separador ativo, manípulos de controlos deslizantes e outros controlos principais. |
| **Brand accent** | Destaques secundários. |
| **Brand hover** | Um controlo principal enquanto o ponteiro está sobre ele. |
| **Brand pressed** | Um controlo principal enquanto está premido. |
| **Header background** | A barra de cabeçalho da aplicação. |
| **Header text** | O título e o nome do utilizador no cabeçalho. |
| **Ligação** | Ligações. |
| **Text on brand** | Texto que se encontra sobre um controlo com a cor da marca. |

Estas oito são as únicas definições. As cores têm de ser valores hexadecimais de 3 ou 6 dígitos. As superfícies, o texto do corpo e as margens mantêm o aspeto do PlaidCloud nos modos claro e escuro, pelo que uma marca não pode tornar uma aplicação ilegível.

### Logótipo

O logótipo é uma imagem de uma [conta de documentos](/pt-pt/guides/documents/) na área de trabalho do projeto.

1. Carregue a imagem para uma pasta com o nome `branding` no nível superior da conta de documentos.
2. Em **Edit Branding**, escolha a **Conta de documentos** e depois a imagem em **Image in the branding/ folder**.

O logótipo pode ser um ficheiro PNG, JPEG, GIF, WebP ou SVG até 512 KB. Aparece no lado direito do cabeçalho da aplicação. A imagem tem de estar diretamente em `branding/` ou numa pasta dentro dela, e quem guardar a identidade visual tem de poder ler a conta.

### Modo escuro

Uma aplicação que abre no tema escuro (`?theme=dark`, ou `theme="dark"` na aplicação) pode ter a sua própria identidade visual. Defina `dark_tokens` e `logo_dark` com `PUT /dashboard/panel/brand` através da API REST. No modo escuro, as cores escuras substituem as cores claras correspondentes e o logótipo escuro substitui o claro. Uma aplicação sem identidade visual escura utiliza as cores e o logótipo claros.

**Editar identidade visual** altera apenas a identidade visual clara. Ao guardá-la, as cores e o logótipo escuros mantêm-se como estão.

### Quando as alterações aparecem

Uma aplicação lê a sua identidade visual quando a sessão de um visualizador começa. As alterações guardadas aparecem na próxima vez que alguém abrir a aplicação ou a recarregar.

## Atribuir uma aplicação a um projeto

### Ao publicar

A caixa de diálogo **Publicar aplicação Panel de servidor** tem um seletor **Projeto** em **Definições do diretório**. Escolha o projeto que é proprietário da aplicação. Precisa de acesso ao projeto para publicar nele. O projeto fica fixo depois de a aplicação ser publicada; para mover uma aplicação, use **Atribuir** conforme descrito abaixo.

Uma aplicação publicada com um projeto lê por predefinição as tabelas desse projeto, pelo que `table("sales")` não precisa de argumento de projeto.

### Para aplicações existentes

1. Abra **Aplicações**.
2. Clique no ícone de lápis e régua (Atribuir a projeto…) na linha da aplicação que pretende mover, ou escolha **Atribuir a projeto…** no Panel Studio.
3. Em **Atribuir a projeto**, **Projeto atual** indica o projeto da aplicação, ou **Sem projeto**. Para uma aplicação num projeto, **Projeto** começa nesse projeto. Escolha o projeto para onde mover a aplicação.
4. Após uma breve pausa, a caixa de diálogo mostra quantas pessoas perdem acesso e quantas o ganham, como em *2 perdem o acesso · 5 ganham acesso*. Quando consegue ver os membros da área de trabalho, indica também os nomes, até 25 de cada, seguidos de *e mais N*; caso contrário, mostra apenas as contagens. Quando ninguém é afetado, indica *Ninguém perde nem ganha acesso.*
5. Clique em **Atribuir**.

Se escolher o próprio projeto da aplicação, é mostrado *Sem alterações: … já está em ….* e **Atribuir** fica desativado. Se o PlaidCloud não conseguir verificar quem tem acesso durante a pré-visualização, a caixa de diálogo indica-o e oferece **Tentar novamente**, e **Atribuir** continua desativado. Se a verificação falhar ao clicar em **Atribuir**, a caixa de diálogo indica-o e pode clicar em **Atribuir** novamente. Escolher um projeto não altera nada até clicar em **Atribuir**. A coluna **Projeto** em **Aplicações** mostra o projeto de cada aplicação.

Uma aplicação Panel ou Dash não pode ser movida para dentro ou para fora do projeto de uma aplicação instalada com funções da aplicação. Assim que escolhe um projeto desses em **Atribuir a projeto**, a janela mostra *Uma app não pode ser movida para dentro ou para fora do projeto de uma app instalada. Atualize ou reinstale a app em vez disso.* A ação `assign_project` de `panel_deployment_manage` através de MCP recusa a mudança da mesma forma.

### Acesso

Uma aplicação num projeto só abre para os membros desse projeto. Uma aplicação num projeto instalado a partir do Catálogo de aplicações com funções da aplicação abre, em vez disso, para as pessoas que tenham uma das funções da aplicação dessa instalação; as funções de projeto não concedem nada nela. Consulte [Funções da aplicação](/pt-pt/guides/projects/app-catalog/#funções-da-aplicação). Uma aplicação sem projeto abre para todos os membros da área de trabalho. As contagens em **Atribuir a projeto** resultam da mesma regra que o PlaidCloud usa quando alguém abre a aplicação, pelo que mostram quem pode abrir a aplicação hoje e quem a pode abrir depois da mudança.

## Passos seguintes

- [O Panel App Kit](/pt-pt/guides/panel-apps/app-kit/) — os componentes que usam a sua identidade visual.
- [Criar uma aplicação Panel](/pt-pt/guides/panel-apps/creating/) — publique uma aplicação num projeto.
