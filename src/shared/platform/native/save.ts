/**
 * Guardar un resultado con la misma interfaz en la web y en la app (W-149.6/W-149.7).
 *
 * - Web: la descarga de siempre (`download`, con `<a download>`).
 * - App: archivo en la carpeta temporal y hoja de compartir del sistema (`saveNative`). Si falta algún
 *   plugin, se vuelve a la descarga web.
 *
 * Los filtros de tipo y nombre son los mismos de la web (`safeMimeType`, `safeFilename`).
 */
import { download, safeFilename, safeMimeType } from '../../files/files'
import { saveNative, type NativeDeps, type SaveResult } from './nativeSave'

type Deps = NativeDeps & { webDownload?: (data: Blob | Uint8Array, filename: string, type?: string) => void }

/** Guarda `data` como `filename`: descarga en la web, hoja de compartir en la app. */
export async function saveFile(data: Blob | Uint8Array, filename: string, type = 'application/octet-stream', deps: Deps = {}): Promise<SaveResult> {
  const blob = data instanceof Blob ? data : new Blob([data as BlobPart], { type: safeMimeType(type) })
  const native = await saveNative(blob, safeFilename(filename), deps)
  if (native) return native
  ;(deps.webDownload ?? download)(data, filename, type)
  return 'downloaded'
}
