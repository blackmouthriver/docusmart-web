// Datos de entrenamiento del clasificador del asistente (W-151.9): están al día con la base y las
// variantes, y ninguna variante escrita a mano copia una pregunta de la evaluación de W-151.1 (si
// no, el acierto medido sería falso).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
// @ts-expect-error módulo de Node sin tipos
import { buildAll, DATA_DIR, LANGS, normalize } from '../../../ml/assistant/build-data.mjs'
import { CONTROL_EN, CONTROL_ERRORES, CONTROL_ES, CONTROL_OTHER, EVAL_EN, EVAL_ES, type EvalCase } from '../features/assistant/eval/cases'
import { EVAL_OTHER } from '../features/assistant/eval/cases-otros'

type Row = { text: string; intent: string; source: 'base' | 'manual'; split: 'train' | 'eval' }

const files: Record<string, string> = await buildAll()
const rows = (lang: string): Row[] =>
  files[`${lang}.jsonl`]
    .trim()
    .split('\n')
    .map((l) => JSON.parse(l) as Row)

const evalByLang: Record<string, EvalCase[]> = {}
const addCases = (lang: string, cases: EvalCase[]) => (evalByLang[lang] = [...(evalByLang[lang] ?? []), ...cases])
addCases('es', [...EVAL_ES, ...CONTROL_ES])
addCases('en', [...EVAL_EN, ...CONTROL_EN])
for (const sets of [EVAL_OTHER, CONTROL_OTHER, CONTROL_ERRORES]) for (const [lang, cases] of Object.entries(sets)) addCases(lang, cases)

describe('datos del asistente (W-151.9)', () => {
  it('los archivos de ml/assistant/data están al día (node ml/assistant/build-data.mjs)', () => {
    for (const [name, text] of Object.entries(files)) expect(readFileSync(join(DATA_DIR, name), 'utf8').replace(/\r\n/g, '\n'), name).toBe(text)
  })

  it.each(LANGS as string[])('%s: ninguna variante copia una pregunta de la evaluación', (lang) => {
    const asked = new Set((evalByLang[lang] ?? []).map(([q]) => normalize(q)))
    const copies = rows(lang).filter((r) => r.source === 'manual' && asked.has(normalize(r.text)))
    expect(copies.map((r) => r.text)).toEqual([])
  })

  it('cada idioma tiene las mismas intenciones y las variantes dejan una parte para evaluar', () => {
    const intents = JSON.parse(files['intents.json']).intents as string[]
    expect(intents.length).toBeGreaterThan(100)
    for (const lang of LANGS as string[]) {
      const r = rows(lang)
      expect(new Set(r.map((x) => x.intent)).size, lang).toBe(intents.length)
      const manual = r.filter((x) => x.source === 'manual')
      if (!manual.length) continue
      const share = manual.filter((x) => x.split === 'eval').length / manual.length
      expect(share, lang).toBeGreaterThan(0.08)
      expect(share, lang).toBeLessThan(0.25)
      // Las preguntas de la base siempre son para entrenar.
      expect(r.filter((x) => x.source === 'base' && x.split === 'eval')).toEqual([])
    }
  })

  it('es y en tienen variantes escritas a mano para todas las intenciones', () => {
    const intents = JSON.parse(files['intents.json']).intents as string[]
    for (const lang of ['es', 'en']) {
      const covered = new Set(rows(lang).filter((x) => x.source === 'manual').map((x) => x.intent))
      expect(intents.filter((i) => !covered.has(i)), lang).toEqual([])
    }
  })
})
