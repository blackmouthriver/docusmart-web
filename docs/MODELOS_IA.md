# Modelos de IA y el tope de descargas de Firebase (W-159)

El sitio está en el plan gratuito de Firebase Hosting (Spark): **10 GB de descargas al mes**. Si se pasa,
el sitio se apaga hasta el mes siguiente. Casi todo ese peso lo ponen los modelos de IA, que se descargan
una vez por persona y por navegador.

## Medición (2026-12-03)

Lo que viaja por la red, medido en producción con `HEAD` y `Accept-Encoding: br, gzip`. Firebase
comprime con brotli también los `.bin` de los modelos.

| Herramienta (primer uso) | Archivos | En disco | Por la red |
|---|---|---|---|
| Quitar fondo | `models/isnet/*.part0/1.bin` + `ort/ort-wasm-simd-threaded.wasm` | 97,8 MB | **75,7 MB** |
| Audio a texto | `models/whisper-base/*` (encoder, decoder en 2 partes, tokens) + ORT | 85,2 MB | **46,9 MB** |
| Audio a texto con «quién habla» | lo anterior + `models/diarization/*` | 97,3 MB | **56,1 MB** |
| OCR (por idioma) | núcleo de Tesseract + `ocr/lang/<idioma>.traineddata.gz` | 4,3–6,5 MB | **1,7–3,9 MB** |
| Smarthy (clasificador, por idioma) | `assistant/model/<idioma>.json` | 0,4–0,5 MB | menos de 0,2 MB |
| Resto (qpdf, 7z, HEIC, AVIF, fuentes de PDF) | — | 0,5–3,8 MB c/u | 0,2–1,6 MB c/u |

- Quitar fondo y Audio a texto guardan el modelo en la Cache Storage del navegador
  (`backgroundModel.ts`, `modelCache.ts`): la misma persona no lo vuelve a bajar. Lo demás queda en la
  caché HTTP una hora (`max-age=3600`) y después se revalida con `ETag` (respuesta 304, casi sin peso).
- Uso real en noviembre de 2026: **1,29 GB** (13 % del tope), con 54 usuarios activos al mes.

**Cuánto aguanta el tope**, si solo contara el primer uso de cada herramienta (con lo demás del
sitio, menos):

| Primeros usos en un mes | Descargas |
|---|---|
| 100 de Quitar fondo + 100 de Audio a texto | 12,3 GB (se pasa) |
| 60 + 60 | 7,4 GB |
| 40 + 40 | 4,9 GB |

Con unos **50 primeros usos al mes de cada una** se llega a 6 GB, el umbral que pone el backlog. Una
campaña que traiga cientos de visitantes nuevos a esas herramientas apagaría el sitio.

## Plan: los modelos en Cloudflare Pages

> **Whisper small, «Más precisa» (W-158, 2026-12-09):** 238 MB, solo en Cloudflare Pages (`/models/whisper-small/`, 5 + 8
> partes `.v1.partN.bin`). No está en el repositorio ni en Firebase: el job `modelos` lo baja de
> `onnx-community/whisper-small` fijado a la revisión `36050c4`, comprueba el SHA-256 y lo parte con `split -b 20971520`.
> La casilla solo aparece en docusmart.online y fuera de la app de iPhone; si Cloudflare falla, no hay respaldo
> (aviso `stt.err.model`). Usa los tokens del modelo base (mismo vocabulario). Medir con
> `SMALL_DIR=<carpeta> AUDIO_DIR=<carpeta> npx vitest run --config tests/calidad-audio/vitest.config.ts`.
>
> **Activado (2026-12-09):** el CI publicó los modelos en `https://docusmart-modelos.pages.dev` (proyecto
> `docusmart-modelos`, en el panel: Workers & Pages → docusmart-modelos → Deployments). Las 6 huellas SHA-256 coinciden con
> las de Firebase y el CORS solo acepta docusmart.online. `MODELS_ORIGIN` apunta allí, pero solo se usa cuando la
> página está en docusmart.online; la CSP lo suma a `connect-src` y la política de privacidad lo explica (texto
> aprobado por el usuario en los 12 idiomas).
>
> **Estado (2026-12-08):** el usuario eligió Cloudflare Pages. Hechos los pasos 2 y 3 y preparado el 4:
> - Quitar fondo va en 5 partes y el decodificador de Whisper en 3, todas de menos de 20 MiB (`.v2.partN.bin`).
>   El encoder de Whisper (22,1 MiB) y los de «quién habla» ya cabían y no cambian. Las partes `.v1` se borran
>   de la caché del navegador al cargar las nuevas (`pruneModelCache`).
> - El job `modelos` del CI publica `public/models` en el proyecto `docusmart-modelos` de Pages en cada push a
>   `preproduccion` o `main`, con el `_headers` de abajo. Sin los secretos `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`, solo avisa.
> - `src/shared/files/modelSource.ts`: `MODELS_ORIGIN` vacío (todo sigue saliendo de Firebase). Al ponerle
>   `https://docusmart-modelos.pages.dev`, la app baja de allí y, si falla, de la copia de Firebase. La caché usa
>   la ruta propia como clave y el SHA-256 se sigue verificando.
> - ORT (`/ort/`, 11,4 MiB) se queda en Firebase: es pequeño, y moverlo obligaría a abrir `script-src` además de
>   `connect-src`.
> - Falta: la cuenta y los secretos (👤), comprobar el primer despliegue, poner `MODELS_ORIGIN` y el origen en
>   `connect-src` de la CSP, y el texto de privacidad (👤 lo revisa).

Cloudflare Pages en el plan gratuito sirve archivos estáticos **sin cobrar ni limitar las descargas**
(las peticiones a recursos estáticos son gratis e ilimitadas). Límites que importan: **25 MiB por
archivo** y 20 000 archivos por sitio
([límites](https://developers.cloudflare.com/pages/platform/limits/),
[precios](https://developers.cloudflare.com/pages/functions/pricing/), revisados el 2026-12-03).

1. **Cuenta (👤):** crear la cuenta gratis de Cloudflare y un proyecto de Pages, por ejemplo
   `docusmart-modelos`. Sin tarjeta. Opcional: el subdominio `modelos.docusmart.online` con un CNAME en
   Hostinger (sin mover el dominio). Si no, sirve la dirección `*.pages.dev`.
2. **Partir los modelos en trozos de 20 MiB (🤖):** hoy las partes de Quitar fondo pesan 43,2 MiB y
   las del decodificador de Whisper 25,6 MiB, más que el límite. El código ya junta N partes y comprueba
   el SHA-256 del modelo entero (`MODEL.parts` y `MODEL.sha256`), así que solo cambia la lista. Los
   nombres nuevos (`.v2.partN.bin`) obligan a una descarga nueva **una sola vez** por persona que ya lo
   tenía: conviene hacerlo junto con el cambio de servidor.
3. **Publicar (🤖):** un job del CI sube `models/` y `ort/` a Pages con `wrangler pages deploy`. Hace
   falta un token de Cloudflare como secreto del repositorio, que pone el usuario (👤). Con un
   archivo `_headers`:
   `Access-Control-Allow-Origin: https://docusmart.online`, `Cross-Origin-Resource-Policy: cross-origin`
   y `Cache-Control: public, max-age=31536000, immutable` (los nombres llevan versión).
4. **Apuntar la app (🤖):** `MODEL.base` de Quitar fondo y Audio a texto (y `wasmPaths` de ORT) pasan a la
   dirección nueva, y la CSP suma ese origen en `connect-src` (y en `script-src` para el `.wasm` de
   ORT). **Respaldo:** si la descarga desde Cloudflare falla, se intenta la copia de Firebase, que se
   queda donde está.
5. **Privacidad (👤 revisa el texto):** la política dice hoy que todo se sirve desde el propio sitio.
   Hay que agregar que los modelos de IA se descargan desde Cloudflare (solo el archivo del modelo; las
   fotos y los audios siguen sin salir del dispositivo), en los 12 idiomas.
6. **Medir otra vez:** en la consola de Firebase, las descargas del mes siguiente deberían bajar a una
   fracción. Lo que quede es la página y los archivos pequeños.

**Cuándo hacerlo:** antes de cualquier campaña que lleve gente a Quitar fondo o Audio a texto, o en
cuanto las descargas del mes pasen de 6 GB. Mientras tanto, revisar el uso en la consola de Firebase
(Hosting → Uso) una vez al mes, por ejemplo junto con la revisión de Smarthy (W-151.13).
