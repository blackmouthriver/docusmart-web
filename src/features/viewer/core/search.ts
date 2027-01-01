/**
 * Búsqueda dentro del documento abierto en el Visor (W-179). Lógica pura: recibe el texto que
 * entrega pdf.js y devuelve las coincidencias y dónde resaltarlas.
 */

/** Un trozo de texto de pdf.js (solo lo que se usa aquí). */
export type TextChunk = { str: string; transform: number[]; width: number; height: number; dir?: string; hasEOL?: boolean }

export type Folded = { text: string; /** Posición en el original de cada carácter. */ from: number[]; to: number[] }
export type PageText = { chunks: TextChunk[]; /** Dónde empieza cada trozo en `text`. */ starts: number[]; text: string; folded: Folded }
export type Match = { page: number; from: number; to: number }
/** Caja en porcentaje de la página, lista para dibujarla encima. */
export type Box = { left: number; top: number; width: number; height: number }
export type PageBase = { width: number; height: number; /** Transformación de pdf.js a escala 1. */ transform: number[] }

/** Tope de coincidencias: buscar "a" en un libro no debe congelar la pestaña. */
export const MAX_MATCHES = 2000

/**
 * Minúsculas y sin tildes, recordando de qué posición del original salió cada carácter (así
 * "cancion" encuentra "canción" y se resalta en su lugar). También separa ligaduras ("ﬁ" = "fi")
 * y junta los espacios seguidos.
 */
export function fold(source: string): Folded {
  let text = ''
  const from: number[] = []
  const to: number[] = []
  let at = 0
  for (const ch of source) {
    const end = at + ch.length
    const plain = /\s/.test(ch)
      ? text.endsWith(' ') ? '' : ' '
      : ch.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').normalize('NFKC').toLowerCase()
    for (let i = 0; i < plain.length; i++) {
      from.push(at)
      to.push(end)
    }
    text += plain
    at = end
  }
  return { text, from, to }
}

export function buildPageText(chunks: TextChunk[]): PageText {
  let text = ''
  const starts: number[] = []
  for (const c of chunks) {
    starts.push(text.length)
    text += c.str
    if (c.hasEOL) text += '\n'
  }
  return { chunks, starts, text, folded: fold(text) }
}

export function findInPage(page: PageText, pageNumber: number, query: string, limit = MAX_MATCHES): Match[] {
  const needle = fold(query).text.trim()
  if (!needle) return []
  const { text, from, to } = page.folded
  const out: Match[] = []
  for (let i = text.indexOf(needle); i >= 0 && out.length < limit; i = text.indexOf(needle, i + needle.length)) {
    out.push({ page: pageNumber, from: from[i], to: to[i + needle.length - 1] })
  }
  return out
}

/** La primera coincidencia desde la página actual (o la primera de todas, si no hay más adelante). */
export function firstMatchFrom(matches: readonly Match[], page: number): number {
  const i = matches.findIndex((m) => m.page >= page)
  return i < 0 ? 0 : i
}

const apply = (m: number[], x: number, y: number): [number, number] => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]

/** Cajas que cubren una coincidencia (una por cada trozo de texto que toca), también con el texto girado. */
export function matchBoxes(page: PageText, match: Match, base: PageBase): Box[] {
  const out: Box[] = []
  page.chunks.forEach((c, i) => {
    const start = page.starts[i]
    const a = Math.max(match.from, start) - start
    const b = Math.min(match.to, start + c.str.length) - start
    if (b <= a || !c.width) return
    let f0 = a / c.str.length
    let f1 = b / c.str.length
    if (c.dir === 'rtl') [f0, f1] = [1 - f1, 1 - f0]
    const [ax, ay, cx, cy, ox, oy] = c.transform
    const along = Math.hypot(ax, ay) || 1
    const up = Math.hypot(cx, cy) || 1
    const h = c.height || up
    // Un poco por debajo de la línea base (g, p, q) y hasta la altura de las mayúsculas.
    const corners = [f0, f1].flatMap((f) =>
      [-0.22 * h, 0.9 * h].map((v) => apply(base.transform, ox + (ax / along) * c.width * f + (cx / up) * v, oy + (ay / along) * c.width * f + (cy / up) * v)),
    )
    const xs = corners.map((p) => p[0])
    const ys = corners.map((p) => p[1])
    const left = Math.min(...xs)
    const top = Math.min(...ys)
    out.push({
      left: (left / base.width) * 100,
      top: (top / base.height) * 100,
      width: ((Math.max(...xs) - left) / base.width) * 100,
      height: ((Math.max(...ys) - top) / base.height) * 100,
    })
  })
  return out
}
