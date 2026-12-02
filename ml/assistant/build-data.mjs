// Datos de entrenamiento del clasificador del asistente (W-151.9, capa 3).
//
// Para cada idioma junta:
//   - base: las preguntas que ya tiene la base del asistente (tools/assistant/<idioma>.mjs y las
//     páginas de cada herramienta), siempre para entrenar.
//   - manual: variantes escritas a mano en ml/assistant/variants/<idioma>.mjs. Una parte fija
//     (unos 15 %, elegida por un hash del texto) queda solo para evaluar.
// y escribe ml/assistant/data/<idioma>.jsonl (una frase por línea) e intents.json.
//
// Nunca entran datos de usuarios ni las preguntas de la evaluación de W-151.1 (la prueba
// tests/unit/ml/assistant-data.test.ts lo comprueba).
//
//   node ml/assistant/build-data.mjs           escribe los archivos
//   node ml/assistant/build-data.mjs --check   falla si no están al día
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { buildKb, KB_OWN } from '../../tools/assistant/build.mjs'

const here = dirname(fileURLToPath(import.meta.url))
export const DATA_DIR = join(here, 'data')
export const LANGS = Object.keys(KB_OWN)
/** Porcentaje de las variantes que queda solo para evaluar. */
export const EVAL_PERCENT = 15

/** Respuestas propias que hablan de una herramienta con otro nombre: se unen a ella. */
const ALIAS = { hash: 'tool:calcular-hash' }

/** Minúsculas, sin tildes ni signos y con un solo espacio: para comparar frases. */
export function normalize(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // solo tildes latinas: las marcas del japonés cambian la palabra
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .trim()
}

/** Intenciones del clasificador para la base de un idioma: id → preguntas de la base. */
export function baseIntents(kb) {
  const ids = new Set(kb.entries.map((e) => e.id))
  const intents = new Map()
  const add = (intent, qs) => intents.set(intent, [...(intents.get(intent) ?? []), ...qs])
  for (const e of kb.entries) {
    if (/^tool:[^:]+:faq\d+$/.test(e.id)) continue // las preguntas frecuentes se repiten entre herramientas
    if (e.id.startsWith('tool:')) add(e.id, e.q)
    else add(ALIAS[e.id] ?? (ids.has(`tool:${e.id}`) ? `tool:${e.id}` : e.id), e.q)
  }
  return intents
}

async function loadVariants(lang) {
  const path = join(here, 'variants', `${lang}.mjs`)
  return existsSync(path) ? (await import(/* @vite-ignore */ pathToFileURL(path).href)).default : {}
}

const isEval = (lang, text) => createHash('sha1').update(`${lang}\n${normalize(text)}`).digest().readUInt16BE(0) % 100 < EVAL_PERCENT

/** Filas de un idioma, sin repetidos (la primera aparición gana) y en orden estable. */
export async function buildLang(lang) {
  const intents = baseIntents(buildKb(lang))
  const variants = await loadVariants(lang)
  const rows = []
  const seen = new Map()
  const push = (text, intent, source) => {
    const key = normalize(text)
    if (!key) return
    const before = seen.get(key)
    if (before) {
      if (before !== intent && source === 'manual') throw new Error(`ml/assistant/variants/${lang}.mjs: «${text}» ya es de ${before}, no de ${intent}`)
      return
    }
    seen.set(key, intent)
    rows.push({ text: text.trim(), intent, source, split: source === 'manual' && isEval(lang, text) ? 'eval' : 'train' })
  }
  for (const [intent, qs] of intents) for (const q of qs) push(q, intent, 'base')
  for (const [intent, qs] of Object.entries(variants)) {
    if (!intents.has(intent)) throw new Error(`ml/assistant/variants/${lang}.mjs: la intención «${intent}» no existe`)
    for (const q of qs) push(q, intent, 'manual')
  }
  return rows
}

export async function buildAll() {
  const files = {}
  const summary = {}
  let names
  for (const lang of LANGS) {
    const rows = await buildLang(lang)
    const intents = [...new Set(rows.map((r) => r.intent))].sort()
    if (!names) names = intents
    else if (intents.join() !== names.join()) throw new Error(`${lang}: las intenciones no coinciden con las del español`)
    files[`${lang}.jsonl`] = rows.map((r) => JSON.stringify(r)).join('\n') + '\n'
    const count = (f) => rows.filter(f).length
    summary[lang] = { base: count((r) => r.source === 'base'), train: count((r) => r.source === 'manual' && r.split === 'train'), eval: count((r) => r.split === 'eval') }
  }
  files['intents.json'] = JSON.stringify({ intents: names, rows: summary }, null, 2) + '\n'
  return files
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes('--check')
  const files = await buildAll()
  const stale = []
  mkdirSync(DATA_DIR, { recursive: true })
  for (const [name, text] of Object.entries(files)) {
    const path = join(DATA_DIR, name)
    let old = null
    try {
      old = readFileSync(path, 'utf8')
    } catch {}
    if (old === text) continue
    if (check) stale.push(name)
    else writeFileSync(path, text)
  }
  if (stale.length) {
    console.error(`Datos del asistente desactualizados: ${stale.join(', ')}. Corre: node ml/assistant/build-data.mjs`)
    process.exit(1)
  }
  console.log(JSON.parse(files['intents.json']).rows)
}
