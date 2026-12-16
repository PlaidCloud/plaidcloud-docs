---
title: Microsoft SQL Server
description: Configure uma ligação ao Microsoft SQL Server no PlaidCloud para consultar, importar e exportar dados das suas bases de dados SQL Server.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/connectors/databases/microsoft-sql-server.md
---

O **Microsoft SQL Server** é a base de dados relacional habitualmente incluída nas pilhas empresariais Microsoft instaladas localmente. Utilize este conector para ler e escrever tabelas do SQL Server. Suporta a Autenticação do SQL Server (nome de utilizador/palavra-passe) e a autenticação integrada; o SSL e o túnel SSH estão disponíveis para implementações em redes não planas.

## Documentação do fabricante
[Documentação do Microsoft SQL Server](https://learn.microsoft.com/en-us/sql/sql-server/).

## Configuração

Estes campos aparecem ao criar ou editar esta ligação. A obrigatoriedade de cada campo depende das opções de autenticação que ativar.

### Identificação

| Campo | Tipo | Descrição |
|---|---|---|
| Nome | Texto | Nome de apresentação desta ligação. |
| Alias | Texto (várias linhas) | Alias ou notas opcionais sobre a ligação. |
| Está ativa | Interruptor | Indica se a ligação está ativada. Desative-a para a suspender sem a eliminar. |
| Db só de leitura | Interruptor | Restringe a ligação a operações de leitura. |
| Tipo de acesso | Seleção | Nível de acesso desta ligação: só de leitura, só de escrita ou de leitura e escrita. |

### Ligação

| Campo | Tipo | Descrição |
|---|---|---|
| Anfitrião da Db | Texto | Nome do anfitrião ou endereço IP do servidor de base de dados. |
| Porta da Db | Número | Número da porta para a ligação à base de dados. |
| Catálogo da Db | Texto | Base de dados, catálogo ou esquema a que ligar. |

### Autenticação

| Campo | Tipo | Descrição |
|---|---|---|
| Usar autenticação básica | Interruptor | Ativa **Utilizador** e **Palavra-passe** para iniciar sessão com um início de sessão do SQL Server. Se estiver desmarcada, a ligação é guardada sem utilizador. Ativado por predefinição. |
| Utilizador | Texto | O início de sessão do SQL Server. |
| Palavra-passe | Palavra-passe | A palavra-passe do início de sessão. |

### Contas de domínio do Windows

Uma ligação que indica um utilizador inicia sessão no SQL Server com **Utilizador** e **Palavra-passe** como um início de sessão do SQL Server, pelo que uma conta de domínio do Windows, como `CORP\svc_plaid`, não consegue iniciar sessão desta forma: uma conta de domínio só inicia sessão através da autenticação do Windows. Uma ligação que não indica nenhum utilizador inicia sessão com a autenticação do Windows, com a conta com que o [agente PlaidLink](/pt-pt/reference/cli/plaidlink/) é executado. Para estabelecer a ligação com uma conta de domínio, execute o agente com essa conta e desmarque **Usar autenticação básica**: a ligação passa a ser guardada sem utilizador. Voltar a marcar a opção antes de guardar repõe o que **Utilizador** e **Palavra-passe** continham. Uma ligação mais antiga guardada com a opção desmarcada pode ainda conter um utilizador até a voltar a guardar.

Enquanto **Usar autenticação básica** estiver marcada e **Utilizador** contiver uma barra invertida, um aviso por baixo de **Utilizador** indica a conta à medida que escreve, por exemplo *'CORP\svc_plaid' parece ser uma conta de domínio do Windows. A autenticação básica não consegue iniciar sessão com ela. Desmarque «Usar autenticação básica» e execute o agente com essa conta.* É apenas um aviso: pode guardar e testar a ligação na mesma.

### SSL / TLS

| Campo | Tipo | Descrição |
|---|---|---|
| Usar SSL | Interruptor | Encripta a ligação com SSL/TLS. |
| Modo SSL | Seleção | Modo de verificação SSL (por exemplo, disable, require, verify-ca, verify-full). |
| Certificado de cliente SSL | Texto (várias linhas) | Certificado de cliente (PEM) para autenticação TLS mútua. |
| Chave de cliente SSL | Texto (várias linhas) | Chave privada do cliente (PEM) para autenticação TLS mútua. |
| Certificado raiz SSL | Texto (várias linhas) | Certificado CA raiz (PEM) para verificar o certificado do servidor. |
| Revogação de certificados SSL | Texto (várias linhas) | Lista de revogação de certificados, se o seu ambiente utilizar uma. |

### Túnel SSH

| Campo | Tipo | Descrição |
|---|---|---|
| Usar SSH | Interruptor | Estabelece o túnel da ligação através de um bastião SSH. |
| Anfitrião SSH | Texto | Nome do anfitrião do bastião SSH. |
| Porta SSH | Número | Porta do bastião SSH (predefinição: 22). |
| Utilizador SSH | Texto | Nome de utilizador do bastião SSH. |
| Palavra-passe SSH | Palavra-passe | Palavra-passe do bastião SSH (se for utilizada autenticação por palavra-passe). |
| Usar certificado SSH | Interruptor | Autentica no bastião SSH com uma chave privada em vez de palavra-passe. |
| Chave privada SSH | Texto (várias linhas) | Chave privada SSH (PEM) para a autenticação no bastião. |
| Chave de anfitrião SSH | Texto (várias linhas) | Chave de anfitrião SSH esperada para verificar a impressão digital do bastião. |

### Outros

| Campo | Tipo | Descrição |
|---|---|---|
| Confiar nos certificados | Interruptor | — |
| Tipo de driver | Seleção | — |
