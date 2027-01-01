/** Cuentas de las páginas del Visor (W-179): tamaño del lienzo, número escrito e índice. */

export const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3] as const
export const DEFAULT_ZOOM = 2

/** Píxeles de un lienzo de página: más que esto no se nota y llena la memoria del celular. */
export const MAX_CANVAS_PIXELS = 12_000_000

/** Ancho en píxeles para dibujar una página nítida sin pasar del tope. */
export function canvasWidth(cssWidth: number, page: { width: number; height: number }, dpr: number): number {
  const wanted = Math.max(1, cssWidth) * Math.min(2, Math.max(1, dpr || 1))
  return Math.max(1, Math.round(Math.min(wanted, Math.sqrt((MAX_CANVAS_PIXELS * page.width) / page.height))))
}

/** Número de página escrito por la persona, dentro del documento; null si no es un número. */
export function parsePage(input: string, pages: number): number | null {
  const n = Number.parseInt(input.trim(), 10)
  return Number.isFinite(n) ? Math.min(Math.max(1, n), pages) : null
}

export type OutlineNode = { title: string; dest: string | unknown[] | null; items?: OutlineNode[] }
export type OutlineEntry = { title: string; level: number; dest: string | unknown[] }

/** El índice del PDF como lista con niveles; con tope, porque algunos traen miles de entradas. */
export function flattenOutline(nodes: readonly OutlineNode[] | null | undefined, max = 500): OutlineEntry[] {
  const out: OutlineEntry[] = []
  const walk = (list: readonly OutlineNode[], level: number) => {
    for (const n of list) {
      if (out.length >= max) return
      const title = n.title.replace(/\s+/g, ' ').trim()
      if (title && n.dest) out.push({ title, level, dest: n.dest })
      if (n.items?.length && level < 5) walk(n.items, level + 1)
    }
  }
  walk(nodes ?? [], 0)
  return out
}
