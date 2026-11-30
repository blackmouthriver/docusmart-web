# Auditoría W-154 · Interfaz gráfica y experiencia de usuario

Fecha: 2026-11-28. Alcance: portada, `/herramientas`, una página de herramienta, `/guias`, una guía,
política de privacidad y la app web (`/app/`: inicio, todas las herramientas, una categoría, Unir PDF,
Convertidor, Quitar fondo, Comprimir video, Hoja de vida, Códigos QR y Modo Estudio), en español y
alemán (idioma largo).

## 1. Método

- **Recorrido automático**: `node scripts/auditoria-ui.mjs <carpeta>` (después de `npm run build`)
  abre 18 pantallas en **escritorio (1280 px), tableta (768 px) y celular (375 px)**, en **tema claro y
  oscuro** (108 capturas de página completa), y mide lo que axe no cubre: desborde horizontal,
  elementos que se salen por la derecha, objetivos táctiles de menos de 44 × 44 px en el celular,
  texto cortado y palabras partidas a la mitad. Las capturas no se suben al repositorio: se generan
  cuando se necesitan.
- **Accesibilidad (contraste, nombres, roles)**: ya la revisa axe (WCAG 2.2 AA) en cada PR
  (`tests/e2e/accesibilidad.spec.ts`) y está en verde; no se repite aquí.
- **Revisión visual** de las capturas, pantalla por pantalla, y comparación de los textos y conteos
  entre el sitio público y la app.

## 2. Lo que está bien

- Ninguna pantalla se desborda de lado en ningún ancho ni tema; no quedan palabras partidas.
- El tema oscuro es coherente en todo el sitio (fondos, tarjetas, bordes y botones).
- Las páginas públicas (herramienta, guías) tienen buena jerarquía: migas, título, pasos, preguntas y
  enlaces relacionados.
- Las herramientas avisan bien los estados (botón deshabilitado con el motivo, «Selecciona al menos
  2 PDFs»; aviso de descarga del modelo de IA con su tamaño; privacidad en cada pantalla).

## 3. Hallazgos priorizados

**Alta**: confunde o contradice. **Media**: se ve mal o cuesta usar. **Baja**: pulido.

| # | Prioridad | Dónde | Hallazgo | Propuesta |
|---|---|---|---|---|
| a | — | App, vista de categoría | Las tarjetas quedaban pegadas a la búsqueda | ✅ Corregido (PR #251) |
| b | — | App, barra lateral | «Crear documentos» dejaba la «s» sola en otro renglón | ✅ Corregido (PR #253) |
| c | — | App, encabezado | La marca salía «Docu Smart» | ✅ Corregido (PR #253) |
| d | — | Contador de palabras | «1 veces» y palabras vacías entre las más repetidas | ✅ Corregido (PR #253) |
| e | ✅ Alta (PR #256) | Sitio público vs. app | **Los conteos no coinciden**: la portada y `/herramientas` dicen «66 herramientas», la app «71». Por categoría también: Convertir 20 vs. 21 (y la portada dice «17 formas de convertir»), Imagen 17 vs. 19, Audio y video 5 vs. 8, Seguridad 5 vs. 6, Crear documentos 2 vs. 3, Archivos 2 vs. 3, Texto 4 vs. 5 | La diferencia son 5 herramientas de la app **sin página pública**: Girar video, Video a GIF, Unir videos, Renombrar archivos e Imagen a BMP. Crearles su página (también suma SEO) y sacar todos los conteos de una sola fuente |
| f | ✅ Alta (PR #256) | App, inicio («Solo en la app») | Dice que **PowerPoint a PDF** solo está en Android, pero ya existe en la web | Actualizar el texto en los 12 idiomas (dejar carpeta segura con PIN y agenda) |
| g | ✅ Alta (PR #256) | App en el celular, cada herramienta | El encabezado azul grande (marca, título de la sección, descripción y sello) ocupa ~250 px y debajo se repite el título de la herramienta: la herramienta queda a media pantalla | Encabezado compacto dentro de una herramienta (una línea con «volver» y el nombre); el grande solo en inicio y categorías |
| h | ✅ Media (PR #261) | Nombres | La misma herramienta se llama distinto según dónde: «Unir PDF» / «Unir PDFs», «Ordenar páginas PDF» / «Reordenar páginas», «Rotar PDF» / «Rotar páginas», «Imagen a PDF» / «Img → PDF», «PDF a JPG» / «PDF → Imagen» | Un nombre por herramienta en la app, el sitio y el asistente (el corto solo si no cabe) |
| i | ✅ Media (PR #261) | Listas de herramientas | Se ordenan por abecedario: **Unir PDF**, la más usada, sale de última en Organizar (también en la barra lateral) | Ordenar por uso dentro de cada categoría, o fijar las 2 o 3 más usadas arriba |
| j | ✅ Media (PR #257) | Celular, controles | Objetivos táctiles de 35–36 px: botones de opciones (Fondo, Tamaño máximo, Plantilla, tipo de QR), «Volver a…», el botón de idioma (64 × 36) y el índice de la política (30 px). WCAG AA pide 24 px, pero Android/Apple recomiendan 44–48 | Subir a 44 px de alto en el celular (`.segmented button`, `.back`, `.hero-settings`, `.qr-kind`, índice de privacidad) |
| k | ✅ Media (PR #257) | Celular, botón del asistente | El botón flotante tapa parte de las tarjetas y opciones de la derecha (p. ej. «Color» en Quitar fondo, «Recortar PDF») justo encima de la barra inferior | Margen inferior en el contenido igual a la altura del botón, o que se encoja al desplazar |
| l | ✅ Media (PR #257) | Celular, opciones en grupo | Los grupos de opciones se parten mal: «Con foto» solo en otro renglón (Plantilla), Tamaño máximo en dos filas desparejas | En el celular, que el grupo se desplace de lado o pase a una lista desplegable cuando no cabe |
| m | ✅ Media (PR #262: «Descargar» también en la portada móvil) | Encabezados públicos | La portada en el celular usa menú (☰) y las demás páginas un botón «Descargar app»: dos encabezados distintos | Un mismo encabezado en todas, con menú y llamada a la acción |
| n | ❌ Descartado: medido en 1280 px, la herramienta usa 961 de 1040 px; el hallazgo salió de leer mal una captura reducida | App en escritorio, herramientas | La herramienta ocupa una columna angosta (~470 px) con mucho espacio vacío a los lados (p. ej. Unir PDF) | Ancho de contenido mayor en escritorio (~760 px) o vista previa al lado |
| o | ✅ Media (PR #262) | Convertidor en el celular | Más de 20 tarjetas grandes en una sola columna: hay que desplazarse mucho | Tarjetas compactas en dos columnas o agrupadas (Imagen, PDF, Office y datos) con salto rápido |
| p | ✅ Baja (PR #262: «Volver» en Hoja de vida y Cuenta de cobro) | Hoja de vida | Es la única herramienta sin «Volver» ni título debajo del encabezado; los botones de crear quedan al final de un formulario muy largo | Agregar «Volver» y una barra fija con «Crear PDF» / «Crear Word» (y vista previa al lado en escritorio) |
| q | Baja | Portada | Mezcla mensajes de la app Android en la web («3 días de Premium gratis», «no salen de tu teléfono») | Corregido: portada de la web y la app (W-155) y últimas frases que hablaban solo del teléfono |
| r | Baja | Pie de página | En la app: enlaces diminutos (privacidad, redes, analítica); en las páginas estáticas solo «DocuSmart — com.docsmart · docusmart.online» | Corregido: pie común (W-157) y pie de la app con Términos y Contacto, enlaces de 44 px y letra más grande |

## 4. Orden propuesto

Avance: e, f y g corregidos en el PR #256; j, k y l en el PR #257; h e i en el PR #261; m, o y p en el PR #262; n descartado. Quedan q y r (portada y pie: W-155 y W-157).


1. **e, f** (conteos, páginas de las 5 herramientas que faltan y el texto de «Solo en la app»): son
   contradicciones que la persona ve.
2. **g, j, k, l** (celular): la app nació para el celular y gran parte de las visitas llegan desde ahí.
3. **h, i** (nombres y orden), con el asistente y las guías.
4. **m, n, o, p** y lo de portada y pie en W-155 y W-157.
