---
title: Microsoft SQL Server
description: Configure una conexión a Microsoft SQL Server en PlaidCloud para consultar, importar y exportar datos de sus bases de datos de SQL Server.
sidebar:
  order: 1
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/connectors/databases/microsoft-sql-server.md
---

**Microsoft SQL Server** es la base de datos relacional que suele incluirse en las pilas empresariales de Microsoft locales. Use este conector para leer y escribir tablas de SQL Server. Admite tanto la autenticación de SQL Server (usuario y contraseña) como la autenticación integrada; SSL y el túnel SSH están disponibles para implementaciones en redes no planas.

## Documentación del proveedor
[La documentación de Microsoft SQL Server](https://learn.microsoft.com/en-us/sql/sql-server/).

## Configuración

Estos campos aparecen al crear o editar esta conexión. Que sean obligatorios u opcionales depende de las opciones de autenticación que habilite.

### Identificación

| Campo | Tipo | Descripción |
|---|---|---|
| Nombre | Texto | Nombre para mostrar de esta conexión. |
| Alias | Texto (varias líneas) | Alias opcional o notas sobre la conexión. |
| Activa | Interruptor | Indica si la conexión está habilitada. Deshabilítela para pausarla sin eliminarla. |
| BD de solo lectura | Interruptor | Restringe la conexión a operaciones de solo lectura. |
| Tipo de acceso | Selección | Nivel de acceso de esta conexión: solo lectura, solo escritura o lectura y escritura. |

### Conexión

| Campo | Tipo | Descripción |
|---|---|---|
| Host de BD | Texto | Nombre de host o dirección IP del servidor de base de datos. |
| Puerto de BD | Número | Número de puerto de la conexión a la base de datos. |
| Catálogo de BD | Texto | Base de datos, catálogo o esquema al que se conecta. |

### Autenticación

| Campo | Tipo | Descripción |
|---|---|---|
| Usar autenticación básica | Interruptor | Habilita **Usuario** y **Contraseña** para iniciar sesión con un inicio de sesión de SQL Server. Si está desmarcada, la conexión se guarda sin usuario. Activado de forma predeterminada. |
| Usuario | Texto | El inicio de sesión de SQL Server. |
| Contraseña | Contraseña | La contraseña del inicio de sesión. |

### Cuentas de dominio de Windows

Una conexión que indica un usuario inicia sesión en SQL Server con **Usuario** y **Contraseña** como un inicio de sesión de SQL Server, por lo que una cuenta de dominio de Windows, como `CORP\svc_plaid`, no puede iniciar sesión así: una cuenta de dominio solo inicia sesión mediante la autenticación de Windows. Una conexión que no indica ningún usuario inicia sesión con la autenticación de Windows, con la cuenta con la que se ejecuta el [agente de PlaidLink](/es/reference/cli/plaidlink/). Para conectarse con una cuenta de dominio, ejecute el agente con esa cuenta y desmarque **Usar autenticación básica**: la conexión se guarda entonces sin usuario. Si vuelve a marcarla antes de guardar, **Usuario** y **Contraseña** recuperan lo que contenían. Una conexión anterior guardada con la opción desmarcada puede seguir conteniendo un usuario hasta que la vuelva a guardar.

Mientras **Usar autenticación básica** está marcada y **Usuario** contiene una barra invertida, una advertencia bajo **Usuario** nombra la cuenta a medida que escribe, por ejemplo *'CORP\svc_plaid' parece una cuenta de dominio de Windows. La autenticación básica no puede iniciar sesión con ella. Desmarque 'Usar autenticación básica' y ejecute el agente con esa cuenta.* Es solo una advertencia: puede guardar y probar la conexión igualmente.

### SSL / TLS

| Campo | Tipo | Descripción |
|---|---|---|
| Usar SSL | Interruptor | Cifra la conexión con SSL/TLS. |
| Modo SSL | Selección | Modo de verificación de SSL (p. ej., disable, require, verify-ca, verify-full). |
| Certificado de cliente SSL | Texto (varias líneas) | Certificado de cliente (PEM) para la autenticación TLS mutua. |
| Clave de cliente SSL | Texto (varias líneas) | Clave privada de cliente (PEM) para la autenticación TLS mutua. |
| Certificado raíz SSL | Texto (varias líneas) | Certificado de CA raíz (PEM) para verificar el certificado del servidor. |
| Revocación de certificados SSL | Texto (varias líneas) | Lista de revocación de certificados, si su entorno usa una. |

### Túnel SSH

| Campo | Tipo | Descripción |
|---|---|---|
| Usar SSH | Interruptor | Canaliza la conexión a través de un bastión SSH. |
| Host SSH | Texto | Nombre de host del bastión SSH. |
| Puerto SSH | Número | Puerto del bastión SSH (predeterminado: 22). |
| Usuario SSH | Texto | Nombre de usuario del bastión SSH. |
| Contraseña SSH | Contraseña | Contraseña del bastión SSH (si se usa autenticación con contraseña). |
| Usar certificado SSH | Interruptor | Autentica en el bastión SSH con una clave privada en lugar de una contraseña. |
| Clave privada SSH | Texto (varias líneas) | Clave privada SSH (PEM) para la autenticación en el bastión. |
| Clave de host SSH | Texto (varias líneas) | Clave de host SSH esperada para verificar la huella digital del bastión. |

### Otros

| Campo | Tipo | Descripción |
|---|---|---|
| Confiar en certificados | Interruptor | — |
| Tipo de controlador | Selección | — |
