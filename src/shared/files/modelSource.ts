/**
 * De dónde se descargan los modelos de IA (W-159). El plan gratuito de Firebase tiene 10 GB de descargas al
 * mes y los modelos son lo más pesado del sitio, así que se publican también en Cloudflare Pages, que no cobra
 * ni limita las descargas (docs/MODELOS_IA.md).
 *
 *  - MODELS_ORIGIN: el sitio de Cloudflare Pages. Solo se usa cuando la página está en docusmart.online (su CORS
 *    solo acepta ese origen): en local, en las pruebas y dentro de la app de iPhone se usa la copia propia.
 *  - Si la descarga desde allí falla (red, CORS, error HTTP o corte a mitad), se intenta la copia del propio
 *    sitio (`/models/...`), que se sigue publicando en Firebase.
 *  - La caché del navegador usa siempre la ruta propia como clave, así que cambiar de servidor no obliga a
 *    descargar de nuevo. Y quien llama verifica el SHA-256 del modelo entero: un servidor externo no puede
 *    colar un modelo distinto.
 */
export const MODELS_ORIGIN = 'https://docusmart-modelos.pages.dev'
const SITE_ORIGIN = 'https://docusmart.online'

/** El servidor externo de modelos que corresponde a esta página, o '' si hay que usar la copia propia. */
export function activeModelsOrigin(loc: Pick<Location, 'origin'> | undefined = globalThis.location): string {
  return loc?.origin === SITE_ORIGIN ? MODELS_ORIGIN : ''
}

/** Direcciones a probar en orden para un archivo del modelo (`path` empieza con `/models/`). */
export function modelUrls(path: string, origin: string = activeModelsOrigin()): string[] {
  return origin ? [origin.replace(/\/+$/, '') + path, path] : [path]
}

/** Une los trozos en un solo arreglo. */
export function concatBytes(parts: Uint8Array[]): Uint8Array {
  if (parts.length === 1) return parts[0]
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0))
  let at = 0
  for (const p of parts) {
    out.set(p, at)
    at += p.length
  }
  return out
}

async function readAll(res: Response, onBytes: (n: number) => void): Promise<Uint8Array> {
  if (!res.body) {
    const buf = new Uint8Array(await res.arrayBuffer())
    onBytes(buf.length)
    return buf
  }
  const reader = res.body.getReader()
  const chunks: Uint8Array[] = []
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    chunks.push(value)
    onBytes(value.length)
  }
  return concatBytes(chunks)
}

/**
 * Descarga un archivo del modelo, avisando cada trozo con `onBytes`. Si un intento falla a mitad, descuenta lo
 * que ya había avisado (`onBytes` negativo) antes de pasar a la copia siguiente, para que el progreso no se
 * pase del total.
 */
export async function fetchModelFile(
  path: string,
  onBytes: (n: number) => void,
  origin: string = activeModelsOrigin(),
  fetchImpl: typeof fetch = fetch,
  /** Solo desde este origen, sin respaldo (el modelo de «Más precisa», W-158, no está en docusmart.online). */
  onlyFrom?: string,
): Promise<Uint8Array> {
  let lastError: unknown = new Error('Sin direcciones')
  const urls = onlyFrom ? [onlyFrom.replace(/\/+$/, '') + path] : modelUrls(path, origin)
  for (const url of urls) {
    let counted = 0
    try {
      const external = !url.startsWith('/')
      const res = await fetchImpl(url, external ? { mode: 'cors', credentials: 'omit' } : undefined)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return await readAll(res, (n) => {
        counted += n
        onBytes(n)
      })
    } catch (e) {
      if (counted) onBytes(-counted)
      lastError = e
    }
  }
  throw lastError
}

/**
 * Borra de la caché los archivos viejos de un modelo (por ejemplo, las partes `.v1` cuando ya se usan las
 * `.v2`), para no dejar ocupado el espacio del navegador. `base` es la carpeta (`/models/isnet/`) y `keep`, los
 * nombres que siguen en uso.
 */
export async function pruneModelCache(cache: Pick<Cache, 'keys' | 'delete'> | null, base: string, keep: readonly string[]): Promise<number> {
  if (!cache) return 0
  let removed = 0
  try {
    for (const req of await cache.keys()) {
      const path = new URL(req.url, 'https://docusmart.online').pathname
      if (path.startsWith(base) && !keep.includes(path.slice(base.length))) {
        if (await cache.delete(req)) removed++
      }
    }
  } catch {
    /* la limpieza es opcional */
  }
  return removed
}
