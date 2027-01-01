# Publicidad en la web (W-90)

> **Estado (2026-11-20): ACTIVADA.** IDs en `adsConfig.ts`, CSP abierta (incluye `trusted-types … goog#html 'allow-duplicates'` y `style-src 'unsafe-inline'`, que AdSense necesita: probado con las cabeceras de producción sin violaciones), aviso "Privacidad y cookies" que vuelve a preguntar a quien decidió antes de los anuncios (`ds-consent-scope`), política de privacidad actualizada y E2E en `tests/e2e/anuncios.spec.ts`. Los anuncios aparecen cuando AdSense marque el sitio como "Listo". Lo de abajo queda como referencia.

> **Cambio (2026-12-30): anuncios solo en las guías.** AdSense volvió a rechazar el sitio el 2026-12-12, ya con la app web sin anuncios. Las páginas de herramientas (mediana de 179 palabras propias en español) y `/herramientas` (una lista de enlaces) son lo más cercano a «contenido de poco valor» ([política](https://support.google.com/publisherpolicies/answer/11112688?hl=es)). Para volver a encenderlas, pon su ID en `AD_SLOTS` (está en el comentario) y actualiza la política de privacidad y las pruebas.

## Cómo se activó

La base ya está en el código y está **apagada**. Mientras `AD_SLOTS` (en
`src/shared/platform/adsConfig.ts`) esté vacío:

- no se descarga nada de Google,
- no se reserva espacio en ninguna página,
- el aviso de cookies sigue hablando solo de analítica,
- la CSP no se abre a AdSense (una prueba lo exige).

## Qué hace cuando se activa

| Lugar | Dónde exactamente | Bloque en AdSense |
|---|---|---|
| Páginas de herramientas (`/unir-pdf`, `/en/merge-pdf`…) | **Apagado desde el 2026-12-30.** Iba antes de las preguntas frecuentes | Herramienta – entre pasos y preguntas (2392088871) |
| `/herramientas` | **Apagado desde el 2026-12-30.** Iba después de la tercera categoría | Herramientas – entre categorías (5485156078) |
| Guías (`/guias/<guía>`, `/en/guides/<guide>`…) | Antes de las preguntas frecuentes (el índice de guías no lleva) | Usa el bloque de herramientas hasta crear uno propio |

La **app web** (`/app/`) ya no lleva anuncios desde el 2026-11-28: AdSense rechazó el sitio por «infracciones de las políticas» y sus pantallas son la herramienta sin contenido del editor (política «Valor del inventario»). El bloque «App web – pie de pantalla» queda sin usar.

En la portada y en la política de privacidad nunca hay anuncios.

Reglas del espacio:
- Lleva la etiqueta visible "Publicidad" en los 12 idiomas.
- Reserva 100 px de alto para que la página no salte.
- Se pide solo cuando está a punto de entrar en pantalla.
- Si AdSense no tiene anuncio, el espacio desaparece.
- Si la persona retira el consentimiento, los espacios se quitan.

**Consentimiento:** los anuncios solo cargan si la persona pulsa "Aceptar" en el aviso. Con anuncios activos, el aviso se titula "Privacidad y cookies" y menciona AdSense. Si pulsa "Rechazar", no se carga nada de Google.

## Pasos para activarla (cuando AdSense apruebe el sitio)

1. **AdSense → Anuncios → Por bloque de anuncios → Display**: crea los 3 bloques adaptables con los nombres de la tabla y copia el `data-ad-slot` de cada uno (10 dígitos).
2. **AdSense → Privacidad y mensajes**: activa el mensaje de RGPD para el EEE, el Reino Unido y Suiza (CMP certificado de Google). Es obligatorio para mostrar anuncios allí.
3. **`adsConfig.ts`**: pon los 3 IDs en `AD_SLOTS`.
4. **`firebase.json` (CSP)**: agrega estos orígenes. La prueba `ads.test.ts` falla si los anuncios están activos y la CSP no está abierta.
   - `script-src`: `https://pagead2.googlesyndication.com https://*.adtrafficquality.google https://tpc.googlesyndication.com`
   - `frame-src` (directiva nueva): `https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com https://*.adtrafficquality.google`
   - `img-src`: `https://pagead2.googlesyndication.com https://tpc.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google https://www.google.com`
   - `connect-src`: `https://pagead2.googlesyndication.com https://*.adtrafficquality.google https://*.doubleclick.net https://www.google.com`
5. **Trusted Types y estilos**: el script de AdSense crea sus propias políticas de Trusted Types e inserta estilos en línea. Antes de fusionar, pruébalo en un canal de vista previa de Firebase (`firebase hosting:channel:deploy anuncios`) y revisa la consola. Si hay bloqueos, agrega a `trusted-types` las políticas que el navegador reporte (con `'allow-duplicates'`) y, solo si hace falta, `'unsafe-inline'` en `style-src`.
6. **Política de privacidad** (`site/privacidad.html`, sección del sitio web, y `legal/` de la app si aplica): agrega el texto de abajo y actualiza la fecha.
7. **Revisión E2E general** y PR.

### Texto para la política de privacidad (borrador)

> **Publicidad (Google AdSense).** Solo las guías muestran anuncios de Google AdSense, que mantienen DocuSmart gratis. Solo se cargan si aceptas en el aviso de cookies. En el Espacio Económico Europeo, el Reino Unido y Suiza, Google te pedirá además tu consentimiento con su propio mensaje. Google y sus socios pueden usar cookies e identificadores para mostrar y medir anuncios, según su política: https://policies.google.com/technologies/ads. Puedes cambiar tu decisión en cualquier momento desde "Preferencias de analítica" o configurar los anuncios personalizados en https://adssettings.google.com. **Tus archivos nunca salen de tu navegador:** ni Google ni DocuSmart ven los documentos que procesas.
