// Clasificador del asistente (W-151.12): los n-gramas son los de scikit-learn y, con las preguntas de
// la evaluación (W-151.1) y las variantes apartadas, las dos capas juntas dan exactamente lo que midió
// ml/assistant/train.py --export (public/assistant/model/index.json).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { OFF_TOPIC, clarify, classify, combine, intentOf, loadModel, ngrams, normalizeText, type Decision, type ModelJson } from '../../../../src/features/assistant/core/classifier'
import { reply } from '../../../../src/features/assistant/core/reply'
import { buildIndex, search, type Kb } from '../../../../src/features/assistant/core/engine'
import { CONTROL_EN, CONTROL_ERRORES, CONTROL_ES, CONTROL_OTHER, EVAL_EN, EVAL_ES, type EvalCase } from './eval/cases'
import { EVAL_OTHER } from './eval/cases-otros'

const root = process.cwd()
const read = (...p: string[]) => readFileSync(join(root, ...p), 'utf-8')

describe('n-gramas como scikit-learn', () => {
  it('normaliza como train.py', () => {
    expect(normalizeText('  ¿Cómo  UNO_dos PDF‽ ')).toBe('como uno dos pdf')
    expect(normalizeText('ポモドーロ、タイマー')).toBe('ポモドーロ タイマー')
  })

  it('char_wb: dentro de cada palabra con espacios alrededor; una palabra corta va una vez', () => {
    expect(ngrams('ab', 'char_wb', [2, 4])).toEqual([' a', 'ab', 'b ', ' ab', 'ab ', ' ab '])
  })

  it('char: sobre todo el texto, por puntos de código', () => {
    expect(ngrams('a b', 'char', [1, 2])).toEqual(['a', ' ', 'b', 'a ', ' b'])
    expect(ngrams('😀x', 'char', [1, 2])).toEqual(['😀', 'x', '😀x'])
  })

  it('palabras: sueltas y de a dos', () => {
    expect(ngrams('unir pdf ya', 'word', [1, 2])).toEqual(['unir', 'pdf', 'ya', 'unir pdf', 'pdf ya'])
  })
})

describe('regla de las dos capas', () => {
  const classes = new Set(['tool:comprimir-pdf', 'tool:unir-pdf', 'precio'])
  const rule = { hi: 10, lo: 5, dis: 2 }
  it.each<[string, { id?: string; confident: boolean }, { intent: string; ratio: number }, Decision]>([
    ['la capa 3 muy segura gana', { id: 'precio', confident: true }, { intent: 'tool:unir-pdf', ratio: 12 }, { layer: 3, id: 'tool:unir-pdf' }],
    ['la capa 1 segura y de acuerdo', { id: 'tool:unir-pdf:faq2', confident: true }, { intent: 'tool:unir-pdf', ratio: 3 }, { layer: 1, id: 'tool:unir-pdf:faq2' }],
    ['se contradicen: no responde', { id: 'precio', confident: true }, { intent: 'tool:unir-pdf', ratio: 3 }, null],
    ['la capa 1 segura y la 3 sin opinión', { id: 'precio', confident: true }, { intent: 'tool:unir-pdf', ratio: 1.5 }, { layer: 1, id: 'precio' }],
    ['la capa 1 no sabe: responde la 3', { confident: false }, { intent: 'precio', ratio: 6 }, { layer: 3, id: 'precio' }],
    ['ninguna está segura', { id: 'precio', confident: false }, { intent: 'precio', ratio: 4 }, null],
  ])('%s', (_, l1, l3, expected) => expect(combine(l1, l3, rule, classes)).toEqual(expected))

  it('pregunta entre la opción del buscador y la del modelo solo si el modelo no está perdido', () => {
    const l3 = { intent: 'tool:unir-pdf', ratio: 1.5, second: 'precio', p1: 0.2, p2: 0.15 }
    expect(clarify('tool:comprimir-pdf:faq1', l3, { ...rule, ask: 0.3 }, classes)).toEqual(['tool:comprimir-pdf:faq1', 'tool:unir-pdf'])
    expect(clarify('tool:unir-pdf', l3, { ...rule, ask: 0.3 }, classes)).toEqual(['tool:unir-pdf'])
    expect(clarify(undefined, { ...l3, p1: 0.1, p2: 0.1 }, { ...rule, ask: 0.3 }, classes)).toEqual([])
  })

  it('une las preguntas frecuentes y los alias a su herramienta', () => {
    expect(intentOf('tool:comprimir-pdf:faq3', classes)).toBe('tool:comprimir-pdf')
    expect(intentOf('comprimir-pdf', classes)).toBe('tool:comprimir-pdf')
    expect(intentOf('desconocida', classes)).toBeUndefined()
  })
})

// ── Paridad con Python y control de las dos capas ──
type Tally = { n: number; top1: number; wrong: number }
const summary = JSON.parse(read('public/assistant/model/index.json')) as { ratio: number; expected: Record<string, Tally> }

const sets: Record<string, EvalCase[]> = { es: EVAL_ES, en: EVAL_EN, ...EVAL_OTHER, 'control-es': CONTROL_ES, 'control-en': CONTROL_EN }
for (const [lang, cases] of Object.entries(CONTROL_OTHER)) sets[`control-${lang}`] = cases
for (const [lang, cases] of Object.entries(CONTROL_ERRORES)) sets[`control-errores-${lang}`] = cases
const langOf = (set: string) => set.replace(/^(control-(errores-)?|variantes-)/, '')
const LANGS = [...new Set(Object.keys(sets).map(langOf))]
for (const lang of LANGS) {
  const rows = read('ml', 'assistant', 'data', `${lang}.jsonl`)
    .trim()
    .split('\n')
    .map((l) => JSON.parse(l) as { text: string; intent: string; split: string })
  sets[`variantes-${lang}`] = rows.filter((r) => r.split === 'eval').map((r) => [r.text, [r.intent], 'herramienta'])
}

/**
 * Suma una respuesta (o su ausencia) con las reglas de W-151.1: fuera de tema acierta si no responde o si
 * dice que no es su tema; decirlo ante una pregunta de DocuSmart es equivocarse (como train.py).
 */
function count(t: Tally, accepted: string[], id: string | undefined, classes: ReadonlySet<string>): void {
  t.n++
  if (!accepted.length) return void t[id && id !== OFF_TOPIC ? 'wrong' : 'top1']++
  if (!id) return
  const ok = new Set(accepted.map((a) => intentOf(a, classes)))
  t[accepted.includes(id) || ok.has(intentOf(id, classes)) ? 'top1' : 'wrong']++
}

const models = Object.fromEntries(LANGS.map((l) => [l, loadModel(JSON.parse(read('public', 'assistant', 'model', `${l}.json`)) as ModelJson)]))

describe('paridad con train.py (W-151.12)', () => {
  it('evalúa los mismos conjuntos', () => expect(Object.keys(sets).sort()).toEqual(Object.keys(summary.expected).sort()))

  it.each(LANGS)('%s: la capa 3 acierta y se equivoca igual que en Python', (lang) => {
    const model = models[lang]
    for (const [name, cases] of Object.entries(sets).filter(([n]) => langOf(n) === lang)) {
      const got = { n: 0, top1: 0, wrong: 0 }
      for (const [q, accepted] of cases) {
        const c = classify(model, q)
        count(got, accepted, c.ratio >= summary.ratio ? c.intent : undefined, model.known)
      }
      expect(got, name).toEqual(summary.expected[name])
    }
  })
})

describe('las dos capas juntas no empeoran al buscador solo (W-151.11)', () => {
  // Se calcula con la base actual: si un cambio en la base o en el modelo hace que juntas acierten
  // menos o se equivoquen más que el buscador solo en la evaluación de W-151.1, falla.
  const one = { n: 0, top1: 0, wrong: 0 }
  const both = { n: 0, top1: 0, wrong: 0 }
  for (const lang of LANGS) {
    const model = models[lang]
    const index = buildIndex(JSON.parse(read('public', 'assistant', `${lang}.json`)) as Kb)
    for (const [name, cases] of Object.entries(sets)) {
      if (langOf(name) !== lang || name.startsWith('variantes-')) continue
      for (const [q, accepted] of cases) {
        const out = search(index, q, { limit: 1 })
        const id1 = out.results[0]?.entry.id
        const d = combine({ id: id1, confident: out.confident }, classify(model, q), model.rule, model.known)
        count(one, accepted, out.confident ? id1 : undefined, model.known)
        count(both, accepted, d?.id, model.known)
      }
    }
  }
  it('aciertan al menos lo mismo', () => expect(both.top1).toBeGreaterThanOrEqual(one.top1))
  it('se equivocan como mucho lo mismo', () => expect(both.wrong).toBeLessThanOrEqual(one.wrong))
  it('con la regla publicada: más de 3 puntos de mejora y menos de la mitad de los errores', () => {
    expect(both.top1 - one.top1).toBeGreaterThan(0.03 * one.n)
    expect(both.wrong).toBeLessThan(one.wrong * 0.5)
  })
})

describe('«¿Te refieres a…?» (W-151.12)', () => {
  // En los «no sé» de las dos capas juntas: cuántas veces pregunta, si la buena está entre las opciones
  // y que nunca pregunte ante algo fuera de tema.
  let asked = 0
  let hit = 0
  let offTopic = 0
  let badReply = 0
  for (const lang of LANGS) {
    const model = models[lang]
    const index = buildIndex(JSON.parse(read('public', 'assistant', `${lang}.json`)) as Kb)
    for (const [name, cases] of Object.entries(sets)) {
      if (langOf(name) !== lang) continue
      for (const [q, accepted] of cases) {
        const out = search(index, q, { limit: 1 })
        const l3 = classify(model, q)
        if (combine({ id: out.results[0]?.entry.id, confident: out.confident }, l3, model.rule, model.known)) continue
        const options = clarify(out.results[0]?.entry.id, l3, model.rule, model.known)
        if (!options.length) continue
        asked++
        if (!accepted.length) offTopic++
        const ok = new Set(accepted.map((a) => intentOf(a, model.known)))
        if (options.some((id) => accepted.includes(id) || ok.has(intentOf(id, model.known)))) hit++
        // El panel recibe esas mismas opciones (una o dos).
        const r = reply(index, q, undefined, model)
        if (r.kind !== 'fallback' || !r.clarify || r.suggestions.length < 1 || r.suggestions.length > 2) badReply++
      }
    }
  }
  it('pregunta en una buena parte de los «no sé»', () => expect(asked).toBeGreaterThan(50))
  it('la buena está entre las opciones al menos 7 de cada 10 veces', () => expect(hit / asked).toBeGreaterThanOrEqual(0.7))
  it('nunca pregunta ante algo fuera de tema', () => expect(offTopic).toBe(0))
  it('reply devuelve esas opciones al panel', () => expect(badReply).toBe(0))
})
