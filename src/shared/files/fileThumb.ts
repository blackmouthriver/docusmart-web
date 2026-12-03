/**
 * Miniatura pequeña de un archivo para su fila en la lista (W-163.1): la primera página de un PDF, la imagen
 * misma o el primer cuadro de un video. Todo se dibuja en el dispositivo; nada sale de él.
 *
 * - Se dibujan de a una (una cola), para no trabar la pantalla con 50 archivos.
 * - Cada archivo se dibuja una sola vez: si la fila se mueve o se vuelve a mostrar, se reutiliza.
 * - Si no se puede (audio, ZIP, PDF dañado o con contraseña, HEIC que el navegador no abre), da null y la
 *   fila deja el ícono de siempre.
 */
import { kindOf } from './files'
import { drawThumb, type ThumbKind } from './thumbDraw'

const cache = new WeakMap<File, Promise<string | null>>()
let queue: Promise<unknown> = Promise.resolve()

/** Qué clase de miniatura se puede intentar para este archivo, o null si ninguna. */
export function thumbKind(file: File): ThumbKind | null {
  const k = kindOf(file)
  if (k === 'pdf') return 'pdf'
  if (k === 'image') return 'image'
  if (file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v|ogv)$/i.test(file.name)) return 'video'
  return null
}

/** URL (blob:) de la miniatura, o null. Se calcula una vez por archivo y en orden. */
export function fileThumb(file: File, drawer: (file: File, kind: ThumbKind) => Promise<string | null> = drawThumb): Promise<string | null> {
  const known = cache.get(file)
  if (known) return known
  const kind = thumbKind(file)
  const job: Promise<string | null> = kind
    ? queue.then(() => drawer(file, kind)).catch(() => null)
    : Promise.resolve(null)
  queue = job.catch(() => null)
  cache.set(file, job)
  return job
}
