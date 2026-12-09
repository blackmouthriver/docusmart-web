// Descarga del modelo de "Audio a texto" (W-133): ~77 MB la primera vez, con progreso; se guarda en el navegador
// (Cache Storage) y se verifica su SHA-256, como el de Quitar fondo. Con «Más precisa» (W-158) se usa Whisper small
// (~238 MB), que solo está en Cloudflare Pages: sin respaldo en docusmart.online. Excluido de la cobertura como los
// demás adaptadores de red y navegador.
import { WHISPER_MODEL, whisperModel, type WhisperModel, type WhisperVariant } from '../core/whisper'
import { hashBytes } from '../../integrity/core/hash'
import { allCached, fetchCached, joinBytes, openModelCache } from './modelCache'
import { pruneModelCache } from '../../../shared/files/modelSource'

type Part = { file: string; bytes: number }
type ModelFile = { url: string; bytes: number }

const files = (m: WhisperModel): { encoder: ModelFile[]; decoder: ModelFile[]; tokens: ModelFile } => ({
  encoder: m.encoder.parts.map((p: Part) => ({ url: m.base + p.file, bytes: p.bytes })),
  decoder: m.decoder.parts.map((p: Part) => ({ url: m.base + p.file, bytes: p.bytes })),
  // Los tokens son los mismos en los dos modelos y viven con el modelo base.
  tokens: { url: WHISPER_MODEL.base + m.tokens.file, bytes: m.tokens.bytes },
})
const allFiles = (m: WhisperModel): ModelFile[] => {
  const f = files(m)
  return [...f.encoder, ...f.decoder, f.tokens]
}

/** ¿El modelo ya está guardado en este navegador? (para avisar o no de la descarga). */
export const isWhisperCached = (variant: WhisperVariant = 'base'): Promise<boolean> => allCached(allFiles(whisperModel(variant)).map((f) => f.url))

export type WhisperFiles = { encoder: Uint8Array; decoder: Uint8Array; vocab: string[]; layers: number; heads: number }

/** Los archivos del modelo, verificados. `onProgress` recibe de 0 a 1 mientras descarga. */
export async function loadWhisper(onProgress: (fraction: number) => void, variant: WhisperVariant = 'base'): Promise<WhisperFiles> {
  const m = whisperModel(variant)
  const f = files(m)
  const total = allFiles(m).reduce((n, x) => n + x.bytes, 0)
  // Whisper small no tiene copia en docusmart.online: solo Cloudflare.
  const onlyExternal = variant === 'small'
  const cache = await openModelCache()
  let loaded = 0
  const fetchPart = (p: ModelFile) =>
    fetchCached(
      cache,
      p.url,
      p.bytes,
      (n) => {
        loaded += n
        onProgress(Math.max(0, Math.min(1, loaded / total)))
      },
      onlyExternal && p !== f.tokens,
    )
  const encoder = joinBytes(await Promise.all(f.encoder.map(fetchPart)))
  const decoder = joinBytes(await Promise.all(f.decoder.map(fetchPart)))
  const tokens = await fetchPart(f.tokens)
  const [he, hd, ht] = await Promise.all([hashBytes(encoder, 'SHA-256'), hashBytes(decoder, 'SHA-256'), hashBytes(tokens, 'SHA-256')])
  if (he !== m.encoder.sha256 || hd !== m.decoder.sha256 || ht !== m.tokens.sha256) {
    // Descarga incompleta o dañada: se borra para que la próxima vez se baje de nuevo.
    await Promise.all(allFiles(m).map((x) => cache?.delete(x.url)))
    throw new Error('El modelo descargado está incompleto')
  }
  // Las partes de versiones anteriores ya no sirven: se liberan del navegador.
  await pruneModelCache(cache, m.base, [...m.encoder.parts, ...m.decoder.parts, ...(m.base === WHISPER_MODEL.base ? [m.tokens] : [])].map((p) => p.file))
  return { encoder, decoder, vocab: JSON.parse(new TextDecoder().decode(tokens)) as string[], layers: m.layers, heads: m.heads }
}
