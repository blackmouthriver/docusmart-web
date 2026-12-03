// El asistente conoce las secciones nuevas de Modo Estudio: Tarjetas y Citas (W-134).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { loadModel, type ModelJson } from '../../../../src/features/assistant/core/classifier'
import { buildIndex, type Kb } from '../../../../src/features/assistant/core/engine'
import { reply } from '../../../../src/features/assistant/core/reply'

const read = (...p: string[]) => JSON.parse(readFileSync(join(process.cwd(), ...p), 'utf-8'))

describe.each([
  ['es', ['cómo hago tarjetas para estudiar', 'quiero hacer un cuestionario con mis apuntes'], ['cómo cito un libro en apa', 'necesito la bibliografía en formato ieee']],
  ['en', ['how do i make flashcards', 'turn my notes into a quiz'], ['how do i cite a website in apa', 'make a bibliography']],
])('%s', (lang, cards, cites) => {
  const index = buildIndex(read('public', 'assistant', `${lang}.json`) as Kb)
  const model = loadModel(read('public', 'assistant', 'model', `${lang}.json`) as ModelJson)
  const answer = (q: string) => {
    const r = reply(index, q, undefined, model)
    return r.kind === 'answer' ? r.entry.id : r.kind
  }
  it.each(cards)('«%s» → Tarjetas', (q) => expect(answer(q)).toBe('tarjetas'))
  it.each(cites)('«%s» → Citas', (q) => expect(answer(q)).toBe('citas'))
  it('las respuestas llevan a cada sección', () => {
    expect(index.byId.get('tarjetas')?.actions?.[0]).toMatchObject({ href: '/app/#/estudio/tarjetas', app: 'estudio/tarjetas' })
    expect(index.byId.get('citas')?.actions?.[0]).toMatchObject({ href: '/app/#/estudio/citas', app: 'estudio/citas' })
  })
})
