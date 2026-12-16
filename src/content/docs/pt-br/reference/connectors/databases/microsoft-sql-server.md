---
title: Microsoft SQL Server
description: Configure uma conexão do Microsoft SQL Server no PlaidCloud para consultar, importar e exportar dados dos seus bancos de dados SQL Server.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/connectors/databases/microsoft-sql-server.md
---

**Microsoft SQL Server** é o banco de dados relacional normalmente incluído nas pilhas corporativas locais da Microsoft. Use este conector para ler e gravar tabelas do SQL Server. Oferece suporte à autenticação do SQL Server (usuário e senha) e à autenticação integrada; SSL e túnel SSH estão disponíveis para implantações em redes não planas.

## Documentação do Fornecedor
[A documentação do Microsoft SQL Server](https://learn.microsoft.com/en-us/sql/sql-server/).

## Configuração

Estes campos aparecem ao criar ou editar esta conexão. Quais são obrigatórios ou opcionais depende das opções de autenticação que você habilitar.

### Identificação

| Campo | Tipo | Descrição |
|---|---|---|
| Nome | Texto | Nome de exibição desta conexão. |
| Alias | Texto (várias linhas) | Alias ou observações opcionais sobre a conexão. |
| Está ativo | Alternância | Indica se a conexão está habilitada. Desative para pausar sem excluir. |
| Banco de dados somente leitura | Alternância | Restringe a conexão a operações somente leitura. |
| Tipo de acesso | Seleção | Nível de acesso desta conexão: somente leitura, somente gravação ou leitura e gravação. |

### Conexão

| Campo | Tipo | Descrição |
|---|---|---|
| Host do banco de dados | Texto | Nome do host ou endereço IP do servidor de banco de dados. |
| Porta do banco de dados | Número | Número da porta da conexão com o banco de dados. |
| Catálogo do banco de dados | Texto | Banco de dados, catálogo ou esquema ao qual se conectar. |

### Autenticação

| Campo | Tipo | Descrição |
|---|---|---|
| Usar autenticação básica | Alternância | Habilita **Usuário** e **Senha** para entrar com um logon do SQL Server. Se estiver desmarcada, a conexão é salva sem usuário. Ativada por padrão. |
| Usuário | Texto | O logon do SQL Server. |
| Senha | Senha | A senha do logon. |

### Contas de domínio do Windows

Uma conexão que informa um usuário entra no SQL Server com **Usuário** e **Senha** como um logon do SQL Server, então uma conta de domínio do Windows, como `CORP\svc_plaid`, não consegue entrar dessa forma: uma conta de domínio só entra pela autenticação do Windows. Uma conexão que não informa nenhum usuário entra com a autenticação do Windows, com a conta em que o [agente PlaidLink](/pt-br/reference/cli/plaidlink/) é executado. Para se conectar com uma conta de domínio, execute o agente com essa conta e desmarque **Usar autenticação básica**: a conexão passa a ser salva sem usuário. Marcar a opção novamente antes de salvar traz de volta o que **Usuário** e **Senha** continham. Uma conexão mais antiga salva com a opção desmarcada ainda pode ter um usuário até que você a salve novamente.

Enquanto **Usar autenticação básica** está marcada e **Usuário** contém uma barra invertida, um aviso abaixo de **Usuário** nomeia a conta enquanto você digita, por exemplo *'CORP\svc_plaid' parece ser uma conta de domínio do Windows. A autenticação básica não consegue fazer login com ela. Desmarque "Usar autenticação básica" e execute o agente com essa conta.* É apenas um aviso: você ainda pode salvar e testar a conexão.

### SSL / TLS

| Campo | Tipo | Descrição |
|---|---|---|
| Usar SSL | Alternância | Criptografa a conexão com SSL/TLS. |
| Modo SSL | Seleção | Modo de verificação de SSL (por exemplo, disable, require, verify-ca, verify-full). |
| Certificado de cliente SSL | Texto (várias linhas) | Certificado de cliente (PEM) para autenticação TLS mútua. |
| Chave de cliente SSL | Texto (várias linhas) | Chave privada do cliente (PEM) para autenticação TLS mútua. |
| Certificado raiz SSL | Texto (várias linhas) | Certificado de CA raiz (PEM) para verificar o certificado do servidor. |
| Revogação de certificado SSL | Texto (várias linhas) | Lista de revogação de certificados, se o seu ambiente usar uma. |

### Túnel SSH

| Campo | Tipo | Descrição |
|---|---|---|
| Usar SSH | Alternância | Encaminha a conexão por um bastion SSH. |
| Host SSH | Texto | Nome do host do bastion SSH. |
| Porta SSH | Número | Porta do bastion SSH (padrão 22). |
| Usuário SSH | Texto | Nome de usuário do bastion SSH. |
| Senha SSH | Senha | Senha do bastion SSH (se a autenticação por senha for usada). |
| Usar certificado SSH | Alternância | Autentica no bastion SSH com uma chave privada em vez de senha. |
| Chave privada SSH | Texto (várias linhas) | Chave privada SSH (PEM) para autenticação no bastion. |
| Chave de host SSH | Texto (várias linhas) | Chave de host SSH esperada para verificar a impressão digital do bastion. |

### Outros

| Campo | Tipo | Descrição |
|---|---|---|
| Confiar nos certificados | Alternância | — |
| Tipo de driver | Seleção | — |
