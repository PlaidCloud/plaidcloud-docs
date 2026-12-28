---
title: PlaidCloud Git
description: Aloje, versione y colabore en repositorios de Git dentro de PlaidCloud, con incidencias, solicitudes de incorporación de cambios, tableros de proyecto, versiones y wikis, e inicio de sesión único integrado.
sidebar:
  label: Resumen
  order: 0
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/git/index.md
---

PlaidCloud Git es un servicio de Git privado integrado en su espacio de trabajo. Cada espacio de trabajo tiene su propio servidor de Git para almacenar código, configuración, cuadernos y cualquier otro archivo versionado, junto con las incidencias, las solicitudes de incorporación de cambios y los tableros de proyecto que su equipo usa para colaborar en ellos.

Usted inicia sesión con su cuenta de PlaidCloud, por lo que no es necesario configurar un nombre de usuario ni una contraseña aparte. Los repositorios nuevos son privados de forma predeterminada y solo los ven los miembros a quienes usted conceda acceso.

## Abrir Git

Seleccione **Git** en la lista de aplicaciones de su espacio de trabajo. La pestaña **Git** se abre con el host del espacio de trabajo, su rol y una lista de **Repositories**. Use **View all in Git** para ir a la interfaz web de Git, **Manage who can push** (si puede administrar grupos) para abrir la administración de grupos, y el botón de actualizar para volver a cargar. Use **← Back to** su espacio de trabajo en Git para volver a PlaidCloud.

Un indicador de rol muestra su nivel: **Administrador**, **Colaborador** o **Visualizador**, con una línea que indica lo que ese nivel le permite hacer. Cada fila de repositorio muestra su nombre, su descripción (cuando la tiene), **Actualizado** con la fecha, un campo de clonación de solo lectura con un botón de copiar y **Abrir**, que abre el repositorio en Git. La lista muestra los repositorios de la organización del espacio de trabajo que no son privados y, después, los que no son privados y pertenecen a la propia cuenta de servicio del servicio Git de PlaidCloud, que contiene los repositorios de las aplicaciones de Panel Studio y App Runner que aún no se han movido al repositorio `apps` del espacio de trabajo (esta cuenta no es el grupo **Git Administration**); cada uno aparece una sola vez. Cuando dos filas mostrarían el mismo nombre, muestran el propietario y el nombre, como `owner/name`. Los repositorios que usted crea como privados están directamente en Git, no en esta lista.

Si Git no está configurado para su espacio de trabajo, o no se puede acceder a él, la pestaña **Git** muestra **Git is not available** con el motivo, y **Intentar de nuevo** vuelve a comprobarlo.

## Clonar un repositorio

Copie la dirección de clonación del repositorio desde su fila. La primera vez que copie, aparece una tarjeta **Set up Git on your computer** con los pasos siguientes. Seleccione **Descartar** para ocultarla y **How to clone** en el encabezado para volver a mostrarla.

1. Git debe estar instalado en su computadora.
2. Cree un token en **Settings → Applications** con el permiso **write:repository**. La tarjeta enlaza a esa página.
3. Indique a Git quién es usted con los dos comandos `git config --global user.name` y `user.email` que se muestran, que ya contienen su nombre y su correo electrónico.
4. Clone el repositorio con el comando `git clone` que se muestra. Cuando Git le pida una contraseña, pegue ese token, no su contraseña de PlaidCloud.

Cada comando tiene su propio botón de copiar. Consulte [Repositorios](/es/guides/git/repositories/) para ver el procedimiento completo. Copiar requiere acceso de escritura y una cuenta de Git activada: si el botón de copiar está deshabilitado, abra cualquier repositorio una vez para activar su cuenta o, si es **Visualizador**, solicite acceso de escritura como se describe a continuación.

## Niveles de acceso

Todos los que tienen acceso a Git pueden leer los repositorios compartidos del espacio de trabajo. Otros dos niveles le permiten enviar cambios.

| Rol | Qué puede hacer | Lo concede |
|---|---|---|
| **Visualizador** | Ver y clonar los repositorios compartidos. | Predeterminado para todos los miembros. |
| **Colaborador** | Todo lo de Read, y enviar cambios a los repositorios `apps`, `udfs` y `reports`. El código de las aplicaciones de [Panel](/es/guides/panel-apps/deploy-from-git/) y [Dash](/es/guides/dash-apps/deploy-from-git/) reside en `apps`. | El grupo de seguridad **Git Contributors**. |
| **Administrador** | Todo lo de Colaborador, y enviar cambios a todos los repositorios y crear organizaciones. | El grupo de seguridad **Git Administration**. |

Editar el código de una UDF en PlaidCloud solo requiere el permiso para cambiar la UDF en su proyecto; PlaidCloud lo confirma por usted.

Si es **Visualizador**, la pestaña **Git** nombra hasta tres administradores del espacio de trabajo a quienes puede pedir que lo agreguen a **Git Contributors**.

## Git desde aplicaciones y UDF

La ventana de una aplicación de Panel o de Dash tiene una sección **Repositorio** que muestra su repositorio, su rama y el estado de la compilación, con **Edit in browser** y **Copy clone URL** para los miembros que pueden enviar cambios. Las aplicaciones de Panel Studio, y las aplicaciones de App Runner en la conexión administrada de PlaidCloud Git, son carpetas del repositorio `apps`, por lo que ese es el repositorio que muestra su ventana. Consulte [Dónde reside su aplicación](/es/guides/panel-apps/studio/#dónde-se-guarda-su-aplicación). La barra de herramientas de una UDF respaldada por Git tiene **Abrir**, que abre el repositorio en su rama en Git, y **Edit in browser** para los administradores.

## Conceder acceso a Git

Los administradores del espacio de trabajo conceden acceso en **Identidad** agregando miembros a un grupo de seguridad, o agregando el permiso a un grupo propio.

1. Agregue al miembro a **Git Contributors** para que pueda enviar código de aplicaciones, o a **Git Administration** para convertirlo en administrador de Git.
2. Para dar a todos los miembros nuevos acceso de escritura al código de las aplicaciones, agregue **Git Contributors** a sus grupos predeterminados. **Git Administration** no puede ser un grupo predeterminado.
3. Para comprobar lo que puede hacer un miembro, abra el miembro y seleccione la pestaña **Git**. Muestra el nombre de usuario de Git del miembro, su nivel y qué grupo se lo concede.

Un cambio se aplica la próxima vez que el miembro inicia sesión en Git o abre la pestaña **Git**. La cuenta de Git de un miembro sigue a su pertenencia a PlaidCloud. Desactivar o quitar a un miembro bloquea su cuenta de Git, incluidos sus tokens y claves SSH, en aproximadamente una hora, y reactivarlo la desbloquea. No se elimina nada: sus repositorios y su historial se conservan. Iniciar sesión en Git con inicio de sesión único abre la cuenta propia del miembro. El personal de soporte de PlaidCloud tiene acceso de administrador automáticamente.

## Contenido de esta sección

- [Repositorios](/es/guides/git/repositories/): cree un repositorio y luego clone, confirme y envíe su trabajo
- [Incidencias](/es/guides/git/issues/): haga seguimiento de tareas, errores e ideas con etiquetas, hitos y responsables
- [Solicitudes de incorporación de cambios](/es/guides/git/pull-requests/): proponga cambios en una rama y revíselos antes de fusionarlos
- [Tableros de proyecto](/es/guides/git/projects/): organice incidencias y solicitudes de incorporación de cambios en un tablero Kanban
- [Versiones y etiquetas](/es/guides/git/releases-and-tags/): marque y publique instantáneas versionadas de un repositorio
- [Wikis](/es/guides/git/wikis/): mantenga documentación extensa junto a su código
- [Paquetes](/es/guides/git/packages/): publique e instale artefactos de compilación desde el registro del repositorio
- [Búsqueda de código](/es/guides/git/searching-code/): encuentre código, incidencias y solicitudes de incorporación de cambios en todos sus repositorios

## Temas relacionados

- [Implementar una aplicación de Panel desde PlaidCloud Git](/es/guides/panel-apps/deploy-from-git/): sirva una aplicación de HoloViz Panel directamente desde un repositorio, con una conexión administrada sin credenciales
- [Implementar una aplicación de Dash desde PlaidCloud Git](/es/guides/dash-apps/deploy-from-git/): sirva una aplicación de Plotly Dash de la misma manera
- [Administración de acceso](/es/administration/access/): cómo la pertenencia al espacio de trabajo y los grupos de seguridad determinan quién puede ver y editar repositorios
