/**
 * Respuesta del asistente (W-70c): elige la entrada o el "no sé" con sugerencias, resuelve las
 * relacionadas y deduce la herramienta de la pantalla abierta para dar contexto a la búsqueda.
 */
import { clarify, classify, combine, type Model } from './classifier'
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

/** search: el buscador (capa 1) · model: el clasificador (capa 3) · memory: un seguimiento (memoria corta). */
export type AnswerSource = 'search' | 'model' | 'memory'

export type Reply =
  /** source (W-151.18): de dónde salió, para la analítica con consentimiento (solo este id, nunca el texto). */
  | { kind: 'answer'; entry: KbEntry; related: KbEntry[]; source?: AnswerSource }
  /** clarify: las sugerencias son las opciones de «¿Te refieres a…?» (W-151.12), no las generales. */
  | { kind: 'fallback'; suggestions: KbEntry[]; contact?: KbEntry; clarify?: boolean }

/**
 * Respuesta a una pregunta escrita. Con el clasificador entrenado (W-151.12) se usan las dos capas
 * juntas (combine en classifier.ts); sin él, solo el buscador.
 */
export function reply(index: Index, query: string, context?: string, model?: Model | null): Reply {
  const out = search(index, query, { context, limit: 4 })
  const fallback: Reply = { kind: 'fallback', suggestions: suggestionsFor(index, context, 3), contact: index.byId.get('contacto') }
  const others = (id: string) => out.results.filter((r) => r.entry.id !== id).map((r) => r.entry)
  if (model) {
    const layer3 = classify(model, query)
    const d = combine({ id: out.results[0]?.entry.id, confident: out.confident }, layer3, model.rule, model.known)
    if (!d) {
      // Antes que «no sé», preguntar entre las dos opciones más probables si el modelo no está perdido.
      const options = clarify(out.results[0]?.entry.id, layer3, model.rule, model.known)
        .map((id) => index.byId.get(id))
        .filter((e): e is KbEntry => !!e)
      return options.length ? { ...fallback, suggestions: options, clarify: true } : fallback
    }
    // La base y el modelo se actualizan por separado: si la intención ya no está en la base, decide el buscador.
    const entry = index.byId.get(d.id)
    if (entry) return { ...answerFor(index, entry, others(entry.id)), source: d.layer === 3 ? 'model' : 'search' }
  }
  if (!out.confident) return fallback
  return { ...answerFor(index, out.results[0].entry, others(out.results[0].entry.id)), source: 'search' }
}

/** Respuesta a una entrada elegida (sugerencia o relacionada), con hasta 3 relacionadas. */
export function answerFor(index: Index, entry: KbEntry, alsoMatched: KbEntry[] = []): Extract<Reply, { kind: 'answer' }> {
  const fromEntry = (entry.related ?? []).map((id) => index.byId.get(id)).filter((e): e is KbEntry => !!e)
  const seen = new Set([entry.id])
  const related = [...fromEntry, ...alsoMatched].filter((e) => !seen.has(e.id) && seen.add(e.id)).slice(0, 3)
  return { kind: 'answer', entry, related }
}
