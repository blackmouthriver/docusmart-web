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

/** Ancho en pixeles de la miniatura: el doble de los 38 px de la fila, para pantallas nítidas. */
export const THUMB_PX = 76
const VIDEO_TIMEOUT_MS = 5000

const cache = new WeakMap<File, Promise<string | null>>()
let queue: Promise<unknown> = Promise.resolve()

/** Qué clase de miniatura se puede intentar para este archivo, o null si ninguna. */
export function thumbKind(file: File): 'pdf' | 'image' | 'video' | null {
  const k = kindOf(file)
  if (k === 'pdf') return 'pdf'
  if (k === 'image') return 'image'
  if (file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v|ogv)$/i.test(file.name)) return 'video'
  return null
}

/** URL (blob:) de la miniatura, o null. Se calcula una vez por archivo y en orden. */
export function fileThumb(file: File): Promise<string | null> {
  const known = cache.get(file)
  if (known) return known
  const kind = thumbKind(file)
  const job: Promise<string | null> = kind
    ? queue.then(() => draw(file, kind)).then(toUrl, () => null)
    : Promise.resolve(null)
  queue = job.catch(() => null)
  cache.set(file, job)
  return job
}

async function draw(file: File, kind: 'pdf' | 'image' | 'video'): Promise<HTMLCanvasElement | null> {
  if (kind === 'pdf') {
    const { openPdf, renderPage, closePdf } = await import('../pdf/pdf')
    const doc = await openPdf(await file.arrayBuffer())
    try {
      return await renderPage(doc, 1, THUMB_PX, 'print')
    } finally {
      await closePdf(doc)
    }
  }
  if (kind === 'image') {
    const bmp = await createImageBitmap(file, { resizeWidth: THUMB_PX, resizeQuality: 'medium' })
    return fromSource(bmp, bmp.width, bmp.height, () => bmp.close())
  }
  return videoFrame(file)
}

function fromSource(src: CanvasImageSource, w: number, h: number, done?: () => void): HTMLCanvasElement | null {
  try {
    if (!w || !h) return null
    const canvas = document.createElement('canvas')
    canvas.width = THUMB_PX
    canvas.height = Math.max(1, Math.round((h * THUMB_PX) / w))
    canvas.getContext('2d')?.drawImage(src, 0, 0, canvas.width, canvas.height)
    return canvas
  } finally {
    done?.()
  }
}

/** Primer cuadro (un poco después del inicio, que a veces es negro) de un video que el navegador sepa abrir. */
function videoFrame(file: File): Promise<HTMLCanvasElement | null> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file)
    const video = document.createElement('video')
    let settled = false
    const finish = (canvas: HTMLCanvasElement | null) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      video.removeAttribute('src')
      video.load()
      URL.revokeObjectURL(url)
      resolve(canvas)
    }
    const timer = setTimeout(() => finish(null), VIDEO_TIMEOUT_MS)
    video.muted = true
    video.preload = 'metadata'
    video.onloadedmetadata = () => {
      video.currentTime = Math.min(0.5, (video.duration || 1) / 10)
    }
    video.onseeked = () => finish(fromSource(video, video.videoWidth, video.videoHeight))
    video.onerror = () => finish(null)
    video.src = url
  })
}

function toUrl(canvas: HTMLCanvasElement | null): Promise<string | null> {
  if (!canvas) return Promise.resolve(null)
  return new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b ? URL.createObjectURL(b) : null), 'image/webp', 0.8),
  )
}
