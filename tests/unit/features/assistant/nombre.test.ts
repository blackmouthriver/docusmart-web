// Llamar a Smarthy por su nombre no cambia la respuesta; preguntar por Smarthy sí la responde (W-160.4).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { loadModel, type ModelJson } from '../../../../src/features/assistant/core/classifier'
import { buildIndex, type Kb } from '../../../../src/features/assistant/core/engine'
import { withoutName } from '../../../../src/features/assistant/core/name'
import { reply } from '../../../../src/features/assistant/core/reply'
import { CONTROL_EN, CONTROL_ES, CONTROL_OTHER, EVAL_EN, EVAL_ES, type EvalCase } from './eval/cases'
import { EVAL_OTHER } from './eval/cases-otros'

const read = (...p: string[]) => JSON.parse(readFileSync(join(process.cwd(), ...p), 'utf-8'))
const load = (lang: string) => {
  const index = buildIndex(read('public', 'assistant', `${lang}.json`) as Kb)
  const model = loadModel(read('public', 'assistant', 'model', `${lang}.json`) as ModelJson)
  const answer = (q: string) => {
    const r = reply(index, withoutName(index, q), undefined, model)
    return r.kind === 'answer' ? r.entry.id : r.kind === 'fallback' && r.clarify ? 'clarify' : r.kind
  }
  return { index, answer }
}

describe('quitar el nombre', () => {
  const { index } = load('es')
  it.each([
    ['Smarthy, ¿es gratis?', 'es gratis?'],
    ['comprime este pdf a 1,5 mb, smarthy', 'comprime este pdf a 1,5 mb'],
    ['oye SMARTHY une estos pdf', 'oye une estos pdf'],
    ['¿Smarthy, cómo firmo un PDF?', 'cómo firmo un PDF?'],
  ])('«%s» → «%s»', (q, want) => expect(withoutName(index, q)).toBe(want))
  it.each(['¿Quién es Smarthy?', 'qué es smarthy', 'Smarthy', '¿eres Smarthy?', 'es gratis'])('«%s» queda igual', (q) => expect(withoutName(index, q)).toBe(q))
})

// Preguntas sobre Smarthy en cada idioma (las de la base) → «quien-eres».
describe.each([
  ['es', '¿Quién es Smarthy?'],
  ['en', 'What is Smarthy?'],
  ['pt', 'Quem é Smarthy?'],
  ['fr', 'Qui est Smarthy ?'],
  ['it', 'Chi è Smarthy?'],
  ['de', 'Wer ist Smarthy?'],
  ['ca', 'Qui és Smarthy?'],
  ['eu', 'Nor da Smarthy?'],
  ['ru', 'Кто такой Smarthy?'],
  ['ja', 'Smarthyとは？'],
  ['ko', 'Smarthy는 누구예요?'],
  ['zh', 'Smarthy是谁？'],
])('%s', (lang, about) => {
  it(`«${about}» responde quién es`, () => expect(load(lang).answer(about)).toBe('quien-eres'))
})

it('llamarlo por su nombre no cambia ninguna respuesta de la evaluación (W-151.1)', () => {
  const sets: Record<string, EvalCase[]> = { es: [...EVAL_ES, ...CONTROL_ES], en: [...EVAL_EN, ...CONTROL_EN] }
  for (const [l, c] of Object.entries(EVAL_OTHER)) sets[l] = [...c, ...(CONTROL_OTHER[l] ?? [])]
  const changed: string[] = []
  for (const [lang, cases] of Object.entries(sets)) {
    const { answer } = load(lang)
    for (const [q] of cases) {
      const base = answer(q)
      for (const v of [`Smarthy, ${q}`, `${q} smarthy`]) if (answer(v) !== base) changed.push(`${lang}: ${v}`)
    }
  }
  expect(changed).toEqual([])
}, 60_000)

it('«hola Smarthy» y «gracias, Smarthy» siguen siendo saludo y agradecimiento', () => {
  const { answer } = load('es')
  expect(answer('hola Smarthy')).toBe('hola')
  expect(answer('gracias, Smarthy')).toBe('gracias')
  expect(answer('adiós Smarthy')).toBe('adios')
})
