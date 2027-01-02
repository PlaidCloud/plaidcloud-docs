---
title: Identidade visual do projeto e projetos de aplicativos
description: Defina cores da marca e um logotipo uma vez para um projeto, de modo que todos os aplicativos Panel dele sigam o mesmo visual, e atribua aplicativos Panel a um projeto ao publicá-los ou depois.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/branding.md
---

Um aplicativo Panel pertence a um projeto. O projeto faz duas coisas pelo aplicativo: é de onde o aplicativo lê suas tabelas por padrão e guarda as cores e o logotipo que o aplicativo exibe. Defina a identidade visual uma vez e todos os aplicativos do projeto a adotam.

## Aplicar a identidade visual a um projeto

1. Abra o projeto e vá para a guia **Início** dele.
2. No grupo **Panel App Branding**, clique em **Edit Branding**.
3. Defina qualquer uma das cores. Clique em uma amostra para escolher uma cor ou digite um valor hexadecimal, como `#0078d4`.
4. Opcionalmente, escolha um logotipo.
5. Confira a **Pré-visualização** e clique em **Salvar**.

Somente Gerentes e Arquitetos podem salvar a identidade visual. Os outros membros do projeto veem o formulário somente para leitura.

**Reset to default** limpa todas as cores e o logotipo. Salvar substitui a identidade visual inteira, então uma cor que você deixar em branco volta ao padrão do PlaidCloud.

### Cores

| Configuração | O que ela colore |
|---|---|
| **Brand** | Botões, a guia ativa, controles deslizantes e outros controles primários. |
| **Brand accent** | Destaques secundários. |
| **Brand hover** | Um controle primário enquanto o ponteiro está sobre ele. |
| **Brand pressed** | Um controle primário enquanto ele está pressionado. |
| **Header background** | A barra de cabeçalho do aplicativo. |
| **Header text** | O título e o nome do usuário no cabeçalho. |
| **Link** | Links. |
| **Text on brand** | Texto que fica sobre um controle na cor da marca. |

Essas oito são as únicas configurações. As cores devem ser valores hexadecimais de 3 ou 6 dígitos. Superfícies, texto do corpo e bordas mantêm o visual do PlaidCloud nos modos claro e escuro, então uma identidade visual não pode tornar um aplicativo ilegível.

### Logotipo

O logotipo é uma imagem de uma [conta de documentos](/pt-br/guides/documents/) no espaço de trabalho do projeto.

1. Envie a imagem para uma pasta chamada `branding` na raiz da conta de documentos.
2. Em **Edit Branding**, escolha a **Conta de documentos** e depois a imagem em **Image in the branding/ folder**.

O logotipo pode ser um arquivo PNG, JPEG, GIF, WebP ou SVG de até 512 KB. Ele aparece no lado direito do cabeçalho do aplicativo. A imagem deve estar diretamente em `branding/` ou em uma pasta dentro dela, e quem salvar a identidade visual precisa conseguir ler a conta.

### Modo escuro

Um aplicativo que abre no tema escuro (`?theme=dark` ou `theme="dark"` no aplicativo) pode ter a própria marca. Defina `dark_tokens` e `logo_dark` com `PUT /dashboard/panel/brand` pela API REST. No modo escuro, as cores escuras substituem as cores claras correspondentes, e o logotipo escuro substitui o claro. Um aplicativo sem marca escura usa as cores e o logotipo claros.

**Editar identidade visual** altera somente a marca clara. Ao salvá-la, as cores e o logotipo escuros permanecem como estão.

### Quando as alterações aparecem

Um aplicativo lê sua identidade visual quando a sessão de um visualizador começa. As alterações salvas aparecem na próxima vez que alguém abrir o aplicativo ou recarregá-lo.

## Atribuir um aplicativo a um projeto

### Ao publicar

A caixa de diálogo **Publicar aplicativo Panel de servidor** tem um seletor **Projeto** em **Configurações do diretório**. Escolha o projeto proprietário do aplicativo. Você precisa ter acesso ao projeto para publicar nele. O projeto é fixo depois que o aplicativo é publicado; para mover um aplicativo, use **Atribuir** conforme descrito abaixo.

Um aplicativo publicado com um projeto lê as tabelas desse projeto por padrão, então `table("sales")` não precisa de argumento de projeto.

### Para aplicativos existentes

1. Abra **Aplicativos**.
2. Clique no ícone de lápis e régua (Atribuir ao projeto…) na linha do aplicativo que você quer mover ou escolha **Atribuir ao projeto…** no Panel Studio.
3. Em **Atribuir ao projeto**, **Projeto atual** mostra o projeto do aplicativo, ou **Sem projeto**. Para um aplicativo em um projeto, **Projeto** começa nesse projeto. Escolha o projeto para o qual mover o aplicativo.
4. Após uma breve pausa, a caixa de diálogo mostra quantas pessoas perdem acesso e quantas ganham, como em *2 perdem o acesso · 5 ganham acesso*. Quando você pode ver os membros do espaço de trabalho, ela também os nomeia, até 25 de cada, depois *e mais N*; caso contrário, mostra apenas as contagens. Quando ninguém é afetado, diz *Ninguém perde nem ganha acesso.*
5. Clique em **Atribuir**.

Escolher o próprio projeto do aplicativo mostra *Sem alterações: … já está em ….* e deixa **Atribuir** desativado. Se o PlaidCloud não consegue verificar quem tem acesso durante a pré-visualização, a caixa de diálogo informa isso e oferece **Tentar novamente**, e **Atribuir** continua desativado. Se a verificação falhar quando você clicar em **Atribuir**, a caixa de diálogo informa isso e você pode clicar em **Atribuir** novamente. Escolher um projeto não altera nada até você clicar em **Atribuir**. A coluna **Projeto** em **Aplicativos** mostra o projeto de cada aplicativo.

Um aplicativo Panel ou Dash não pode ser movido para dentro nem para fora do projeto de um aplicativo instalado com funções do aplicativo. Assim que você escolhe esse projeto em **Atribuir ao projeto**, a caixa de diálogo mostra *Um app não pode ser movido para dentro ou para fora do projeto de um app instalado. Atualize ou reinstale o app em vez disso.* A ação `assign_project` de `panel_deployment_manage` por MCP recusa a movimentação da mesma forma.

### Acesso

Um aplicativo em um projeto só abre para os membros desse projeto. Um aplicativo em um projeto instalado do Catálogo de aplicativos com funções do aplicativo abre, em vez disso, para quem tem uma das funções do aplicativo dessa instalação; as funções de projeto não concedem nada nele. Veja [Funções do aplicativo](/pt-br/guides/projects/app-catalog/#funções-do-aplicativo). Um aplicativo sem projeto abre para todos os membros do espaço de trabalho. As contagens em **Atribuir ao projeto** vêm da mesma regra que o PlaidCloud usa quando alguém abre o aplicativo, então mostram quem pode abrir o aplicativo hoje e quem poderá depois da mudança.

## Próximas etapas

- [O Panel App Kit](/pt-br/guides/panel-apps/app-kit/) — os componentes que usam a sua identidade visual.
- [Criando um aplicativo Panel](/pt-br/guides/panel-apps/creating/) — publique um aplicativo em um projeto.
