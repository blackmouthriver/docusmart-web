/**
 * Memoria corta del asistente: entiende seguimientos de lo que se acaba de hablar.
 *  - «ahora comprímelo» después de Unir PDF → Comprimir PDF (no Comprimir imagen ni video).
 *  - «¿y a Excel?» después de PDF a Word → PDF a Excel.
 *  - «¿y a 1 mega?» después de la tarjeta de Comprimir PDF → la misma herramienta con el dato nuevo.
 *
 * Solo recuerda la última herramienta de la conversación (o la de la pantalla), en la memoria del panel:
 * nada se guarda ni se envía. Y solo entra en juego con preguntas cortas que, sin memoria, no se entienden
 * o apuntan a otro tipo de archivo: el resto se responde como siempre.
 *
 * El tipo de archivo de cada herramienta sale de su nombre («pdf-a-word»: entra PDF, sale Word), igual
 * en los 12 idiomas.
 */
import { search, type Index, type KbEntry } from './engine'
import { withoutPronouns, type Lexicon } from './parser'
import { normalizeForSearch } from '../../../shared/i18n/search'

export type Kind = 'pdf' | 'image' | 'video' | 'audio' | 'word' | 'excel' | 'powerpoint' | 'csv' | 'text' | 'archive' | 'other'

/** Palabras de los nombres de las herramientas que dicen el tipo de archivo. */
const WORD_KIND: Record<string, Kind> = {
  pdf: 'pdf',
  pdfa: 'pdf',
  imagen: 'image',
  imagenes: 'image',
  foto: 'image',
  fondo: 'image',
  jpg: 'image',
  jpeg: 'image',
  png: 'image',
  webp: 'image',
  gif: 'image',
  avif: 'image',
  bmp: 'image',
  ico: 'image',
  svg: 'image',
  tiff: 'image',
  heic: 'image',
  qr: 'image',
  video: 'video',
  videos: 'video',
  mp3: 'audio',
  audio: 'audio',
  word: 'word',
  docx: 'word',
  excel: 'excel',
  xlsx: 'excel',
  powerpoint: 'powerpoint',
  pptx: 'powerpoint',
  csv: 'csv',
  texto: 'text',
  textos: 'text',
  palabras: 'text',
  archivos: 'archive',
}

/** Las que no se deducen del nombre. */
const SPECIAL: Record<string, { input: Kind; output: Kind }> = {
  'escanear-documento': { input: 'image', output: 'pdf' },
  'crear-codigo-qr': { input: 'other', output: 'image' },
  'cuenta-de-cobro': { input: 'other', output: 'pdf' },
  'hoja-de-vida': { input: 'other', output: 'pdf' },
  'extraer-imagenes-pdf': { input: 'pdf', output: 'image' },
  'recortar-audio-video': { input: 'video', output: 'video' },
}

const kindOf = (words: string): Kind => {
  // La última palabra que dice un tipo: «marca-de-agua-imagen» → imagen; «recortar-audio-video» → video.
  const found = words.split('-').map((w) => WORD_KIND[w]).filter((k): k is Kind => !!k)
  return found.at(-1) ?? 'other'
}

/** Qué tipo de archivo recibe y qué tipo entrega una herramienta. */
export function toolKinds(slug: string): { input: Kind; output: Kind } {
  if (SPECIAL[slug]) return SPECIAL[slug]
  const m = /^(.+?)-a-(.+)$/.exec(slug)
  if (m) return { input: kindOf(m[1]), output: kindOf(m[2]) }
  const k = kindOf(slug)
  return { input: k, output: k }
}

/** La herramienta de una respuesta de la base (la suya, o la de una respuesta general que se llama igual). */
export function toolOfEntry(index: Index, entry: Pick<KbEntry, 'id' | 'tool'>): string | undefined {
  if (entry.tool) return entry.tool
  return index.byId.has(`tool:${entry.id}`) ? entry.id : undefined
}

/** Preguntas de hasta tantas palabras se consideran posibles seguimientos. */
export const FOLLOW_UP_WORDS = 6
/** Una candidata cuenta si saca al menos esta parte del puntaje de la mejor. */
const MIN_SHARE = 0.5

const words = (q: string) => q.trim().split(/\s+/).filter(Boolean).length
const isShort = (q: string) => words(q) <= FOLLOW_UP_WORDS || !/\s/.test(q.trim())

/**
 * Con la última herramienta de la conversación, la herramienta que corresponde a un seguimiento corto, o
 * undefined si no es un seguimiento o la respuesta de siempre ya sirve. `answered`: la herramienta que
 * daría la respuesta de siempre (undefined si no hay respuesta o no es de una herramienta).
 */
export function followUpTool(index: Index, query: string, last: string | undefined, answered: { tool?: string; general?: boolean }, lex?: Lexicon): string | undefined {
  if (!last || !isShort(query)) return undefined
  // Una respuesta general («¿es gratis?») no se toca.
  if (answered.general) return undefined
  const prev = toolKinds(last)
  // Si la respuesta de siempre ya trabaja con el archivo de lo anterior, está bien.
  if (answered.tool) {
    const k = toolKinds(answered.tool).input
    if (k === prev.output || k === prev.input) return undefined
  }
  // «comprímelo» → «compri»: el buscador completa la palabra.
  const out = search(index, withoutPronouns(query, lex), { limit: 15 })
  const best = out.results[0]?.score ?? 0
  if (!best) return undefined
  const candidates = out.results.filter((r) => r.score >= MIN_SHARE * best).map((r) => toolOfEntry(index, r.entry))
  // Primero lo que sigue con el resultado («ahora comprímelo»); si no, otra cosa con el mismo archivo («¿y a Excel?»).
  const pick = (kind: Kind) => candidates.find((t): t is string => !!t && toolKinds(t).input === kind)
  const tool = (prev.output !== 'other' ? pick(prev.output) : undefined) ?? (prev.input !== 'other' ? pick(prev.input) : undefined)
  if (!tool || tool === answered.tool) return undefined
  // Formatos nombrados en la pregunta: con dos o más («pasar png a jpeg») no es un seguimiento, es un pedido
  // completo; con uno («¿y a Excel?»), tiene que ser el que entrega la herramienta elegida.
  const named = normalizeForSearch(query)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => FORMAT_WORDS.has(w))
  if (named.length > 1) return undefined
  if (named.length === 1 && toolKinds(tool).output !== WORD_KIND[named[0]]) return undefined
  return tool
}

/** Palabras de formato que puede escribir la persona (no las de tipo general como «imagen» o «archivos»). */
const FORMAT_WORDS = new Set(['pdf', 'jpg', 'jpeg', 'png', 'webp', 'gif', 'avif', 'bmp', 'ico', 'svg', 'tiff', 'heic', 'mp3', 'word', 'docx', 'excel', 'xlsx', 'powerpoint', 'pptx', 'csv'])

/**
 * La respuesta a un seguimiento: la herramienta que corresponde según lo anterior, o la respuesta de siempre.
 * `last`: la última herramienta de la conversación o, si no hay, la de la pantalla.
 */
export function rememberReply<R extends { kind: string; entry?: KbEntry }>(index: Index, query: string, normal: R, last: string | undefined, lex: Lexicon | undefined, answer: (entry: KbEntry) => R): R {
  const tool = normal.kind === 'answer' && normal.entry ? toolOfEntry(index, normal.entry) : undefined
  const general = normal.kind === 'answer' && !tool
  const next = followUpTool(index, query, last, { tool, general }, lex)
  const entry = next ? index.byId.get(`tool:${next}`) : undefined
  if (!entry) return normal
  // Si la pregunta nombra lo que distingue a la respuesta de siempre («comprimir video» estando en Unir PDF),
  // la persona fue explícita: se respeta.
  if (normal.kind === 'answer' && normal.entry && tool && namesOwnTool(query, normal.entry, entry)) return normal
  return answer(entry)
}

/** ¿La pregunta incluye una palabra del nombre de `own` que no está en el de `other`? («video» en Comprimir video frente a Comprimir PDF). */
function namesOwnTool(query: string, own: KbEntry, other: KbEntry): boolean {
  const split = (s: string) => normalizeForSearch(s).split(/[\s\p{P}]+/u).filter((w) => w.length > 1)
  const theirs = new Set(split(other.q[0]))
  const q = normalizeForSearch(query)
  return split(own.q[0]).some((w) => !theirs.has(w) && q.includes(w))
}

/**
 * «¿y a 1 mega?» después de una tarjeta de Comprimir PDF: el pedido corto con el nombre de la herramienta
 * anterior, si así sale una tarjeta de esa misma herramienta. `planFor` se recibe para no depender de plan.ts.
 */
export function followUpPlan<P extends { action: { tool: string } }>(index: Index, query: string, last: string | undefined, planFor: (text: string) => P | null): P | null {
  if (!last || !isShort(query)) return null
  const name = index.byId.get(`tool:${last}`)?.q[0]
  if (!name) return null
  const plan = planFor(`${query} ${name}`)
  return plan && plan.action.tool === last ? plan : null
}
