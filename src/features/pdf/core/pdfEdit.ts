/**
 * Editar PDF: agrega texto, imágenes y formas sobre las páginas, como capas
 * nuevas. Las posiciones son fracciones (0 a 1) de la página tal como se ve,
 * igual que en Firmar y Censurar. La capa "erase" (Reemplazar texto, W-140) sí
 * quita del contenido de la página el texto original que cae dentro de ella.
 */
import type { RGB } from 'pdf-lib'
import { viewToPdf } from './pdfSign'

/** Igual que rgb() de pdf-lib, sin cargarlo: las pantallas usan estos colores antes de procesar (W-169). */
const rgb = (red: number, green: number, blue: number) => ({ type: 'RGB', red, green, blue }) as unknown as RGB

export type FontName = 'helvetica' | 'times' | 'courier'
/**
 * `width`: ancho del párrafo (fracción de la página) para cortar las líneas largas, como un
 * párrafo reemplazado; `lineHeight`: interlineado en tamaños de letra (sin él, 1.2).
 */
export type TextItem = { kind: 'text'; page: number; x: number; y: number; text: string; size: number; color: string; font: FontName; bold: boolean; width?: number; lineHeight?: number }
/** `erase`: borra el texto original de la zona (si no lo encuentra, la tapa con `fill` o blanco). */
export type BoxKind = 'rect' | 'ellipse' | 'highlight' | 'whiteout' | 'erase'
export type BoxItem = { kind: BoxKind; page: number; x: number; y: number; w: number; h: number; stroke: string | null; fill: string | null; strokeWidth: number }
export type ImageItem = { kind: 'image'; page: number; x: number; y: number; w: number; h: number; data: Uint8Array; format: 'png' | 'jpg' }
/**
 * Dibujo a mano alzada (W-147.2): la caja (x, y, w, h) y los puntos como fracciones de esa caja,
 * así se mueve y se estira igual que una forma. `width`: grosor del trazo en puntos.
 */
export type InkItem = { kind: 'ink'; page: number; x: number; y: number; w: number; h: number; points: Array<[number, number]>; color: string; width: number }
/**
 * Línea o flecha (W-147.2): va de una esquina de la caja a la opuesta; `flipX`/`flipY` dicen desde
 * cuál (sin ellos, de arriba a la izquierda hacia abajo a la derecha). La flecha apunta al final.
 */
export type LineItem = { kind: 'line' | 'arrow'; page: number; x: number; y: number; w: number; h: number; flipX: boolean; flipY: boolean; color: string; width: number }
/** Enlace (W-147.2): zona que abre un sitio web (`url`) o lleva a una página del documento (`target`, desde 0). */
export type LinkItem = { kind: 'link'; page: number; x: number; y: number; w: number; h: number; url: string; target: number | null }
export type EditItem = TextItem | BoxItem | ImageItem | InkItem | LineItem | LinkItem

/** Distancia del borde superior de la caja a la línea base, en tamaños de letra (igual que el navegador con line-height 1.2). */
export const BASELINE: Record<FontName, number> = { helvetica: 1.005, times: 0.991, courier: 0.933 }
export const LINE_HEIGHT = 1.2


/** "#RRGGBB" (o "#RGB") a color de pdf-lib; cualquier otra cosa, negro. */
export function hexToRgb(hex: string) {
  let h = hex.replace('#', '').trim()
  if (/^[0-9a-f]{3}$/i.test(h)) h = h.replace(/./g, (c) => c + c)
  if (!/^[0-9a-f]{6}$/i.test(h)) return rgb(0, 0, 0)
  const n = Number.parseInt(h, 16)
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}

/** Las líneas del texto, con los tabuladores como cuatro espacios y sin espacios al final. */
export const textLines = (text: string) => text.split(/\r?\n/).map((l) => l.replace(/\t/g, '    ').trimEnd())

type Box = { x: number; y: number; width: number; height: number }

/** Rectángulo de la página vista (fracciones) en coordenadas del PDF, siempre alineado a los ejes. */
export function viewRectToPdf(x: number, y: number, w: number, h: number, box: Box, rotation: number) {
  const a = viewToPdf(x, y, box, rotation)
  const b = viewToPdf(x + w, y + h, box, rotation)
  return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), width: Math.abs(b.x - a.x), height: Math.abs(b.y - a.y) }
}

/** Aplica las capas al PDF. El dibujo (pdf-lib y fuentes) se descarga al guardar, no al abrir Editar PDF (W-169). */
export async function applyEdits(bytes: ArrayBuffer | Uint8Array, items: EditItem[]): Promise<Uint8Array> {
  return (await import('./pdfEditApply')).applyEdits(bytes, items)
}

/** Posición y tamaño numéricos y dentro de la página (una posición inválida haría fallar todo el guardado). */
export function isPlaceable(item: EditItem): boolean {
  const nums = item.kind === 'text' ? [item.x, item.y, item.size] : [item.x, item.y, item.w, item.h]
  return nums.every(Number.isFinite) && item.x >= 0 && item.y >= 0 && item.x <= 1 && item.y <= 1
}

/* ───────────── Dibujo, líneas, flechas y enlaces (W-147.2) ───────────── */

type Pt = [number, number]
/** Una caja nunca mide cero (una línea horizontal tiene alto 0): así los puntos relativos no dividen por cero. */
const MIN_SPAN = 1e-4

/** Trazo a mano alzada desde los puntos de la página (fracciones), con su caja. null si es solo un toque. */
export function inkFromPoints(page: number, points: readonly Pt[], color: string, width: number): InkItem | null {
  if (points.length < 2) return null
  const xs = points.map((p) => p[0])
  const ys = points.map((p) => p[1])
  const x = Math.min(...xs)
  const y = Math.min(...ys)
  const w = Math.max(MIN_SPAN, Math.max(...xs) - x)
  const h = Math.max(MIN_SPAN, Math.max(...ys) - y)
  if (w < 0.003 && h < 0.003) return null
  return { kind: 'ink', page, x, y, w, h, points: simplify(points).map(([u, v]) => [(u - x) / w, (v - y) / h]), color, width }
}

/** Los puntos del trazo en la página (fracciones), según dónde esté y cuánto mida su caja ahora. */
export const inkPoints = (it: InkItem): Pt[] => it.points.map(([u, v]) => [it.x + u * it.w, it.y + v * it.h])

/**
 * Quita los puntos casi en línea recta (Ramer–Douglas–Peucker): un trazo de 500 puntos del mouse
 * queda en unas decenas sin cambiar su forma, y el PDF pesa menos.
 */
export function simplify(points: readonly Pt[], tolerance = 0.0008): Pt[] {
  if (points.length < 3) return points.slice()
  const [a, b] = [points[0], points[points.length - 1]]
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = Math.hypot(dx, dy) || 1
  let far = 0
  let at = 0
  for (let i = 1; i < points.length - 1; i++) {
    const d = Math.abs(dy * points[i][0] - dx * points[i][1] + b[0] * a[1] - b[1] * a[0]) / len
    if (d > far) {
      far = d
      at = i
    }
  }
  if (far <= tolerance) return [a, b]
  return [...simplify(points.slice(0, at + 1), tolerance).slice(0, -1), ...simplify(points.slice(at), tolerance)]
}

/** Línea o flecha de un punto a otro (fracciones de la página). null si es casi un punto. */
export function lineFromPoints(kind: 'line' | 'arrow', page: number, x1: number, y1: number, x2: number, y2: number, color: string, width: number): LineItem | null {
  if (Math.hypot(x2 - x1, y2 - y1) < 0.01) return null
  return { kind, page, x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.max(MIN_SPAN, Math.abs(x2 - x1)), h: Math.max(MIN_SPAN, Math.abs(y2 - y1)), flipX: x2 < x1, flipY: y2 < y1, color, width }
}

/** Inicio y fin de la línea en la página (fracciones). */
export function lineEnds(it: LineItem): [Pt, Pt] {
  const left = it.x
  const right = it.x + it.w
  const top = it.y
  const bottom = it.y + it.h
  return [
    [it.flipX ? right : left, it.flipY ? bottom : top],
    [it.flipX ? left : right, it.flipY ? top : bottom],
  ]
}

/** Punta de flecha (triángulo) en el extremo `to`, proporcional al grosor de la línea. */
export function arrowHead(from: Pt, to: Pt, width: number): Pt[] {
  const len = Math.max(8, width * 4.5)
  const half = len * 0.45
  const dx = to[0] - from[0]
  const dy = to[1] - from[1]
  const d = Math.hypot(dx, dy) || 1
  const ux = dx / d
  const uy = dy / d
  const bx = to[0] - ux * len
  const by = to[1] - uy * len
  return [to, [bx - uy * half, by + ux * half], [bx + uy * half, by - ux * half]]
}

/**
 * Dirección segura para un enlace: http(s), correo o teléfono; "docusmart.online" pasa a
 * "https://docusmart.online". null para lo demás (javascript:, data:, archivos locales…).
 */
export function normalizeUrl(raw: string): string | null {
  const s = raw.trim()
  if (!s || /\s/.test(s)) return null
  if (/^(https?:\/\/|mailto:|tel:)/i.test(s)) return s.length > 8 || /^(mailto|tel):./i.test(s) ? s : null
  if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return null
  if (s.includes('@') && !s.includes('/')) return 'mailto:' + s
  return /^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+(?:[/?#].*)?$/u.test(s) ? 'https://' + s : null
}

/** Qué hace el enlace: abrir una dirección o ir a una página. null si todavía no tiene ninguna. */
export function linkAction(it: LinkItem): { url: string } | { page: number } | null {
  if (it.target !== null && Number.isInteger(it.target) && it.target >= 0) return { page: it.target }
  const url = normalizeUrl(it.url)
  return url ? { url } : null
}
