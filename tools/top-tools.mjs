/**
 * «Lo más usado» en /herramientas (W-162). La lista sale de tools/top-tools.json, que escribe cada
 * semana el trabajo del CI (scripts/top-tools.mjs) a partir de los eventos `tool_done` de Google
 * Analytics: solo los ids del catálogo, en orden, nunca las cifras. Si no hay una lista completa, la
 * sección no se muestra: nunca se inventa un ranking.
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pages } from './pages.mjs'

/** Cuántas herramientas lleva la sección; con menos, no se muestra. */
export const TOP_SIZE = 10
/** Mínimo de usos en 30 días para que una herramienta entre al ranking (lo aplica el script del CI). */
export const TOP_MIN_USES = 3
export const TOP_FILE = 'tools/top-tools.json'

/** Sección de la app de cada `kind` de tools/pages.mjs (igual que PAGE_SECTION de catalog.ts). */
const PAGE_SECTION = { pdf: 'pdf', conv: 'convertir', img: 'imagen', media: 'multimedia', archive: 'archivos', text: 'texto', qr: 'qr' }
/** Páginas sin `id`, o con uno que no es la sub de la app (igual que PAGE_DEFAULT de catalog.ts). */
const PAGE_DEFAULT = { qr: 'qr/crear', archive: 'archivos/crear', meta: 'metadatos/quitar', hash: 'hash/calcular', doc: 'documentos/cobro' }

/**
 * Id del catálogo que manda `tool_done` en la página de una herramienta (el mismo que
 * toolKeyForPage de src/features/tools/core/catalog.ts; una prueba lo verifica).
 */
export function pageToolKey(page) {
  const { kind, id } = page.tool ?? {}
  if (!kind) return null
  if (kind === 'doc' && id) return `documentos/${id}`
  const section = PAGE_SECTION[kind]
  return section && id ? `${section}/${id}` : (PAGE_DEFAULT[kind] ?? null)
}

/** Lee tools/top-tools.json; si no está o está dañado, una lista vacía. */
export function readTop(root = join(import.meta.dirname, '..')) {
  try {
    const data = JSON.parse(readFileSync(join(root, TOP_FILE), 'utf-8'))
    return { updated: typeof data.updated === 'string' ? data.updated : null, ids: Array.isArray(data.ids) ? data.ids.filter((x) => typeof x === 'string') : [] }
  } catch {
    return { updated: null, ids: [] }
  }
}

/**
 * Las páginas del top, en orden: cada id lleva a la primera página de esa herramienta y no se
 * repiten. Si no alcanzan TOP_SIZE, una lista vacía (la sección no se muestra).
 */
export function topPages(ids, all = pages) {
  const out = []
  for (const id of ids) {
    const page = all.find((p) => pageToolKey(p) === id)
    if (page && !out.includes(page)) out.push(page)
    if (out.length === TOP_SIZE) break
  }
  return out.length === TOP_SIZE ? out : []
}
