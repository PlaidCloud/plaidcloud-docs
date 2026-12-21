---
title: La galería de aplicaciones
description: Agregue una aplicación Studio o un panel de control a la galería o quítelo, y cree una aplicación o un panel de control nuevo a partir de uno publicado.
sidebar:
  order: 7
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/panel-apps/gallery.md
---

La galería es el estante donde su espacio de trabajo guarda aplicaciones de Panel, aplicaciones de Dash y paneles de control ya preparados. Cualquier persona que pueda ver el proyecto de una aplicación publicada puede crear su propia copia en un proyecto que pueda editar y modificarla, de modo que una buena aplicación se convierte en un punto de partida en lugar de algo que la gente reconstruye.

## Crear una aplicación desde la galería

1. En **Aplicaciones**, elija **Nueva aplicación** > **Studio**.
2. En **Comenzar desde**, elija **Desde la galería**.
3. Elija una aplicación en **Aplicación de la galería**. Su descripción aparece debajo del selector.
4. Asigne un nombre a su aplicación, elija su **Proyecto** y elija **Crear**.

También puede elegir **Nueva aplicación** > **Desde la galería…** para explorar la galería por sí sola. Muestra cada aplicación con su nombre, proyecto y descripción, y **Usar plantilla…**. La galería solo muestra las aplicaciones de proyectos que usted puede ver.

La aplicación nueva es una copia de los archivos de la aplicación publicada. Su copia y el original son independientes: cambiar uno nunca cambia el otro.

## Crear un panel de control desde la galería

1. Elija **Nueva aplicación** > **Desde la galería…** en **Aplicaciones**, o **Galería** en la parte superior de la página.
2. Elija **Paneles de control** sobre la lista, o busque en la galería. Seleccione un panel de control.
3. Elija **Usar plantilla…**.
4. En **Nuevo panel desde la galería**, elija el **Proyecto** en el que copiarlo y elija **Crear panel**.

Necesita acceso de edición a ese proyecto y debe poder ver el proyecto de la plantilla. La copia tiene los gráficos del panel de control, es de su propiedad, se comparte con la audiencia predeterminada del proyecto y luce el [Estilo del espacio de trabajo](/es/guides/dashboards/dashboard-styles/#el-estilo-del-espacio-de-trabajo). Es independiente del original.

Solo se copian los gráficos del panel de control, y solo los creados sobre tablas del proyecto de la plantilla. Cada uno se conecta a la tabla con el mismo nombre en su proyecto. Un gráfico cuya tabla no existe en su proyecto, o que lee una consulta, se omite, y también un filtro sobre él. **Panel creado con advertencias** enumera lo que se omitió y **Abrir panel de control** abre la copia.

## Publicar su aplicación

Necesita acceso de edición al proyecto de la aplicación. Solo se pueden publicar las aplicaciones creadas en [Panel Studio](/es/guides/panel-apps/studio/) que pertenecen a un proyecto; las aplicaciones de servidor y WASM no.

1. Abra la aplicación en Studio y elija **Galería…**. El botón solo está disponible para una aplicación que pertenece a un proyecto.
2. En la galería, elija **Publicar esta aplicación…**.
3. Introduzca una **Descripción (se muestra en la tarjeta de la galería)**.
4. Elija **Publicar en la galería** y confirme.

Para cambiar la descripción, elija **Actualizar publicación**. Para quitar la aplicación de la galería, abra **Galería…**, elija **Administrar publicación…** y después **Quitar de la galería**. Mover la aplicación a otro proyecto también la quita de la galería.

## Publicar su panel de control

Los propietarios de un panel de control y los administradores del espacio de trabajo pueden publicarlo, si pertenece a un proyecto. Un panel de control administrado por un generador, como los paneles de control de Cierre y Consolidación, no se puede publicar.

1. En **Análisis**, abra **Paneles de control** y elija **Publicar en la galería…** en la fila del panel de control.
2. Introduzca una **Descripción (se muestra en la tarjeta de la galería)**, de hasta 500 caracteres.
3. Elija **Publicar en la galería** y confirme.

La ventana indica entonces **Este panel figura en la galería.** Elija **Actualizar publicación** para cambiar la descripción, o **Quitar de la galería** para quitarlo. En la propia galería, seleccione la tarjeta y elija **Administrar publicación…**.

## Quién puede ver qué

Todas las personas que pueden ver el proyecto de un panel de control publicado pueden copiarlo, con sus gráficos, en sus propios proyectos. Todas las personas que pueden ver el proyecto de una aplicación publicada pueden leer el código fuente de la aplicación, incluidos los cambios que publique más adelante. No ponga contraseñas ni notas privadas en los archivos de una aplicación publicada. Al elegir publicar una aplicación, primero se le pide que lo confirme, y la publicación queda registrada en el registro de auditoría.

Las personas que crean desde la galería obtienen una copia de los archivos solo en la propia carpeta de la aplicación. Nunca ven los detalles del repositorio de la aplicación, las conexiones ni la configuración de webhooks.

## Pasos siguientes

- [Panel Studio](/es/guides/panel-apps/studio/): edite y publique la copia que cree.
- [El kit de aplicaciones de Panel](/es/guides/panel-apps/app-kit/): los componentes con los que se crean la mayoría de las aplicaciones de la galería.
