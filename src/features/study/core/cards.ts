/**
 * Tarjetas de repaso y cuestionarios del Modo Estudio (W-134). Todo ocurre en el navegador: los mazos se
 * guardan solo aquí y las tarjetas se crean a partir de un texto sin enviarlo a ningún lado.
 *
 * - Repaso espaciado (sistema Leitner): cada tarjeta está en una caja del 1 al 5; «Bien» la sube una caja,
 *   «Fácil» dos, «Otra vez» la devuelve a la 1. Cada caja vuelve a mostrarse tras más días.
 * - Crear desde un texto: «término: definición» y frases «X es …» dan pregunta y respuesta; las demás
 *   frases, una para completar con la palabra clave oculta.
 * - Cuestionario: opción múltiple con las respuestas de otras tarjetas del mismo mazo como distractores.
 */

export type Card = { id: string; front: string; back: string; box: number; due: number }
export type Deck = { id: string; title: string; cards: Card[]; createdAt: number; updatedAt: number }
export type Grade = 'again' | 'good' | 'easy'

export const MIN_BOX = 1
export const MAX_BOX = 5
/** Días hasta el próximo repaso según la caja (índice = caja; el 0 no se usa). La caja 1 vuelve en la misma sesión. */
export const BOX_DAYS = [0, 0, 1, 3, 7, 14] as const
const DAY = 24 * 60 * 60 * 1000
/** «Otra vez»: vuelve en un minuto, dentro de la misma sesión. */
const AGAIN_MS = 60 * 1000
/** Límites para no llenar el almacenamiento del navegador. */
export const MAX_DECKS = 50
export const MAX_CARDS = 500
export const MAX_TEXT = 500

const clampText = (s: string) => s.trim().slice(0, MAX_TEXT)
export const newId = (): string => Math.random().toString(36).slice(2, 10) + Date.now().toString(36)

export function newCard(front: string, back: string, now = Date.now()): Card {
  return { id: newId(), front: clampText(front), back: clampText(back), box: MIN_BOX, due: now }
}

/** La tarjeta después de responder. */
export function review(card: Card, grade: Grade, now = Date.now()): Card {
  if (grade === 'again') return { ...card, box: MIN_BOX, due: now + AGAIN_MS }
  const box = Math.min(MAX_BOX, card.box + (grade === 'easy' ? 2 : 1))
  return { ...card, box, due: now + BOX_DAYS[box] * DAY }
}

/** Tarjetas para repasar ahora, primero las más atrasadas. */
export function dueCards(deck: Deck, now = Date.now()): Card[] {
  return deck.cards.filter((c) => c.due <= now).sort((a, b) => a.due - b.due)
}

/** Mazos guardados a mazos válidos (descarta lo que no cumpla, nunca falla). */
export function parseDecks(json: string | null): Deck[] {
  let raw: unknown
  try {
    raw = JSON.parse(json ?? '[]')
  } catch {
    return []
  }
  if (!Array.isArray(raw)) return []
  const decks: Deck[] = []
  for (const d of raw.slice(0, MAX_DECKS)) {
    if (!d || typeof d !== 'object' || typeof d.id !== 'string' || typeof d.title !== 'string' || !Array.isArray(d.cards)) continue
    const cards: Card[] = []
    for (const c of d.cards.slice(0, MAX_CARDS)) {
      if (!c || typeof c.id !== 'string' || typeof c.front !== 'string' || typeof c.back !== 'string') continue
      const box = Number.isInteger(c.box) ? Math.min(MAX_BOX, Math.max(MIN_BOX, c.box)) : MIN_BOX
      cards.push({ id: c.id, front: clampText(c.front), back: clampText(c.back), box, due: Number.isFinite(c.due) ? c.due : 0 })
    }
    decks.push({ id: d.id, title: clampText(d.title), cards, createdAt: Number.isFinite(d.createdAt) ? d.createdAt : 0, updatedAt: Number.isFinite(d.updatedAt) ? d.updatedAt : 0 })
  }
  return decks
}

/* ───────────── Crear tarjetas desde un texto ───────────── */

/** «X es …» en cada idioma: verbo que separa el término de su definición. */
const COPULAS: Record<string, string[]> = {
  es: ['es', 'son', 'se define como', 'consiste en', 'significa'],
  en: ['is', 'are', 'refers to', 'means', 'is defined as'],
  pt: ['é', 'são', 'consiste em', 'significa'],
  fr: ['est', 'sont', 'désigne', 'signifie'],
  it: ['è', 'sono', 'consiste in', 'significa'],
  de: ['ist', 'sind', 'bezeichnet', 'bedeutet'],
  ca: ['és', 'són', 'consisteix en', 'significa'],
}

/** Palabras que no sirven como palabra clave aunque sean largas. */
const STOP = new Set(
  'además también entonces mientras durante después antes porque aunque cuando donde siempre través ninguna ningún algunos algunas nuestro nuestra because however although therefore through without between another should would could their there these those which while about other where porque também através quando pendant toujours parce cependant comme dentro perché quando sempre zwischen während deshalb jedoch obwohl perquè també sempre'.split(
    ' ',
  ),
)

const sentencesOf = (text: string): string[] =>
  text
    .replace(/\r/g, '')
    .split(/(?<=[.!?。！？])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean)

const words = (s: string) => s.split(/\s+/).filter(Boolean)
const strip = (w: string) => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')

/** Palabra clave de una frase para ocultarla: un número o año, o la palabra más larga que no sea de relleno. */
export function keyword(sentence: string): string | null {
  const ws = words(sentence).map(strip).filter(Boolean)
  const number = ws.find((w) => /^\d{2,}([.,]\d+)?$/.test(w))
  if (number) return number
  const candidates = ws.filter((w) => w.length >= 7 && /^\p{L}+$/u.test(w) && !STOP.has(w.toLowerCase()))
  return candidates.reduce<string | null>((best, w) => (!best || w.length > best.length ? w : best), null)
}

export type Generated = { front: string; back: string; kind: 'definition' | 'cloze' }

/**
 * Tarjetas sugeridas a partir de un texto (máximo `limit`): primero las definiciones, luego frases para
 * completar. `whatIs`: plantilla de la pregunta en el idioma de la persona («¿Qué es {term}?»).
 */
export function generateCards(text: string, lang: string, whatIs: string, limit = 30): Generated[] {
  const out: Generated[] = []
  const seen = new Set<string>()
  const add = (g: Generated) => {
    const key = g.front.toLowerCase()
    if (!seen.has(key) && g.front && g.back) (seen.add(key), out.push({ ...g, front: clampText(g.front), back: clampText(g.back) }))
  }
  const sentences = sentencesOf(text)
  const used = new Set<number>()
  // 1. «Término: definición» o «Término – definición» (término corto, definición con al menos 3 palabras).
  sentences.forEach((s, i) => {
    const m = /^([^:–—]{2,60}?)\s*[:–—]\s+(.+)$/.exec(s)
    if (m && words(m[1]).length <= 6 && words(m[2]).length >= 3) (add({ front: whatIs.replace('{term}', m[1].trim()), back: m[2].trim(), kind: 'definition' }), used.add(i))
  })
  // 2. «X es …»: el término va antes del verbo (como mucho 6 palabras).
  const copulas = COPULAS[lang] ?? []
  if (copulas.length) {
    const re = new RegExp(`^(.{2,60}?)\\s+(?:${copulas.map((c) => c.replace(/\s+/g, '\\s+')).join('|')})\\s+(.{10,})$`, 'iu')
    sentences.forEach((s, i) => {
      if (used.has(i)) return
      const m = re.exec(s)
      if (m && words(m[1]).length <= 6 && words(m[2]).length >= 3) (add({ front: whatIs.replace('{term}', m[1].trim()), back: m[2].replace(/[.!?]+$/, '').trim(), kind: 'definition' }), used.add(i))
    })
  }
  // 3. Completar: frases de 8 a 40 palabras con una palabra clave.
  sentences.forEach((s, i) => {
    if (used.has(i) || out.length >= limit * 2) return
    const n = words(s).length
    if (n < 8 || n > 40) return
    const k = keyword(s)
    if (!k) return
    const front = s.replace(new RegExp(`(?<![\\p{L}\\p{N}])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u'), '_____')
    if (front !== s) add({ front, back: k, kind: 'cloze' })
  })
  return [...out.filter((g) => g.kind === 'definition'), ...out.filter((g) => g.kind === 'cloze')].slice(0, limit)
}

/* ───────────── Cuestionario ───────────── */

export type Question = { card: Card; options: string[]; answer: number }

/** Mínimo de tarjetas con respuestas distintas para armar un cuestionario de 4 opciones. */
export const QUIZ_MIN_CARDS = 4

/** Generador pseudoaleatorio con semilla (para que las pruebas sean reproducibles). */
export function seeded(seed: number): () => number {
  let s = seed >>> 0 || 1
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32)
}

function shuffle<T>(list: T[], rand: () => number): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Hasta `count` preguntas de opción múltiple: la respuesta de la tarjeta y tres de otras tarjetas (las de
 * largo más parecido, para que no se adivine por el tamaño). Vacío si no hay suficientes respuestas distintas.
 */
export function buildQuiz(deck: Deck, count = 10, rand: () => number = Math.random): Question[] {
  const backs = [...new Set(deck.cards.map((c) => c.back.trim()).filter(Boolean))]
  if (backs.length < QUIZ_MIN_CARDS) return []
  return shuffle(deck.cards, rand)
    .slice(0, count)
    .map((card) => {
      const others = backs.filter((b) => b !== card.back.trim()).sort((a, b) => Math.abs(a.length - card.back.length) - Math.abs(b.length - card.back.length))
      const options = shuffle([card.back.trim(), ...shuffle(others.slice(0, 6), rand).slice(0, 3)], rand)
      return { card, options, answer: options.indexOf(card.back.trim()) }
    })
}
