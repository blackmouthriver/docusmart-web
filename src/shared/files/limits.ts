/**
 * Topes de entrada (W-172): todo se procesa en la memoria del navegador, así que un archivo que
 * declara gigabytes (una "ZIP bomba" disfrazada de .docx) o una imagen de 60.000 × 60.000 px
 * cerraban la pestaña sin explicación. Aquí se cortan antes, con un mensaje claro.
 */
import { unzipSync, type UnzipFileInfo } from 'fflate'

/** Un archivo que no cabe en la memoria del navegador (el mensaje lo reconoce errorMessage). */
export class TooBigError extends Error {
  constructor(message = 'File too big') {
    super(message)
    this.name = 'TooBigError'
  }
}

/** Lo que puede ocupar un Word, Excel o PowerPoint al descomprimirlo, y cuántas piezas puede tener. */
export const OFFICE_MAX_BYTES = 300 * 1024 * 1024
export const OFFICE_MAX_FILES = 5000

/**
 * unzipSync con topes: suma el tamaño que declara cada entrada ANTES de descomprimirla (fflate
 * reserva la memoria según ese número) y corta con TooBigError si se pasa.
 */
export function unzipLimited(bytes: Uint8Array, maxBytes = OFFICE_MAX_BYTES, maxFiles = OFFICE_MAX_FILES): Record<string, Uint8Array> {
  let total = 0
  let count = 0
  return unzipSync(bytes, {
    filter: (f: UnzipFileInfo) => {
      total += Math.max(0, f.originalSize || 0)
      count++
      if (total > maxBytes || count > maxFiles) throw new TooBigError('Archive too big')
      return true
    },
  })
}

/** Píxeles máximos de una imagen de entrada: el lado máximo de un canvas de Chrome al cuadrado (~268 Mpx). */
export const MAX_IMAGE_PIXELS = 16384 * 16384

const u16be = (b: Uint8Array, i: number) => (b[i] << 8) | b[i + 1]
const u16le = (b: Uint8Array, i: number) => b[i] | (b[i + 1] << 8)
const u24le = (b: Uint8Array, i: number) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16)
const u32be = (b: Uint8Array, i: number) => ((b[i] << 24) >>> 0) + (b[i + 1] << 16) + (b[i + 2] << 8) + b[i + 3]
const i32le = (b: Uint8Array, i: number) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24)
const ascii = (b: Uint8Array, from: number, to: number) => String.fromCharCode(...b.subarray(from, to))

/**
 * Ancho y alto según la cabecera (PNG, JPEG, GIF, BMP y WebP), sin decodificar la imagen.
 * null si el formato no se reconoce o la cabecera no alcanza: en ese caso no se rechaza nada.
 */
export function imageDimensions(b: Uint8Array): { width: number; height: number } | null {
  if (b.length < 30) return null
  // PNG: el bloque IHDR va justo después de la firma.
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 && ascii(b, 12, 16) === 'IHDR') return { width: u32be(b, 16), height: u32be(b, 20) }
  if (ascii(b, 0, 4) === 'GIF8') return { width: u16le(b, 6), height: u16le(b, 8) }
  if (b[0] === 0x42 && b[1] === 0x4d) return { width: Math.abs(i32le(b, 18)), height: Math.abs(i32le(b, 22)) }
  if (ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 12) === 'WEBP') {
    const chunk = ascii(b, 12, 16)
    if (chunk === 'VP8X') return { width: u24le(b, 24) + 1, height: u24le(b, 27) + 1 }
    if (chunk === 'VP8L') {
      const bits = b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24)
      return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 }
    }
    if (chunk === 'VP8 ') return { width: u16le(b, 26) & 0x3fff, height: u16le(b, 28) & 0x3fff }
    return null
  }
  // JPEG: se recorren los marcadores hasta el SOF (puede venir después de un EXIF largo).
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null
      const marker = b[i + 1]
      if (marker === 0xff) {
        i++
        continue
      }
      const isSof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc
      if (isSof) return { width: u16be(b, i + 7), height: u16be(b, i + 5) }
      if (marker === 0xd9 || marker === 0xda) return null
      i += 2 + u16be(b, i + 2)
    }
  }
  return null
}

/** ¿La imagen pasa del tope de píxeles? (false si no se sabe) */
export function tooManyPixels(head: Uint8Array): boolean {
  const d = imageDimensions(head)
  return !!d && d.width * d.height > MAX_IMAGE_PIXELS
}

/** Desde qué tamaño se avisa que puede tardar o cerrar la pestaña: 200 MB en celular, 1 GB en computador. */
export function bigFileThreshold(): number {
  const touch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches
  return (touch ? 200 : 1024) * 1024 * 1024
}

/** ¿El error es que el navegador se quedó sin memoria? */
export function isOutOfMemory(e: unknown): boolean {
  if (!(e instanceof Error)) return false
  if (e.name === 'QuotaExceededError') return true
  return /allocation failed|out of memory|invalid array length|array buffer allocation|NS_ERROR_OUT_OF_MEMORY/i.test(e.message) || (e instanceof RangeError && /buffer|array|allocation/i.test(e.message))
}
