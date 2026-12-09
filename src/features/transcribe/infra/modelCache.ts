// Descarga de modelos de "Audio a texto" (W-133, W-147.4) desde docusmart.online (o Cloudflare Pages, W-159), con progreso; se
// guardan en el navegador (Cache Storage) para no volver a bajarlos. Excluido de la cobertura.
import { MODELS_ORIGIN, concatBytes, fetchModelFile } from '../../../shared/files/modelSource'

const CACHE = 'ds-models-v1'

export async function openModelCache(): Promise<Cache | null> {
  try {
    return await caches.open(CACHE)
  } catch {
    return null
  }
}

/** ¿Están todos estos archivos guardados en este navegador? */
export async function allCached(urls: readonly string[]): Promise<boolean> {
  const cache = await openModelCache()
  if (!cache) return false
  const hits = await Promise.all(urls.map((u) => cache.match(u)))
  return hits.every(Boolean)
}

export const joinBytes = concatBytes

/**
 * Un archivo del modelo: de la caché si ya está; si no, se descarga (avisando cada trozo con
 * `onBytes`) y se guarda. Con `onlyExternal`, solo desde Cloudflare Pages, sin respaldo en docusmart.online (W-158).
 */
export async function fetchCached(cache: Cache | null, url: string, size: number, onBytes: (n: number) => void, onlyExternal = false): Promise<Uint8Array> {
  const hit = await cache?.match(url)
  if (hit) {
    onBytes(size)
    return new Uint8Array(await hit.arrayBuffer())
  }
  const bytes = await fetchModelFile(url, onBytes, undefined, fetch, onlyExternal ? MODELS_ORIGIN : undefined)
  await cache?.put(url, new Response(bytes as Uint8Array<ArrayBuffer>, { headers: { 'Content-Type': 'application/octet-stream' } })).catch(() => undefined)
  return bytes
}
