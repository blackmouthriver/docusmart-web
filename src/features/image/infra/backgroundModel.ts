// Descarga del modelo de "Quitar fondo" (W-121): ~90 MB desde docusmart.online (o Cloudflare Pages, W-159) la primera
// vez, con progreso; se guarda en el navegador (Cache Storage) y se verifica su SHA-256.
// Excluido de la cobertura como los demás adaptadores que usan red y APIs del navegador.
import { MODEL, joinParts } from '../core/background'
import { hashBytes } from '../../integrity/core/hash'
import { fetchModelFile, pruneModelCache } from '../../../shared/files/modelSource'

const CACHE = 'ds-models-v1'

async function openCache(): Promise<Cache | null> {
  try {
    return await caches.open(CACHE)
  } catch {
    // Navegación privada o almacenamiento bloqueado: se descarga sin guardar.
    return null
  }
}

/** ¿El modelo ya está guardado en este navegador? (para avisar o no de la descarga). */
export async function isModelCached(): Promise<boolean> {
  const cache = await openCache()
  if (!cache) return false
  const hits = await Promise.all(MODEL.parts.map((p) => cache.match(MODEL.base + p.file)))
  return hits.every(Boolean)
}

/** El modelo completo, verificado. `onProgress` recibe de 0 a 1 mientras descarga. */
export async function loadBackgroundModel(onProgress: (fraction: number) => void): Promise<Uint8Array> {
  const cache = await openCache()
  let loaded = 0
  const parts: Uint8Array[] = []
  for (const part of MODEL.parts) {
    const url = MODEL.base + part.file
    const hit = await cache?.match(url)
    if (hit) {
      parts.push(new Uint8Array(await hit.arrayBuffer()))
      loaded += part.bytes
      onProgress(loaded / MODEL.bytes)
      continue
    }
    const bytes = await fetchModelFile(url, (n) => {
      loaded += n
      onProgress(Math.max(0, Math.min(1, loaded / MODEL.bytes)))
    })
    parts.push(bytes)
    await cache?.put(url, new Response(bytes as Uint8Array<ArrayBuffer>, { headers: { 'Content-Type': 'application/octet-stream' } })).catch(() => undefined)
  }
  const model = joinParts(parts)
  if ((await hashBytes(model, 'SHA-256')) !== MODEL.sha256) {
    // Descarga incompleta o dañada: se borra para que la próxima vez se baje de nuevo.
    await caches.delete(CACHE).catch(() => undefined)
    throw new Error('El modelo descargado está incompleto')
  }
  // Las partes de versiones anteriores ya no sirven: se liberan del navegador.
  await pruneModelCache(cache, MODEL.base, MODEL.parts.map((p) => p.file))
  return model
}
