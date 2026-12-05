import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { GESTURE_MS, gestureNow, replyGesture } from '../../../../src/features/assistant/core/smarthyGesture'
import { KB_LANGS } from '../../../../src/features/assistant/core/reply'

describe('Smarthy hace el gesto de lo que dice (W-160.8)', () => {
  it('saluda al decir hola, al presentarse y al despedirse', () => {
    for (const entryId of ['hola', 'quien-eres', 'adios']) expect(replyGesture({ entryId }), entryId).toBe('wave')
  })

  it('se ríe con un agradecimiento', () => {
    expect(replyGesture({ entryId: 'gracias' })).toBe('laugh')
  })

  it('señala la tarjeta «Hacer», aunque la entrada sea otra', () => {
    expect(replyGesture({ entryId: 'tool:comprimir-pdf', plan: true })).toBe('point')
    expect(replyGesture({ plan: true })).toBe('point')
  })

  it('el resto empieza directo con los gestos de hablar', () => {
    expect(replyGesture({ entryId: 'tool:unir-pdf' })).toBeNull()
    expect(replyGesture({ entryId: 'eres-ia' })).toBeNull()
    expect(replyGesture({})).toBeNull()
  })

  it('el gesto dura GESTURE_MS desde que llega la respuesta', () => {
    expect(gestureNow('wave', 1000, 1000)).toBe('wave')
    expect(gestureNow('wave', 1000, 1000 + GESTURE_MS - 1)).toBe('wave')
    expect(gestureNow('wave', 1000, 1000 + GESTURE_MS)).toBeNull()
    expect(gestureNow('wave', 1000, 999)).toBeNull()
    expect(gestureNow(null, 1000, 1000)).toBeNull()
  })

  it('las entradas que hacen gesto existen en la base de los 12 idiomas', () => {
    for (const lang of KB_LANGS) {
      const kb = JSON.parse(readFileSync(resolve(__dirname, `../../../../public/assistant/${lang}.json`), 'utf8'))
      const ids = new Set(JSON.stringify(kb).match(/"id":"[^"]+"/g)?.map((m) => m.slice(6, -1)))
      for (const id of ['hola', 'quien-eres', 'adios', 'gracias']) expect(ids.has(id), `${lang}: ${id}`).toBe(true)
    }
  })
})
