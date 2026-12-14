# Asistente de chat de DocuSmart Web: análisis y requisitos

> Estado: **en desarrollo** (opción A, 2026-11-18). Ítems W-70a a W-70g en `docs/BACKLOG.md`.
> Hecho: base de conocimiento (`tools/assistant/`, generada en `public/assistant/<idioma>.json`) y motor
> (`src/features/assistant/core/`): 96 % de aciertos en español, 95 % en inglés y ≥ 94 % en los otros 10 idiomas
> (W-70e: base propia en los 12 idiomas; chino, japonés y coreano se indexan por pares de caracteres).
> W-70f: si el navegador trae su IA integrada ya descargada (Prompt API / Gemini Nano; en, es, ja), redacta la
> respuesta elegida por el motor a partir de su texto, en el dispositivo; con cualquier falla, la respuesta fija.
> Widget en todo el sitio (W-70c/W-70d): `src/features/assistant/ui/launcher.ts` monta el mismo botón en la portada,
> las herramientas, /herramientas, la privacidad y la app; el panel (React) y la base se cargan al abrirlo.
> Objetivo de costo: **USD 0 al mes** en la primera versión.

## 1. Qué es y para qué

Un botón de chat flotante en **todo el sitio**: portada, páginas de herramientas en los 12 idiomas, app web y
privacidad. Abre un panel donde el visitante pregunta en lenguaje natural ("¿cómo uno dos PDF?", "¿mis
archivos se suben?", "¿la app es gratis?") y recibe:

- una respuesta corta en su idioma;
- un botón para **ir directo a la herramienta** ("Abrir Unir PDF") o a la sección que corresponde;
- sugerencias de preguntas relacionadas.

Si no sabe la respuesta, lo dice y ofrece el contacto humano: correo de soporte, Facebook o Instagram.

**Objetivos:** que el visitante encuentre la herramienta correcta más rápido, responder dudas frecuentes sobre
privacidad, precio y la app Android, y llevar tráfico a la app y a Google Play.

## 2. Decisión de arquitectura

La promesa publicada del sitio es que **todo se procesa en el navegador y nada se sube**. Además, la decisión del
proyecto es preferir la IA en el dispositivo a la IA en la nube, por costo y por privacidad. Con eso en mente:

| Opción | Costo | Privacidad / CSP | Veredicto |
|---|---|---|---|
| **A. Asistente local con base de conocimiento** (búsqueda por palabras clave y similitud dentro del navegador, respuestas redactadas por nosotros) | **USD 0** | Nada sale del navegador; sin scripts externos | ✅ **Fase 1** |
| B. IA del propio navegador (Chrome *Prompt API* con Gemini Nano, en el dispositivo), usada solo si está disponible y siempre apoyada en la base de A | USD 0 | Local; disponibilidad limitada (Chrome de escritorio reciente y con hardware compatible) | 🧪 Fase 2, como mejora opcional |
| C. Modelo dentro del navegador (WebLLM / Transformers.js) | USD 0 | Local, pero descarga de 0,5 a 2 GB y es lento en celulares | ❌ No, por peso |
| D. Widgets de terceros gratis (Tawk.to, Crisp, Tidio) | USD 0 a 29 al mes | Cargan scripts y cookies de terceros: rompen la CSP estricta y Trusted Types, y obligan a cambiar la política de privacidad | ❌ No |
| E. API de IA en la nube (OpenAI, Gemini API, Claude) | Por uso: unos USD 0,15 a 3 por millón de tokens, más un backend (Cloud Functions exige el plan Blaze de Firebase) | El texto del usuario sale a un tercero; contradice la promesa publicada | ❌ No por ahora |

**Recomendación:** la opción A ahora; la B como mejora opcional más adelante; la E solo si el usuario decide cambiar
la política, con su análisis de costos aparte.

## 3. Requisitos funcionales (RF)

| ID | Requisito |
|---|---|
| RF-01 | Botón flotante del asistente en todas las páginas, visible sin tapar contenido ni botones principales (en celular, sobre la barra inferior de la app) |
| RF-02 | Panel de chat con saludo, 3 o 4 preguntas sugeridas según la página (en "Unir PDF": "¿Cuántos PDF puedo unir?") y un campo de texto |
| RF-03 | Responde en el **idioma de la página** (12 idiomas) y entiende preguntas con errores de tipeo, sin tildes o con sinónimos ("juntar" ≈ "unir") |
| RF-04 | Cada respuesta puede traer **acciones**: abrir una herramienta de la app, ir a una página, descargar la app en Google Play, abrir la política de privacidad |
| RF-05 | Cubre: las 31 herramientas (qué hacen, límites, formatos), privacidad y seguridad, precio y planes, la app Android, idiomas y apariencia, problemas comunes ("el PDF tiene contraseña", "el navegador no lee en voz alta") |
| RF-06 | Si no hay una respuesta con buena confianza: lo dice, sugiere preguntas cercanas y ofrece contacto (supportdocusmart@docusmart.online, Facebook, Instagram) |
| RF-07 | La conversación se puede limpiar; el historial vive solo en la pestaña abierta (no se guarda ni se envía) |
| RF-08 | Opinión de cada respuesta (👍/👎) y, con el consentimiento de analítica, se registra **solo el ID de la respuesta**, nunca el texto escrito |
| RF-09 | (Fase 2) Si el navegador tiene IA local disponible, redacta la respuesta en lenguaje natural usando **solo** el contenido de la base; si no, usa la respuesta fija |

## 4. Requisitos no funcionales (RNF)

| ID | Requisito |
|---|---|
| RNF-01 Privacidad | Ningún texto escrito por el usuario sale del navegador. Sin cookies ni almacenamiento persistente del chat. La política de privacidad lo menciona |
| RNF-02 Seguridad | Compatible con la CSP actual y Trusted Types: sin `innerHTML`, sin scripts ni estilos externos, sin `eval`. Las respuestas se pintan como texto y enlaces internos de una lista permitida |
| RNF-03 Rendimiento | El widget se carga **bajo demanda** (al tocar el botón o cuando el navegador está libre) y no afecta el LCP ni el CLS de la página. Peso: ≤ 25 KB gzip el código y ≤ 30 KB gzip la base de cada idioma, que se baja solo la del idioma de la página |
| RNF-04 Velocidad | Respuesta en < 100 ms en un celular de gama media (búsqueda local) |
| RNF-05 Accesibilidad | WCAG 2.2 AA: el panel es un `dialog` con foco atrapado, cierra con Esc, se navega con teclado, los mensajes nuevos se anuncian (`aria-live`), el contraste es suficiente y se respeta `prefers-reduced-motion` |
| RNF-06 Diseño | Mismo sistema visual de la web (tema claro y oscuro, color de acento, tamaño de letra de Ajustes), responsive desde 320 px |
| RNF-07 Sin conexión | Funciona sin internet una vez cargada la página |
| RNF-08 Mantenimiento | La base de conocimiento se genera a partir de lo que ya existe (FAQ y pasos de `tools/pages.mjs` y `tools/locales/*.mjs`, FAQ de la portada) más preguntas propias del asistente; el CI valida que esté completa en los 12 idiomas |
| RNF-09 Calidad | Lógica de búsqueda en `core/` con pruebas unitarias (≥ 80 % de cobertura) y un **conjunto de preguntas de prueba** (≥ 60 por idioma principal) con una tasa de acierto mínima en el CI |

## 5. Criterios de aceptación

1. **Dado** un visitante en `/en/merge-pdf`, **cuando** abre el chat, **entonces** ve el saludo y las sugerencias en inglés relacionadas con unir PDF.
2. **Dado** el chat abierto, **cuando** escribe "como junto 2 pdf", **entonces** recibe la respuesta de unir PDF con el botón "Abrir Unir PDF", y ese botón abre la herramienta en la app.
3. **Dado** que escribe algo fuera de tema ("qué hora es"), **entonces** el asistente dice que no tiene esa respuesta y muestra el contacto y 3 sugerencias.
4. **Dado** cualquier pregunta, **entonces** la pestaña Red del navegador no muestra ninguna petición con el texto escrito.
5. **Dado** el sitio en producción, **entonces** Security Headers sigue en A+ y la consola no muestra errores de CSP ni de Trusted Types.
6. **Dado** un celular de 375 px, **entonces** el botón no tapa la barra inferior ni los botones de descarga, y el panel ocupa la pantalla con un botón de cerrar visible.
7. **Dado** que se usa solo el teclado, **entonces** se puede abrir, escribir, elegir una sugerencia, activar una acción y cerrar con Esc, y el foco vuelve al botón.
8. **Dado** el conjunto de preguntas de prueba, **entonces** ≥ 85 % de las preguntas en español e inglés y ≥ 75 % en los demás idiomas reciben la respuesta esperada.
9. **Dado** que se mide la portada con Lighthouse, **entonces** el puntaje de rendimiento no baja más de 2 puntos respecto de antes del asistente.

## 6. Tecnologías a agregar

| Pieza | Elección | Costo |
|---|---|---|
| Búsqueda | Implementación propia (BM25 + normalización de tildes + sinónimos + distancia de edición para tipeos) en `src/features/assistant/core/`; alternativa: **MiniSearch** (MIT, ~7 KB gzip) | USD 0 |
| Base de conocimiento | JSON por idioma generado por `scripts/` desde `tools/` + `tools/assistant/<idioma>.mjs` (preguntas propias) | USD 0 |
| Interfaz | React (ya está en la app) + una entrada liviana para portada y páginas de herramientas | USD 0 |
| IA local (fase 2) | Chrome **Prompt API** (`LanguageModel`) con detección de disponibilidad; sin ella, la respuesta fija | USD 0 |
| Analítica | Firebase/GA4 que ya existe, con consentimiento: `assistant_opened`, `assistant_answer` (id), `assistant_fallback`, `assistant_feedback` | USD 0 (GA4 gratis) |
| Hosting | Firebase Hosting actual (los JSON son estáticos y pequeños) | USD 0 dentro de la capa gratuita |

**Costo total estimado:** USD 0 al mes en infraestructura. El costo real es el tiempo de desarrollo y de redactar y
traducir la base de conocimiento (unas 120 entradas × 12 idiomas).

## 7. Plan por entregas

| ID | Entrega |
|---|---|
| W-70a | Base de conocimiento: esquema, generador desde `tools/` y preguntas propias en español e inglés; validación en el CI |
| W-70b | Motor de búsqueda local en `core/` con pruebas y el conjunto de preguntas de prueba |
| W-70c | Widget en la app web (`/app/`): botón, panel accesible, sugerencias por pantalla, acciones que abren herramientas |
| W-70d | Widget en la portada y las páginas de herramientas (carga bajo demanda), en los 12 idiomas |
| W-70e | Traducción de la base de conocimiento a los otros 10 idiomas, analítica con consentimiento y párrafo en la política de privacidad |
| W-70f | (Opcional) Respuestas redactadas con la IA local del navegador cuando esté disponible |

## 8. Cómo mejorar la base con el tiempo

La base no aprende sola: se mejora con un ciclo corto que se repite (por ejemplo, una vez al mes). La regla es
que **cada arreglo deja una pregunta de prueba**, así una mejora nunca rompe otra respuesta.

1. **Detectar qué falla, sin leer lo que escriben los usuarios.** Con el consentimiento de analítica, el asistente
   registra solo identificadores (W-70e): `assistant_feedback` con 👍/👎 y el `id` de la respuesta, y
   `assistant_fallback` cuando no supo responder. En GA4 se ve qué respuestas reciben más 👎 y en qué páginas
   aparece más el "no sé".
2. **Conocer las preguntas reales, solo si el usuario quiere.** Cuando no hay respuesta, un botón "Enviar esta
   pregunta" abre un correo a soporte con la pregunta ya escrita (W-70g): el usuario decide si lo envía y nada
   se manda solo.
3. **Arreglar en el lugar correcto:**

   | Qué pasa | Dónde se arregla |
   |---|---|
   | La pregunta se escribe de otra forma ("achicar un PDF") | Agregar esa forma a `q` de la entrada en `tools/assistant/<idioma>.mjs` |
   | Una palabra no se reconoce como otra ("juntar" = unir) | `SYNONYMS` en `src/features/assistant/core/text.ts` |
   | La respuesta es imprecisa o vieja | `a` de la entrada; si es de una herramienta, su FAQ en `tools/pages.mjs` (mejora también la página) |
   | Falta un tema | Entrada nueva con el mismo `id` en todos los idiomas |
   | Responde otra cosa con confianza | Pregunta de prueba que lo detecte y, si hace falta, ajustar sinónimos o palabras vacías |

4. **Probar y publicar:** agregar el caso a `tests/unit/features/assistant/questions.ts`, correr `npm run pages`
   (regenera `public/assistant/*.json`) y `npm test`. El CI exige ≥ 85 % de aciertos y que lo fuera de tema no
   reciba respuesta.
5. **Más adelante (W-70f):** con la IA local del navegador, las respuestas se redactan con más naturalidad, pero
   siempre a partir de esta misma base: mejorarla sigue siendo el camino.

### Revisión mensual (W-151.13)

Una vez al mes, con las preguntas que llegaron por «Enviar esta pregunta». **El repositorio es público: las
preguntas de los usuarios nunca se suben**, ni tal cual ni en los datos de entrenamiento.

1. **Exportar los correos** del buzón de soporte: en Gmail, cada correo con «Descargar mensaje» (`.eml`), o
   todos juntos con Google Takeout (un `.mbox`). Guardarlos fuera del repositorio o en `ml/assistant/inbox/`,
   que git ignora.
2. **Armar la hoja de revisión:** `npm run ml:inbox -- <correos.mbox | carpeta | archivos .eml>`. Lee la
   pregunta y la página de cada correo, quita correos, enlaces y números largos (teléfonos, cédulas), junta
   las repetidas por idioma y anota qué responde hoy Smarthy (buscador, modelo, «¿Te refieres a…?» o «no
   supo»). Escribe `ml/assistant/inbox/revision-AAAA-MM.md`, también ignorada por git.
3. **Revisar a mano** cada pregunta: anotar la intención correcta y descartar las que digan quién las escribió
   (nombres, empresas, datos de un documento). Arreglar cada una donde dice la tabla de arriba; para el
   clasificador, escribir una variante **con tus palabras** en `ml/assistant/variants/<idioma>.mjs` (no la
   pregunta copiada).
4. **Reentrenar y anotar la versión:** `npm run ml:data` y
   `ml/assistant/.venv/Scripts/python ml/assistant/train.py --export --log "<qué cambió>"`, que publica el
   modelo y agrega una fila al registro de abajo. Después `npm test` (el CI vuelve a comprobar que el modelo
   publicado sale de los datos, W-151.11).
5. **Borrar los correos exportados y la hoja** cuando termine la revisión.

### Registro de versiones del modelo (W-151.13)

Acierto / equivocada de las dos capas juntas (las que usa el panel). «W-151.1» es la evaluación del asistente;
«Variantes» son las variantes apartadas que el modelo nunca vio. Lo escribe `train.py --log`.

| Fecha | Idiomas | Frases de entrenamiento | Intenciones | W-151.1 | Variantes | Qué cambió |
|---|---|---|---|---|---|---|
| 2026-12-03 | 12 idiomas | 14555 | 128 | 93.2 % / 2.0 % | 63.6 % / 17.5 % | Versión publicada al crear el registro: Smarthy (identidad y fuera de tema, W-160) |
| 2026-12-14 | 12 idiomas | 14701 | 128 | 93.4 % / 2.2 % | 64.3 % / 16.8 % | W-151.9: 176 variantes nuevas en es (2 por herramienta y por las respuestas generales más falladas); variantes apartadas es 66,7 % → 70,2 %, equivocadas 17,5 % → 11,9 %. Las 176 de en se probaron y no entraron: bajaban el control en |
| 2026-12-14 | 12 idiomas | 14720 | 128 | 93.4 % / 2.0 % | 64.4 % / 16.5 % | W-151.9: 34 variantes nuevas en en para las respuestas generales más falladas (las de herramientas se probaron y no entraron); frente a la versión anterior, el total de W-151.1 sigue en 93,4 % con menos respuestas equivocadas (2,2 % → 2,0 %) |

## Medición del asistente (W-151.1)

Línea base contra la que se comparan las capas nuevas (W-151). Sale de `tests/unit/features/assistant/eval`:
preguntas como las escribe la gente (con errores, sin tildes, describiendo el problema en vez de nombrar la
herramienta), en seis categorías. **Acierto** = la primera respuesta es correcta y el motor está seguro;
**sin respuesta** = no está seguro (ofrece sugerencias y «Enviar esta pregunta»); **equivocada** = responde
con seguridad algo que no es. El CI falla si el acierto de un idioma baja de `baseline.json`. Para actualizar
esta tabla y la línea base después de mejorar el asistente:

    UPDATE_ASSISTANT_BASELINE=1 npx vitest run tests/unit/features/assistant/eval

Las preguntas reales que llegan por «Enviar esta pregunta» (W-70g) se suman a `cases.ts` a mano, sin el correo
de quien la mandó (W-151.13).

Historial (acierto total de los 12 idiomas · grupo de control es / en):

- 2026-11-27, W-151.1, línea base: **70,8 %** · control 45 % / 40 %.
- 2026-11-27, W-151.2, `toolQ` (formas de pedir cada herramienta, en los 12 idiomas) y sinónimos: **85,3 %** · control 75 % / 73,3 %.
- 2026-11-27, W-151.2 (segunda parte): `toolQ` de las 66 herramientas en los 12 idiomas; en ruso, formatos en cirílico (пдф, ворд) y terminaciones; en chino, japonés y coreano, palabras vacías y cobertura que no castiga los pares de relleno: **89,3 %** · control es 75 %, en 73,3 %, pt 70 %, ru 100 %, zh 100 %, de 100 %.
- 2026-11-27, W-151.2 (tercera parte): errores frecuentes y preguntas generales (sitio lento, no descarga, cuenta, app, sin conexión, voz, tamaño, PDF dañado o con clave, iPhone) en los 12 idiomas: **91,2 %** · control de errores es 37,5 % → 75 %, en 37,5 % → 50 %.

<!-- medicion:inicio -->

| Idioma | Preguntas | Acierto | Entre las 3 primeras | Sin respuesta | Equivocada |
|---|---:|---:|---:|---:|---:|
| es | 90 | 97.8 % | 98.9 % | 0 % | 2.2 % |
| en | 66 | 93.9 % | 95.5 % | 3 % | 3 % |
| pt | 30 | 76.7 % | 93.3 % | 10 % | 13.3 % |
| fr | 30 | 96.7 % | 100 % | 0 % | 3.3 % |
| it | 30 | 93.3 % | 100 % | 0 % | 6.7 % |
| de | 30 | 90 % | 96.7 % | 0 % | 10 % |
| ca | 30 | 96.7 % | 100 % | 0 % | 3.3 % |
| eu | 30 | 86.7 % | 100 % | 3.3 % | 10 % |
| ru | 30 | 86.7 % | 96.7 % | 3.3 % | 10 % |
| ja | 30 | 86.7 % | 100 % | 3.3 % | 10 % |
| ko | 30 | 90 % | 100 % | 6.7 % | 3.3 % |
| zh | 30 | 83.3 % | 96.7 % | 10 % | 6.7 % |
| control-es | 20 | 75 % | 95 % | 15 % | 10 % |
| control-en | 15 | 80 % | 80 % | 6.7 % | 13.3 % |
| control-pt | 10 | 70 % | 80 % | 10 % | 20 % |
| control-ru | 10 | 100 % | 100 % | 0 % | 0 % |
| control-zh | 10 | 100 % | 100 % | 0 % | 0 % |
| control-de | 10 | 100 % | 100 % | 0 % | 0 % |
| control-errores-es | 8 | 75 % | 87.5 % | 12.5 % | 12.5 % |
| control-errores-en | 8 | 50 % | 62.5 % | 12.5 % | 37.5 % |
| **Total** | 456 | **91.2 %** | 98 % | 2.8 % | 5.9 % |

Acierto por categoría (español e inglés):

| Categoría | es | en |
|---|---:|---:|
| Herramientas | 97.5 % | 90 % |
| Trámites | 91.7 % | 87.5 % |
| Errores | 100 % | 100 % |
| Herramientas nuevas | 100 % | 100 % |
| Sobre DocuSmart | 100 % | 100 % |
| Fuera de tema | 100 % | 100 % |

<details><summary>Preguntas que hoy fallan (español e inglés)</summary>

**es**

- [herramienta] achicar el tamaño de una foto → tool:comprimir-video
- [tramite] subir la foto al portal de empleo y dice que es muy grande → tool:comprimir-pdf

**en**

- [herramienta] stick two pdfs together → lento (sin confianza)
- [herramienta] make a pdf file smaller → tool:comprimir-video
- [herramienta] change a word in a pdf → tool:comparar-pdf
- [tramite] they want both sides of my id card in a single pdf → tool:foto-tamano-documento (sin confianza)

</details>

<!-- medicion:fin -->

## Catálogo de acciones (W-151.3)

`src/features/assistant/core/actions.ts` define lo que el asistente puede **proponer** hacer, para las capas
siguientes: el analizador de pedidos (W-151.4), la tarjeta «Hacer / Cambiar» (W-151.5), el encadenado (W-151.8)
y la IA del navegador con salida estructurada (W-151.14).

- `openTool`: abre una herramienta con opciones ya puestas (`TOOL_OPTIONS` dice cuáles acepta cada una) y,
  si se pide, con el archivo que la persona tiene abierto.
- `chain`: de 2 a 5 pasos; el resultado de cada uno pasa al siguiente, y solo el primero usa el archivo abierto.
- `explain`: muestra una respuesta de la base.

Toda acción pasa por `validateAction` venga de donde venga; lo que no cumple se rechaza entero, nunca se
ejecuta a medias. La contraseña nunca se guarda ni se registra (`redactAction`), y el esquema para la IA no la
incluye: la persona la escribe en la herramienta.

## Analizador de pedidos (W-151.4)

`src/features/assistant/core/parser.ts` convierte un pedido («comprime este pdf a menos de 2 megas y luego
fírmalo») en una acción del catálogo, ya validada:

1. Reconoce los datos con el **léxico `parse`** del idioma (en `tools/assistant/<idioma>.mjs`, en minúsculas y
   sin tildes): números en letras, tamaños, páginas, giro, ppp, ancho/alto, calidad o porcentaje, blanco y
   negro, idioma, posición, texto de la marca de agua (entre comillas o tras «que diga»), «este archivo» y los
   conectores de pasos encadenados («y luego»).
2. Busca la herramienta con el buscador del asistente usando el pedido **sin** esos datos («gira el pdf 90
   grados» → «gira el pdf»). Si un dato es justamente lo que indica la herramienta («pon la foto en blanco y
   negro»), gana la búsqueda con el dato cuando saca al menos 1,5 veces el puntaje.
3. Se queda con las opciones que esa herramienta acepta (`TOOL_OPTIONS`); las demás se informan en `dropped`.

La contraseña nunca se toma del chat. Pruebas: 50 pedidos en español y 50 en inglés (49 y 49 entendidos) y 20
en cada uno de los otros 10 idiomas (`tests/unit/features/assistant/parser*.ts`).

## Tarjeta «Hacer / Cambiar» (W-151.5)

Cuando un pedido trae opciones para una herramienta que ya sabe recibirlas, el panel muestra una tarjeta con
la herramienta y sus opciones («Tamaño máximo: 2 MB») en vez de la respuesta de texto:

- **Hacer** deja las opciones con `setToolOptions` (`src/shared/files/toolOptions.ts`) y abre la herramienta.
  Si ya está abierta en esa página, le llegan por un evento y el archivo elegido sigue ahí.
- **Cambiar** abre la herramienta sin opciones, para elegirlas a mano.

Las opciones nunca van en la URL (no quedan en el historial): se guardan en `sessionStorage` por 60 segundos,
se toman una sola vez y nunca incluyen la contraseña. Cada herramienta las aplica con `useAssistantOptions`;
las que ya lo hacen están en `TOOLS_RECEIVING_OPTIONS`, y el asistente no promete opciones a las demás.

## Contexto de la pantalla (W-151.6)

`src/shared/files/screenContext.ts` recuerda, para la pantalla actual y solo en la memoria de la pestaña, los
archivos elegidos (nombre, tipo y tamaño, nunca el contenido) y el último error mostrado (vale 10 minutos).
`DropZone` informa los archivos (y los rechazados por vacíos o dañados) y `errorMessage` el error ya
clasificado: contraseña → respuesta `pdf-protegido` (Desbloquear PDF), dañado o vacío → `pdf-danado` (Reparar
PDF), otro → `contacto`.

El panel lo usa al abrirse («Vi que salió este aviso: «…». Esto lo resuelve:» + la respuesta y su botón) y cuando
la persona pregunta por el problema («¿por qué no me deja?», «no funciona»: lista `why` del léxico de cada
idioma) o el buscador no encuentra respuesta. Nada de esto se guarda ni se envía, tampoco a la analítica.

## Siguiente paso sugerido (W-151.7)

Se apoya en «¿Y ahora?» (W-110), que ya sugiere herramientas debajo de cada resultado. `NextSteps` le avisa al
contexto de la pantalla que hay un resultado a la vista y le pasa cómo abrir cada siguiente herramienta con ese
archivo (el archivo no se copia: es la misma acción de W-110). Al abrir el asistente aparece «Lo que suele venir
después:» con esos botones; si hubo un error reciente, primero se explica el error. Sin ventanas emergentes:
solo dentro del panel. Se apaga en Ajustes → «Sugerencias del asistente».

## Varios pasos (W-151.8)

«Une estos pdf y luego gíralos 90 grados»: el analizador devuelve un encadenado y la tarjeta muestra el plan
numerado, con las opciones de cada paso. Se confirma una sola vez con «Hacer». `src/shared/files/assistantChain.ts`
guarda el plan en `sessionStorage` (30 minutos, sin contraseñas ni URL). Al terminar cada paso, «¿Y ahora?» muestra
«Plan del asistente: paso 1 de 2 listo. Sigue: Rotar páginas.» con **Continuar**, que abre el siguiente paso con el
resultado ya cargado y sus opciones puestas; no avanza solo. Si un paso falla, el plan se detiene y el asistente lo
dice al explicar el error.

