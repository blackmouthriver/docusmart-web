/**
 * El nombre de Smarthy en las preguntas (W-160.4). Cuando se lo llama por su nombre («Smarthy, ¿es gratis?»,
 * «comprime este pdf, smarthy») el nombre no dice nada del pedido y desviaba la búsqueda y el modelo hacia
 * «¿Quién eres?»: se quita antes de responder. Se deja cuando la pregunta es sobre Smarthy («¿quién es
 * Smarthy?»), lo que se sabe por las propias preguntas de la entrada «quien-eres» de cada idioma.
 */
import { normalizeText } from './classifier'
import type { Index } from './engine'

export const NAME = 'smarthy'

/** El nombre como palabra suelta (pegado a otras letras, como en «smarthy是谁», no se toca). */
const NAME_RE = /(?<![\p{L}\p{N}])smarthy(?![\p{L}\p{N}])/giu

const stemsCache = new WeakMap<Index, Set<string>>()

/** Lo que queda de cada pregunta sobre Smarthy sin el nombre: «quien es», «what is», «eres»… */
function aboutStems(index: Index): Set<string> {
  let stems = stemsCache.get(index)
  if (!stems) {
    stems = new Set(
      (index.byId.get('quien-eres')?.q ?? [])
        .map((q) => normalizeText(q).split(' '))
        .filter((words) => words.includes(NAME))
        .map((words) => words.filter((w) => w !== NAME).join(' ')),
    )
    stemsCache.set(index, stems)
  }
  return stems
}

/** La pregunta sin el nombre cuando solo se lo llama; igual si no lo nombra o si pregunta por Smarthy. */
export function withoutName(index: Index, query: string): string {
  if (!normalizeText(query).split(' ').includes(NAME)) return query
  const rest = query
    .replace(NAME_RE, ' ')
    .replace(/^[\s,.;:!¡¿?、，。！？]+/u, '')
    .replace(/[\s,;:、，]+([.!?？！。]*)$/u, '$1')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim()
  const norm = normalizeText(rest)
  if (!norm || aboutStems(index).has(norm)) return query
  return rest
}
