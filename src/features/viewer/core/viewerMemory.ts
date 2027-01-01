/**
 * Lo que el Visor recuerda en este navegador (W-179): la última página y los marcadores de cada
 * documento, y si se prefieren las páginas oscuras. No se guarda el archivo ni su nombre: solo una
 * huella corta del nombre y el tamaño, para reconocerlo al volver a abrirlo.
 */
export const VIEWER_KEY = 'ds-viewer'
/** Documentos que se recuerdan; al pasarse, se olvida el que lleva más tiempo sin abrirse. */
export const MAX_DOCS = 50
export const MAX_MARKS = 200

export type DocMemory = { page: number; marks: number[]; at: number }
export type ViewerMemory = { dark: boolean; docs: Record<string, DocMemory> }

const empty = (): ViewerMemory => ({ dark: false, docs: {} })
const isPage = (n: unknown): n is number => Number.isInteger(n) && (n as number) >= 1

/** Huella de 53 bits (cyrb53) del nombre y el tamaño: no sirve para recuperar el nombre a simple vista. */
export function docKey(file: Pick<File, 'name' | 'size'>): string {
  const s = `${file.name}|${file.size}`
  let a = 0xdeadbeef
  let b = 0x41c6ce57
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i)
    a = Math.imul(a ^ c, 2654435761)
    b = Math.imul(b ^ c, 1597334677)
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909)
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36)
}

/** Lee lo guardado; cualquier cosa rara se ignora en vez de romper el Visor. */
export function parseMemory(raw: string | null): ViewerMemory {
  if (!raw) return empty()
  try {
    const data = JSON.parse(raw) as { dark?: unknown; docs?: unknown } | null
    const out = empty()
    out.dark = data?.dark === true
    if (data?.docs && typeof data.docs === 'object')
      for (const [key, v] of Object.entries(data.docs as Record<string, Partial<DocMemory> | null>)) {
        if (!v || !isPage(v.page)) continue
        const marks = Array.isArray(v.marks) ? v.marks.filter(isPage) : []
        out.docs[key] = { page: v.page, marks: [...new Set(marks)].sort((x, y) => x - y).slice(0, MAX_MARKS), at: Number(v.at) || 0 }
      }
    return out
  } catch {
    return empty()
  }
}

/** Página y marcadores de un documento, sin pasarse de sus páginas (el archivo pudo cambiar). */
export function recall(memory: ViewerMemory, key: string, pages: number): { page: number; marks: number[] } {
  const d = memory.docs[key]
  return { page: Math.min(d?.page ?? 1, Math.max(1, pages)), marks: (d?.marks ?? []).filter((n) => n <= pages) }
}

/** Guarda la página y los marcadores. Un documento en la página 1 y sin marcadores no ocupa lugar. */
export function remember(memory: ViewerMemory, key: string, doc: { page: number; marks: number[] }, now = Date.now()): ViewerMemory {
  const docs = { ...memory.docs }
  delete docs[key]
  if (doc.page > 1 || doc.marks.length) docs[key] = { ...doc, at: now }
  const keep = Object.entries(docs)
    .sort((x, y) => y[1].at - x[1].at)
    .slice(0, MAX_DOCS)
  return { ...memory, docs: Object.fromEntries(keep) }
}

export function toggleMark(marks: readonly number[], page: number): number[] {
  return marks.includes(page) ? marks.filter((n) => n !== page) : [...marks, page].sort((x, y) => x - y).slice(0, MAX_MARKS)
}
