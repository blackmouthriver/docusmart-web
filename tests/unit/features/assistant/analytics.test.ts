// Analítica del asistente con consentimiento (W-151.18): solo ids. Qué capa respondió, qué se propuso, si
// se eligió una opción de «¿Te refieres a…?» y si lo que dejó listo terminó bien. Nunca lo que escribió la
// persona ni nombres de archivo.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const track = vi.fn()
vi.mock('../../../../src/shared/platform/analytics', () => ({ track: (...a: unknown[]) => track(...a) }))

const { ASSISTED_MAX_AGE_MS, reportAssistedOutcome, setToolOptions, takeToolOptions } = await import('../../../../src/shared/files/toolOptions')

class MemoryStorage {
  private m = new Map<string, string>()
  getItem = (k: string) => this.m.get(k) ?? null
  setItem = (k: string, v: string) => void this.m.set(k, v)
  removeItem = (k: string) => void this.m.delete(k)
}

describe('¿terminó bien lo que dejó listo el asistente?', () => {
  beforeEach(() => {
    vi.stubGlobal('sessionStorage', new MemoryStorage())
    track.mockClear()
    reportAssistedOutcome(true) // limpia lo anotado por otra prueba
    track.mockClear()
  })
  afterEach(() => vi.unstubAllGlobals())

  it('registra el resultado una sola vez, con la herramienta', () => {
    setToolOptions('comprimir-pdf', { targetSize: 1024 }, 1000)
    expect(takeToolOptions('comprimir-pdf', 2000)).toEqual({ targetSize: 1024 })
    reportAssistedOutcome(true, null, 3000)
    reportAssistedOutcome(true, null, 4000)
    expect(track).toHaveBeenCalledTimes(1)
    expect(track).toHaveBeenCalledWith('assistant_plan_done', { tool: 'comprimir-pdf' })
  })

  it('un error se registra con el id de su explicación (nunca el mensaje)', () => {
    setToolOptions('comprimir-pdf', { targetSize: 1024 }, 1000)
    takeToolOptions('comprimir-pdf', 2000)
    reportAssistedOutcome(false, 'pdf-protegido', 3000)
    expect(track).toHaveBeenCalledWith('assistant_plan_error', { tool: 'comprimir-pdf', error: 'pdf-protegido' })
  })

  it('no atribuye al asistente lo que pasa sin sus opciones o mucho después', () => {
    reportAssistedOutcome(true, null, 1000)
    setToolOptions('rotar-pdf', { angle: '90' }, 1000)
    takeToolOptions('rotar-pdf', 2000)
    reportAssistedOutcome(true, null, 2000 + ASSISTED_MAX_AGE_MS + 1)
    expect(track).not.toHaveBeenCalled()
  })
})

describe('los eventos del asistente llevan solo ids', () => {
  // Claves permitidas en los parámetros de track() del asistente. Si se agrega otra, que sea un id o un número.
  const ALLOWED = new Set(['screen', 'answer_id', 'layer', 'clarify', 'tool', 'steps', 'memory', 'position', 'value', 'kind', 'target', 'error'])
  const files = ['src/features/assistant/ui/AssistantPanel.tsx', 'src/shared/files/toolOptions.ts']
  it.each(files)('%s', (file) => {
    const src = readFileSync(join(process.cwd(), file), 'utf-8')
    const calls = [...src.matchAll(/track\(\s*[^,]+,\s*(?:ok \? )?\{([^}]*)\}/g)]
    expect(calls.length).toBeGreaterThan(0)
    for (const [, body] of calls) {
      const keys = body
        .split(',')
        .map((part) => part.trim().split(':')[0].replace(/^\.\.\..*/, '').trim())
        .filter(Boolean)
      for (const k of keys) expect(ALLOWED.has(k), `${file}: «${k}» no es un id permitido`).toBe(true)
      // Nunca lo escrito ni nombres de archivo.
      expect(body).not.toMatch(/\b(q|text|question|user|name|file)\b\s*[,}:]?/)
    }
  })
})

describe('de qué capa salió cada respuesta', () => {
  it('buscador, modelo o memoria', async () => {
    const { buildIndex } = await import('../../../../src/features/assistant/core/engine')
    const { loadModel } = await import('../../../../src/features/assistant/core/classifier')
    const { reply } = await import('../../../../src/features/assistant/core/reply')
    const read = (...p: string[]) => JSON.parse(readFileSync(join(process.cwd(), ...p), 'utf-8'))
    const index = buildIndex(read('public', 'assistant', 'es.json'))
    const model = loadModel(read('public', 'assistant', 'model', 'es.json'))
    const source = (q: string, m?: typeof model) => {
      const r = reply(index, q, undefined, m)
      return r.kind === 'answer' ? r.source : r.kind
    }
    expect(source('comprimir pdf')).toBe('search')
    // Con el modelo muy seguro, responde él (regla de las dos capas).
    expect(source('comprimir pdf', model)).toBe('model')
    // El buscador no la entiende; el modelo sí.
    expect(source('como me comunico con ustedes')).toBe('fallback')
    expect(source('como me comunico con ustedes', model)).toBe('model')
  })
})
