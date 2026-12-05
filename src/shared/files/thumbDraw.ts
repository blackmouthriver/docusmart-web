/**
 * Dibujo de las miniaturas de la fila (W-163.1): necesita el canvas, pdf.js y el <video> del navegador, así que
 * se prueba de punta a punta (tests/e2e/miniaturas-archivos.spec.ts) y no en las unitarias, como pdf.ts.
 */
import { isOwnBlobUrl } from './files'

export type ThumbKind = 'pdf' | 'image' | 'video'

/** Ancho en pixeles de la miniatura: el doble de los 38 px de la fila, para pantallas nítidas. */
export const THUMB_PX = 76
const VIDEO_TIMEOUT_MS = 5000
/**
 * Safari sigue leyendo el video por partes un momento después de soltarlo; si el enlace se revoca enseguida,
 * deja en la consola «WebKitBlobResource error 1». Se revoca un poco después.
 */
const REVOKE_DELAY_MS = 3000

/** URL (blob:) de la miniatura del archivo, o null si no se pudo. */
export async function drawThumb(file: File, kind: ThumbKind): Promise<string | null> {
  return toUrl(await draw(file, kind))
}

async function draw(file: File, kind: ThumbKind): Promise<HTMLCanvasElement | null> {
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
    const type = file.type.startsWith('video/') ? file.type : 'video/mp4'
    const url = URL.createObjectURL(new Blob([file], { type }))
    if (!isOwnBlobUrl(url)) {
      URL.revokeObjectURL(url)
      resolve(null)
      return
    }
    const video = document.createElement('video')
    let settled = false
    const finish = (canvas: HTMLCanvasElement | null) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      video.removeAttribute('src')
      video.load()
      setTimeout(() => URL.revokeObjectURL(url), REVOKE_DELAY_MS)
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
