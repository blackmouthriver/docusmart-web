# Panel privado de uso de las herramientas (W-161.2)

Esta guía explica cómo armar en **Looker Studio** un panel donde solo el dueño ve qué herramientas usa la gente. Looker Studio es gratis, lee los datos de Google Analytics (la misma propiedad de Firebase) y lo protege el inicio de sesión de Google: nadie más lo ve salvo que el dueño lo comparta.

Se apoya en el evento único `tool_done` / `tool_error` (W-161.1), que lleva `{ tool: "<clave del catálogo>" }`, por ejemplo `pdf/unir` o `convertir/word-pdf`.

> Privacidad: la analítica solo se activa si el visitante acepta en el aviso de consentimiento, y nunca envía nombres de archivo ni contenido, solo la clave de la herramienta. Por eso el panel cuenta los usos **de quienes aceptaron**, no todos: sirve para comparar herramientas entre sí, no como cifra total.

## Paso 1 — Registrar el parámetro `tool` en Google Analytics (hacerlo ya)

Google Analytics recibe el parámetro `tool`, pero **no lo muestra en los informes ni en Looker Studio hasta que se registra** como dimensión personalizada. El registro **no es retroactivo**: solo cuenta desde el día en que se crea. Conviene hacerlo antes de que `tool_done` llegue a producción.

1. Entra a [analytics.google.com](https://analytics.google.com) con la cuenta dueña y elige la propiedad de DocuSmart (la del proyecto Firebase `docusmart-8904e`).
2. Abajo a la izquierda, **Administrar** (el engranaje).
3. En la columna de la propiedad: **Visualización de datos → Definiciones personalizadas**.
4. **Crear dimensión personalizada** y llena:
   - Nombre de la dimensión: `Herramienta`
   - Alcance: **Evento**
   - Descripción: `Clave del catálogo de la herramienta (tool_done / tool_error)`
   - Parámetro del evento: `tool`
5. **Guardar**.

Puede tardar entre 24 y 48 horas en aparecer con datos. No hace falta registrar `platform`: Analytics ya trae la dimensión **Plataforma** (web, Android).

## Paso 2 — Crear el informe en Looker Studio

1. Entra a [lookerstudio.google.com](https://lookerstudio.google.com) con la misma cuenta.
2. **Crear → Informe**.
3. En «Añadir datos al informe» elige el conector **Google Analytics**, luego la cuenta y la propiedad de DocuSmart, y **Añadir**.
4. Ponle de nombre «DocuSmart — uso de herramientas».

## Paso 3 — Gráficas recomendadas

En todas las que hablan de usos, agrega el filtro **Nombre del evento = `tool_done`** (en el panel derecho de la gráfica, **Filtro → Añadir un filtro → Incluir → Nombre del evento → Es igual a → tool_done**). Crea ese filtro una vez, llámalo «Solo usos», y reutilízalo; haz otro igual con `tool_error` llamado «Solo errores».

| # | Gráfica | Tipo | Dimensión | Métrica | Filtro |
|---|---|---|---|---|---|
| 1 | Usos en el periodo | Cuadro de resultados | — | Recuento de eventos | Solo usos |
| 2 | Herramientas más usadas | Barras horizontales, 20 barras, orden descendente | Herramienta | Recuento de eventos | Solo usos |
| 3 | Usos por día | Serie temporal | Fecha | Recuento de eventos | Solo usos |
| 4 | Web contra app | Tabla | Herramienta, Plataforma | Recuento de eventos | Solo usos |
| 5 | Por idioma | Tabla | Herramienta, Idioma | Recuento de eventos | Solo usos |
| 6 | Errores por herramienta | Tabla, orden descendente | Herramienta | Recuento de eventos | Solo errores |
| 7 | Usuarios por herramienta | Tabla | Herramienta | Usuarios totales | Solo usos |

Arriba del informe agrega dos controles (menú **Añadir un control**):

- **Control de periodo**: para ver día, semana o mes (por ejemplo «Últimos 28 días» por defecto).
- **Lista desplegable** con la dimensión **Plataforma**: para ver solo web o solo app.

Para la tasa de error de una herramienta, compara la tabla 6 con la 2 (errores ÷ usos). Una herramienta con muchos errores es candidata a revisar.

## Paso 4 — Mantenerlo privado

- Un informe nuevo de Looker Studio solo lo ve quien lo crea. **No uses «Compartir»** ni «Obtener enlace para compartir» salvo que decidas mostrárselo a alguien.
- No hace falta publicar nada en el sitio ni crear cuentas: por eso se descartó la página `/admin` (W-161.3).
- Nunca se comparten contraseñas ni claves para esto: todo se hace con la sesión de Google del dueño.

## Qué esperar

- **Retraso**: Analytics tarda hasta 24–48 horas en procesar los eventos. El panel no es en tiempo real.
- **Pocos datos al principio**: con el tráfico actual, las primeras semanas van a mostrar números pequeños. La sección «Lo más usado» de `/herramientas` (W-162) no aparece hasta que haya 10 herramientas con al menos 3 usos en 30 días (paso 5).
- **Desde cuándo**: `tool_done` existe desde el despliegue de W-161.1 en producción, y la dimensión **Herramienta** solo tiene datos desde que se registró (paso 1). Antes de eso, el uso solo se ve en los eventos viejos (`pdf_tool_used`, `ocr_done`…).
- **App Android**: mientras la app no mande el mismo `tool_done`, la plataforma Android no aparece en estas gráficas.

## Paso 5 — Activar «Lo más usado» en `/herramientas` (W-162)

La sección ya está programada, pero queda oculta hasta que haya datos reales. Cada lunes, el trabajo **Lo más usado** (`.github/workflows/top-herramientas.yml`) lee de Analytics los `tool_done` de los últimos 30 días y, si la lista cambió, abre un PR a `preproduccion` con **solo el orden** de las herramientas, sin cifras. Para que pueda leer Analytics necesita una cuenta de servicio de **solo lectura**. Requiere el paso 1 hecho.

> Seguridad: la clave de la cuenta de servicio es un secreto. Solo se pega en GitHub (paso 5.4), nunca en un chat, un correo ni un archivo del repositorio. Después de pegarla, borra el archivo `.json` descargado. Si alguna vez se filtra, bórrala en Google Cloud y crea otra.

### 5.1 — Activar la API de datos de Analytics

1. Entra a [console.cloud.google.com](https://console.cloud.google.com) con la cuenta dueña y elige el proyecto de Firebase de DocuSmart (arriba, selector de proyectos).
2. **APIs y servicios → Biblioteca**, busca **Google Analytics Data API** y pulsa **Habilitar**. Es gratis para este uso: una consulta por semana.

### 5.2 — Crear la cuenta de servicio y su clave

1. **IAM y administración → Cuentas de servicio → Crear cuenta de servicio**.
2. Nombre: `lector-analytics`. **No le des ningún rol** en el proyecto (pulsa Continuar y Listo sin elegir roles): solo va a leer Analytics, y ese permiso se da en el paso 5.3.
3. Abre la cuenta creada, copia su correo (termina en `.iam.gserviceaccount.com`) y ve a **Claves → Agregar clave → Crear clave nueva → JSON**. Se descarga un archivo `.json`.

### 5.3 — Darle permiso de «Lector» en Analytics

1. En [analytics.google.com](https://analytics.google.com): **Administrar → (columna de la propiedad) Administración del acceso a la propiedad**.
2. **+ → Agregar usuarios**, pega el correo de la cuenta de servicio, quita la casilla de notificar por correo y elige el rol **Lector**. **Agregar**.
3. Anota el **ID de la propiedad**: está en **Administrar → Detalles de la propiedad** (un número, por ejemplo `123456789`).

### 5.4 — Guardar los dos secretos en GitHub

En el repositorio `docusmart-web` de GitHub: **Settings → Secrets and variables → Actions → New repository secret**.

| Nombre | Valor |
|---|---|
| `GA_PROPERTY_ID` | El número del paso 5.3 |
| `GA_SA_KEY` | Todo el contenido del archivo `.json` del paso 5.2 (ábrelo con el Bloc de notas, copia todo y pégalo) |

Luego borra el archivo `.json` de tu equipo.

### 5.5 — Permitir que el trabajo abra el PR

En el mismo repositorio: **Settings → Actions → General → Workflow permissions** y marca **Allow GitHub Actions to create and approve pull requests**. **Save**.

Los PR que abre el trabajo no disparan el CI solos. Para que corra, ciérralo y vuelve a abrirlo, o pídele a Claude que lo revise antes de fusionarlo, como cualquier otro PR.

### 5.6 — Probarlo sin esperar al lunes

**Actions → Lo más usado → Run workflow** (rama `main`). El trabajo aparece en la lista cuando el paquete que lo trae (W-162) llega a `main`. En el registro del paso «Leer Analytics» verás una de estas líneas:

- `Sin GA_PROPERTY_ID o GA_SA_KEY…`: falta un secreto o tiene otro nombre.
- `No se pudo actualizar la lista: Analytics respondió HTTP 403`: la cuenta de servicio no tiene acceso a la propiedad (paso 5.3) o la API no está habilitada (paso 5.1).
- `Todavía no hay 10 herramientas con al menos 3 usos…`: todo funciona, pero aún faltan datos. Se vuelve a intentar cada lunes.
- `Lista actualizada: 10 herramientas.`: abrió el PR con la lista. Al fusionarlo y pasar a producción, aparece la sección.

## Paso 6 — Conversiones (W-15)

Para ver en Analytics cuántas visitas terminan en algo útil, marca dos eventos como **eventos clave**: **Administrar → Visualización de datos → Eventos**, y activa la estrella de **Marcar como evento clave** en:

- `tool_done`: alguien terminó de usar una herramienta.
- `landing_cta_click`: alguien pulsó un botón de la portada o del menú lateral: Google Play, la app web o las redes. Su parámetro `destination` dice a dónde iba; para separar las descargas de la app, registra `destination` como dimensión personalizada igual que en el paso 1.

Si un evento todavía no aparece en la lista (pasa con los que se envían poco), créalo en **Eventos clave → Nuevo evento clave** con el nombre exacto. Igual que la dimensión del paso 1, solo cuenta desde ese día.
