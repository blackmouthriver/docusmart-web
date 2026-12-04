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
- **Pocos datos al principio**: con el tráfico actual, las primeras semanas van a mostrar números pequeños. El top 10 de la portada (W-162) espera a tener varias semanas.
- **Desde cuándo**: `tool_done` existe desde el despliegue de W-161.1 en producción, y la dimensión **Herramienta** solo tiene datos desde que se registró (paso 1). Antes de eso, el uso solo se ve en los eventos viejos (`pdf_tool_used`, `ocr_done`…).
- **App Android**: mientras la app no mande el mismo `tool_done`, la plataforma Android no aparece en estas gráficas.
