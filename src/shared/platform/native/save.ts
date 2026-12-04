/**
 * Guardar un resultado con la misma interfaz en la web y en la app (W-149.6, base de W-149.7).
 *
 * - Web: la descarga de siempre (`download`, con `<a download>`).
 * - App: `<a download>` no funciona en WKWebView. Se escribe el archivo en la carpeta temporal de la app con
 *   el plugin Filesystem y se abre la hoja de compartir del sistema con Share («Guardar en Archivos», AirDrop,
 *   WhatsApp, correo). Si falta algún plugin, se vuelve a la descarga web.
 *
 * Los filtros de tipo y nombre son los mismos de la web (`safeMimeType`, `safeFilename`).
 */
import { download, safeFilename, safeMimeType } from '../../files/files'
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

type Deps = {
  filesystem?: FilesystemPlugin | null
  share?: SharePlugin | null
  webDownload?: typeof download
}

/** Guarda `data` como `filename`: descarga en la web, hoja de compartir en la app. */
export async function saveFile(data: Blob | Uint8Array, filename: string, type = 'application/octet-stream', deps: Deps = {}): Promise<SaveResult> {
  const filesystem = deps.filesystem === undefined ? nativePlugin<FilesystemPlugin>('Filesystem') : deps.filesystem
  const share = deps.share === undefined ? nativePlugin<SharePlugin>('Share') : deps.share
  const webDownload = deps.webDownload ?? download
  if (!filesystem || !share) {
    webDownload(data, filename, type)
    return 'downloaded'
  }
  const name = safeFilename(filename)
  const blob = data instanceof Blob ? data : new Blob([data as BlobPart], { type: safeMimeType(type) })
  const { uri } = await filesystem.writeFile({ path: name, data: await toBase64(blob), directory: 'CACHE' })
  try {
    await share.share({ title: name, files: [uri] })
    return 'shared'
  } catch (e) {
    // Cerrar la hoja de compartir sin elegir nada no es un error para el usuario.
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
