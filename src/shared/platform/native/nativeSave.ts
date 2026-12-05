/**
 * Guardar o compartir dentro de la app nativa (W-149.7): `<a download>` y la Web Share API no sirven en
 * WKWebView, así que el archivo se escribe en la carpeta temporal de la app (plugin Filesystem) y se abre la
 * hoja de compartir del sistema (plugin Share): «Guardar en Archivos», AirDrop, WhatsApp, correo…
 *
 * No importa nada de `files/` para que `download()` y `shareFile()` puedan usarlo sin dependencias en círculo:
 * quien llama ya pasa el nombre limpio (`safeFilename`) y el contenido con un tipo seguro (`safeMimeType`).
 */
import { nativePlugin } from './platform'

/** Lo que se usa del plugin Filesystem de Capacitor. */
export type FilesystemPlugin = {
  writeFile(opts: { path: string; data: string; directory: 'CACHE' }): Promise<{ uri: string }>
}
/** Lo que se usa del plugin Share de Capacitor. */
export type SharePlugin = {
  share(opts: { title?: string; files: string[] }): Promise<unknown>
}

export type SaveResult = 'downloaded' | 'shared' | 'cancelled'

export type NativeDeps = { filesystem?: FilesystemPlugin | null; share?: SharePlugin | null }

function plugins(deps: NativeDeps) {
  const filesystem = deps.filesystem === undefined ? nativePlugin<FilesystemPlugin>('Filesystem') : deps.filesystem
  const share = deps.share === undefined ? nativePlugin<SharePlugin>('Share') : deps.share
  return filesystem && share ? { filesystem, share } : null
}

/** ¿Están los plugins para guardar y compartir en la app? (false en el navegador). */
export function canSaveNatively(deps: NativeDeps = {}): boolean {
  return plugins(deps) !== null
}

/**
 * Escribe `blob` como `safeName` y abre la hoja de compartir. null si no es la app o faltan plugins (quien
 * llama sigue con la versión web). Cerrar la hoja sin elegir nada da 'cancelled', no un error.
 */
export async function saveNative(blob: Blob, safeName: string, deps: NativeDeps = {}): Promise<SaveResult | null> {
  const p = plugins(deps)
  if (!p) return null
  const { uri } = await p.filesystem.writeFile({ path: safeName, data: await toBase64(blob), directory: 'CACHE' })
  try {
    await p.share.share({ title: safeName, files: [uri] })
    return 'shared'
  } catch (e) {
    if (/cancel/i.test(String((e as { message?: string })?.message ?? e))) return 'cancelled'
    throw e
  }
}

/** Contenido en base64 (lo que pide Filesystem.writeFile), por partes para no agotar la pila con archivos grandes. */
export async function toBase64(blob: Blob): Promise<string> {
  const bytes = new Uint8Array(await blob.arrayBuffer())
  let bin = ''
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(bin)
}
