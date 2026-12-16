---
title: Microsoft SQL Server
description: Configure a Microsoft SQL Server connection in PlaidCloud to query, import, and export data with your SQL Server databases.
sidebar:
  order: 1
---

**Microsoft SQL Server** is the relational database commonly bundled with on-premises Microsoft enterprise stacks. Use this connector to read and write SQL Server tables. Supports both SQL Server Authentication (username/password) and integrated authentication; SSL and SSH tunneling are available for non-flat-network deployments.

## Upstream Documentation
[Microsoft SQL Server documentation](https://learn.microsoft.com/en-us/sql/sql-server/).

## Configuration

These fields appear when creating or editing this connection. Required vs optional depends on the authentication options you enable.

### Identification

| Field | Type | Description |
|---|---|---|
| Name | Text | Display name for this connection. |
| Alias | Text (multi-line) | Optional alias or notes about the connection. |
| Is active | Toggle | Whether the connection is enabled. Disable to pause without deleting. |
| Db read only | Toggle | Restrict the connection to read-only operations. |
| Access type | Select | Read-only, write-only, or read-write access level for this connection. |

### Connection

| Field | Type | Description |
|---|---|---|
| Db host | Text | Hostname or IP address of the database server. |
| Db port | Number | Port number for the database connection. |
| Db catalog | Text | Database, catalog, or schema to connect to. |

### Authentication

| Field | Type | Description |
|---|---|---|
| Use Basic Auth | Toggle | Enables **User** and **Password**, to sign in with a SQL Server login. Unchecked, the connection is saved with no user. On by default. |
| User | Text | The SQL Server login. |
| Password | Password | The login's password. |

### Windows Domain Accounts

A connection that names a user signs in to SQL Server with **User** and **Password** as a SQL Server login, so a Windows domain account, such as `CORP\svc_plaid`, can't sign in that way: a domain account signs in only through Windows authentication. A connection that names no user signs in with Windows authentication, as the account the [PlaidLink agent](/reference/cli/plaidlink/) runs as. To connect as a domain account, run the agent as that account and uncheck **Use Basic Auth**: the connection is then saved with no user. Checking it again before you save brings back what **User** and **Password** held. An older connection saved unchecked can still hold a user until you save it again.

While **Use Basic Auth** is checked and **User** holds a backslash, a warning under **User** names the account as you type, such as *'CORP\svc_plaid' looks like a Windows domain account. Basic Auth can't sign in with one. Uncheck Use Basic Auth and run the Agent as that account.* It is only a warning: you can still save and test the connection.

### SSL / TLS

| Field | Type | Description |
|---|---|---|
| Use ssl | Toggle | Encrypt the connection with SSL/TLS. |
| Ssl mode | Select | SSL verification mode (e.g., disable, require, verify-ca, verify-full). |
| Ssl auth client cert | Text (multi-line) | Client certificate (PEM) for mutual TLS authentication. |
| Ssl auth client key | Text (multi-line) | Client private key (PEM) for mutual TLS authentication. |
| Ssl auth root cert | Text (multi-line) | Root CA certificate (PEM) for verifying the server's cert. |
| Ssl auth cert revoke | Text (multi-line) | Certificate revocation list, if your environment uses one. |

### SSH Tunnel

| Field | Type | Description |
|---|---|---|
| Use ssh | Toggle | Tunnel the connection through an SSH bastion. |
| Ssh host | Text | SSH bastion hostname. |
| Ssh port | Number | SSH bastion port (default 22). |
| Ssh user | Text | SSH bastion username. |
| Ssh password | Password | SSH bastion password (if password auth is used). |
| Use ssh cert | Toggle | Authenticate to the SSH bastion with a private key instead of password. |
| Ssh private key | Text (multi-line) | SSH private key (PEM) for bastion authentication. |
| Ssh host key | Text (multi-line) | Expected SSH host key for bastion fingerprint verification. |

### Other

| Field | Type | Description |
|---|---|---|
| Trust certs | Toggle | — |
| Driver type | Select | — |
