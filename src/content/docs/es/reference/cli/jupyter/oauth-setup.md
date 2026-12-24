---
title: Tokens OAuth
description: Configure tokens OAuth para el acceso a la API de PlaidCloud y autenticar Cuadernos de Jupyter, herramientas de CLI y conexiones de aplicaciones personalizadas.
sidebar:
  order: 3
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/reference/cli/jupyter/oauth-setup.md
---

PlaidCloud tiene una API REST que puede usar cualquier aplicación capaz de enviar solicitudes HTTP. Las solicitudes se protegen con tokens OAuth. JSON-RPC está obsoleto; consulte [JSON-RPC está obsoleto](/es/reference/cli/jupyter/command-line/#json-rpc-está-obsoleto).


## Obtención de un token OAuth

Los tokens OAuth se generan desde la aplicación PlaidCloud. Para ver la lista de tokens OAuth que tiene asignados y generar otros nuevos, vaya a `Analyze > Tools > Registered Systems`.

Una vez allí, puede ver los tokens existentes o crear uno nuevo. Use un cliente cuyo **Tipo** sea **Cliente de API**: un cliente de **BI / feed de datos externo** funciona solo con el feed de BI.

Un sistema registrado actúa en su nombre. Tiene sus permisos y ninguno más, y abre las cuentas de documentos y usa las conexiones que usted puede.

## Descarga del archivo de configuración OAuth de PlaidCloud
Seleccione “Register a New System”.

Complete el formulario y anote el nombre que ingresó para poder encontrarlo en la lista.

Una vez creado, abra el registro del sistema registrado haciendo clic en el ícono de engranaje.  Se mostrará el texto del archivo de configuración.  

NOTA: Asegúrese de seleccionar el proyecto para el que desea usar esta conexión en la lista desplegable de la parte superior.  Esto agregará el identificador único del proyecto a la configuración.

Copie este texto en un archivo plaid.conf ubicado en su sistema.  Colóquelo en el directorio .plaid.

## Creación local de un archivo de configuración
Cree un directorio un nivel por encima del directorio de su cuaderno o de donde piense usar la interacción por línea de comandos.  Asigne al directorio el nombre `.plaid`.

Dentro del directorio `.plaid`, cree un archivo llamado `plaid.conf` y pegue en él el contenido que copió anteriormente.  Guarde el archivo y, con ello, podrá conectarse mediante las utilidades de PlaidCloud y los métodos rpc.


## Comprobaciones de certificados

Desde la versión 1.29.0, `plaidcloud-rpc` comprueba de forma predeterminada el certificado TLS de su espacio de trabajo, ya sea que la conexión se configure mediante argumentos, mediante `plaid.conf` o mediante la variable de entorno `__PLAID_VERIFY_SSL__`. Una conexión que no debe comprobarlo, como una que pasa por un proxy de red cuyo certificado su máquina no considera de confianza, necesita `verify_ssl: false` en `plaid.conf`, `__PLAID_VERIFY_SSL__` establecida en `False` donde las variables de entorno de PlaidCloud configuran la conexión, o `verify_ssl=False` pasado como argumento. Una conexión de PlaidXL (`PlaidXLConnect`) comprueba el certificado con los certificados de confianza de su sistema operativo, por lo que un proxy de red en el que su equipo ya confía sigue funcionando.

## Sustituir el secreto de un sistema registrado

Si el secreto de un sistema registrado puede haber quedado expuesto, sustitúyalo. En **Identidad**, abra **Clientes de API**, elija **Regenerar secreto** en la fila del cliente y luego **Regenerar**. Una ventana muestra el secreto nuevo para copiarlo. La acción solo aparece si tiene permiso para cambiar los grupos de seguridad.

Para sustituirlo a través de la API REST, use el ID de cliente de su configuración:

```text
POST /rest/v1/analyze/oauth/client/rotate-secret?clientid=<client id>
```

Solo el propietario del sistema registrado puede sustituir su secreto. La respuesta contiene el secreto nuevo. El anterior ya no sirve para obtener un token, y los tokens ya emitidos funcionan hasta que caducan, así que actualice todos los archivos `plaid.conf` que lo usen.


## Usos avanzados

Aunque es cómodo ubicar la carpeta `.plaid` cerca del punto de uso, en realidad puede colocarse en cualquier lugar del árbol de directorios superior.  El proceso de inicialización recorrerá el árbol de directorios hacia arriba hasta encontrar el directorio `.plaid`.

Ubicar el directorio `.plaid` en un nivel más alto puede ser útil si tiene varias operaciones que necesitan acceso pero no pueden coexistir en las mismas estructuras de directorios de nivel inferior.


## Especificación opcional de rutas
Si utiliza una instalación local de Jupyter Notebook o trabaja desde la línea de comandos, es posible exportar datos, archivos de Excel y otros datos, así como leer datos locales en dataframes mediante las herramientas auxiliares.  Para ello, es necesario un archivo paths.yaml.

Además del archivo `plaid.conf`, cree un archivo `paths.yaml`.  El archivo `paths.yaml` debe estar al mismo nivel que el archivo `plaid.conf`, dentro del directorio `.plaid`.  Debe contener la siguiente información de rutas:

```yaml
paths:
 PROJECT_ROOT: '{WORKING_USER}/Documents'
 LOCAL_STORAGE: '{PROJECT_ROOT}/local_storage'
 DEBUG: '{PROJECT_ROOT}/local_storage'
 REPORTS: '{PROJECT_ROOT}/reports'
 
 create: []
 local: {}
```
