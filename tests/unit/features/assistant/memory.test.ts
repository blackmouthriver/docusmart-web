// Memoria corta del asistente: seguimientos de lo que se acaba de hablar.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildIndex, type Kb } from '../../../../src/features/assistant/core/engine'
import { followUpPlan, rememberReply, toolKinds } from '../../../../src/features/assistant/core/memory'
import type { Lexicon } from '../../../../src/features/assistant/core/parser'
import { planFor } from '../../../../src/features/assistant/core/plan'
import { answerFor, reply } from '../../../../src/features/assistant/core/reply'

const MB = 1024 * 1024
const load = (lang: string) => {
  const kb = JSON.parse(readFileSync(join(process.cwd(), 'public', 'assistant', `${lang}.json`), 'utf-8')) as Kb & { parse?: Lexicon }
  return { kb, index: buildIndex(kb) }
}

describe('tipo de archivo de cada herramienta', () => {
  it.each([
    ['pdf-a-word', 'pdf', 'word'],
    ['imagen-a-pdf', 'image', 'pdf'],
    ['comprimir-video', 'video', 'video'],
    ['marca-de-agua-imagen', 'image', 'image'],
    ['video-a-mp3', 'video', 'audio'],
    ['escanear-documento', 'image', 'pdf'],
    ['comprimir-archivos', 'archive', 'archive'],
  ])('%s: entra %s, sale %s', (slug, input, output) => expect(toolKinds(slug)).toEqual({ input, output }))
})

describe('seguimientos (memoria corta)', () => {
  const answerTo = (lang: string, last: string | undefined, q: string) => {
    const { kb, index } = load(lang)
    const r = rememberReply(index, q, reply(index, q), last, kb.parse, (e) => answerFor(index, e))
    return r.kind === 'answer' ? r.entry.id : r.kind
  }

  it.each([
    ['es', 'unir-pdf', 'ahora comprímelo', 'tool:comprimir-pdf'],
    ['es', 'unir-pdf', 'y luego fírmalo', 'tool:firmar-pdf'],
    ['es', 'redimensionar-imagen', 'ahora comprímela', 'tool:comprimir-imagen'],
    ['es', 'pdf-a-word', '¿y a excel?', 'tool:pdf-a-excel'],
    ['es', 'comprimir-video', 'ahora córtalo', 'tool:recortar-audio-video'],
    ['en', 'unir-pdf', 'now compress it', 'tool:comprimir-pdf'],
    ['en', 'pdf-a-word', 'and to excel?', 'tool:pdf-a-excel'],
    ['en', 'redimensionar-imagen', 'now compress it', 'tool:comprimir-imagen'],
  ])('%s, después de %s: «%s» → %s', (lang, last, q, want) => expect(answerTo(lang, last, q)).toBe(want))

  it('no cambia lo que no es un seguimiento', () => {
    // Pregunta general, pedido explícito de otro tipo, pregunta larga y sin conversación previa.
    expect(answerTo('es', 'unir-pdf', '¿es gratis?')).toBe('precio')
    expect(answerTo('es', 'unir-pdf', 'comprimir video')).toBe(answerTo('es', undefined, 'comprimir video'))
    expect(answerTo('en', 'unir-pdf', 'compress a video')).toBe(answerTo('en', undefined, 'compress a video'))
    expect(answerTo('es', 'unir-pdf', 'como cancelo la suscripcion premium desde google play')).toBe(answerTo('es', undefined, 'como cancelo la suscripcion premium desde google play'))
    expect(answerTo('es', undefined, 'ahora comprímelo')).toBe('fallback')
  })

  it('«¿y a 1 mega?» después de la tarjeta de Comprimir PDF: la misma herramienta con el dato nuevo', () => {
    const { kb, index } = load('es')
    const plan = (q: string, last: string) => followUpPlan(index, q, last, (text) => planFor(index, kb, text))
    expect(planFor(index, kb, '¿y a 1 mega?')).toBeNull()
    expect(plan('¿y a 1 mega?', 'comprimir-pdf')?.action).toMatchObject({ tool: 'comprimir-pdf', options: { targetSize: MB } })
    expect(plan('y a 200 kb', 'comprimir-imagen')?.action).toMatchObject({ tool: 'comprimir-imagen', options: { targetSize: 200 * 1024 } })
    // Sin herramienta anterior, o si el dato no le sirve a esa herramienta, no hay tarjeta.
    expect(plan('¿y a 1 mega?', '')).toBeNull()
    expect(plan('¿y a 90 grados?', 'comprimir-pdf')).toBeNull()
  })
})

describe('formatos nombrados en la pregunta', () => {
  const answerTo = (lang: string, last: string | undefined, q: string) => {
    const kb = JSON.parse(readFileSync(join(process.cwd(), 'public', 'assistant', `${lang}.json`), 'utf-8')) as Kb & { parse?: Lexicon }
    const index = buildIndex(kb)
    const r = rememberReply(index, q, reply(index, q), last, kb.parse, (e) => answerFor(index, e))
    return r.kind === 'answer' ? r.entry.id : r.kind
  }
  it('«pasar png a jpeg» después de hablar de un PDF no se vuelve una herramienta de PDF', () => {
    expect(answerTo('es', 'comprimir-pdf', 'pasar png a jpeg')).toBe(answerTo('es', undefined, 'pasar png a jpeg'))
    expect(answerTo('en', 'unir-pdf', 'convert png to jpeg')).toBe(answerTo('en', undefined, 'convert png to jpeg'))
  })
  it('un solo formato, el que entrega la herramienta: sigue siendo un seguimiento', () => {
    expect(answerTo('es', 'pdf-a-word', '¿y a excel?')).toBe('tool:pdf-a-excel')
    expect(answerTo('es', 'pdf-a-word', 'y a xlsx')).not.toBe('tool:pdf-a-word')
  })
})
