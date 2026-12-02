/**
 * Respuesta del asistente (W-70c): elige la entrada o el "no sé" con sugerencias, resuelve las
 * relacionadas y deduce la herramienta de la pantalla abierta para dar contexto a la búsqueda.
 */
import { classify, combine, type Model } from './classifier'
import { search, suggestionsFor, type Index, type KbEntry } from './engine'

/** Idiomas con base propia (los 12 del sitio, W-70e); cualquier otro usa el inglés. */
export const KB_LANGS = ['es', 'en', 'pt', 'fr', 'it', 'de', 'ca', 'eu', 'ru', 'ja', 'ko', 'zh'] as const

export function kbLangFor(lang: string): (typeof KB_LANGS)[number] {
  return (KB_LANGS as readonly string[]).includes(lang) ? (lang as (typeof KB_LANGS)[number]) : 'en'
}

/** Herramienta (slug) de una pantalla de la app (#/pdf/unir → "unir-pdf"), si la hay. */
export function contextForRoute(index: Index, section: string, sub?: string): string | undefined {
  if (!section) return undefined
  const route = sub ? `${section}/${sub}` : section
  const tools = index.docs.map((d) => d.entry).filter((e) => e.tool && e.id === `tool:${e.tool}`)
  const exact = tools.find((e) => e.actions?.[0]?.kind === 'tool' && e.actions[0].app === route)
  if (exact) return exact.tool
  // Hash (calcular, verificar y comparar) comparte herramienta; en el menú de QR se sugiere el
  // generador (el lector tiene su página, W-109); en Crear documentos, la primera.
  if (section !== 'qr' && section !== 'hash' && section !== 'documentos') return undefined
  const app = (e: (typeof tools)[number]) => e.actions?.[0]?.app
  return (tools.find((e) => app(e) === `${section}/crear`) ?? tools.find((e) => app(e)?.startsWith(`${section}/`)))?.tool
}

export type Reply =
  | { kind: 'answer'; entry: KbEntry; related: KbEntry[] }
  | { kind: 'fallback'; suggestions: KbEntry[]; contact?: KbEntry }

/**
 * Respuesta a una pregunta escrita. Con el clasificador entrenado (W-151.12) se usan las dos capas
 * juntas (combine en classifier.ts); sin él, solo el buscador.
 */
export function reply(index: Index, query: string, context?: string, model?: Model | null): Reply {
  const out = search(index, query, { context, limit: 4 })
  const fallback: Reply = { kind: 'fallback', suggestions: suggestionsFor(index, context, 3), contact: index.byId.get('contacto') }
  const others = (id: string) => out.results.filter((r) => r.entry.id !== id).map((r) => r.entry)
  if (model) {
    const d = combine({ id: out.results[0]?.entry.id, confident: out.confident }, classify(model, query), model.rule, model.known)
    if (!d) return fallback
    // La base y el modelo se actualizan por separado: si la intención ya no está en la base, decide el buscador.
    const entry = index.byId.get(d.id)
    if (entry) return answerFor(index, entry, others(entry.id))
  }
  if (!out.confident) return fallback
  return answerFor(index, out.results[0].entry, others(out.results[0].entry.id))
}

/** Respuesta a una entrada elegida (sugerencia o relacionada), con hasta 3 relacionadas. */
export function answerFor(index: Index, entry: KbEntry, alsoMatched: KbEntry[] = []): Reply {
  const fromEntry = (entry.related ?? []).map((id) => index.byId.get(id)).filter((e): e is KbEntry => !!e)
  const seen = new Set([entry.id])
  const related = [...fromEntry, ...alsoMatched].filter((e) => !seen.has(e.id) && seen.add(e.id)).slice(0, 3)
  return { kind: 'answer', entry, related }
}
