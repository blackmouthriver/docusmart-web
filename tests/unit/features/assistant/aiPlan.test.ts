// Pedidos complejos con la IA del navegador (W-151.14): solo acciones válidas del catálogo, a tiempo.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AI_PLAN_MS, aiPlanSystemPrompt, aiPlanTools, parseAiPlan } from '../../../../src/features/assistant/core/aiPlan'
import { buildIndex, type Kb } from '../../../../src/features/assistant/core/engine'
import { planFromAction } from '../../../../src/features/assistant/core/plan'

const MB = 1024 * 1024
const index = buildIndex(JSON.parse(readFileSync(join(process.cwd(), 'public', 'assistant', 'es.json'), 'utf-8')) as Kb)

describe('lo que devuelve la IA', () => {
  it('una acción válida se convierte en tarjeta', () => {
    const a = parseAiPlan('{"kind":"openTool","tool":"comprimir-pdf","options":{"targetSize":2097152},"useCurrentFile":true}')
    expect(a).toEqual({ kind: 'openTool', tool: 'comprimir-pdf', options: { targetSize: 2 * MB }, useCurrentFile: true })
    expect(planFromAction(index, a!)?.entry.id).toBe('tool:comprimir-pdf')
  })

  it('varios pasos, aunque venga entre ``` de markdown', () => {
    const a = parseAiPlan('```json\n{"kind":"chain","steps":[{"kind":"openTool","tool":"unir-pdf"},{"kind":"openTool","tool":"comprimir-pdf","options":{"targetSize":1048576}}]}\n```')
    expect(planFromAction(index, a!)?.steps?.map((s) => s.action.tool)).toEqual(['unir-pdf', 'comprimir-pdf'])
  })

  it.each([
    ['no es JSON', 'Claro, te ayudo a comprimir el PDF'],
    ['herramienta inventada', '{"kind":"openTool","tool":"hackear-pdf"}'],
    ['opción que la herramienta no acepta', '{"kind":"openTool","tool":"unir-pdf","options":{"angle":"90"}}'],
    ['valor fuera de rango', '{"kind":"openTool","tool":"comprimir-imagen","options":{"quality":500}}'],
    ['una explicación (eso lo responde la base)', '{"kind":"explain","entry":"none"}'],
    ['una contraseña', '{"kind":"openTool","tool":"proteger-pdf","options":{"password":"1234"}}'],
  ])('se descarta: %s', (_, text) => expect(parseAiPlan(text)).toBeNull())

  it('una herramienta sin opciones no da tarjeta (la respuesta de siempre ya la abre)', () => {
    const a = parseAiPlan('{"kind":"openTool","tool":"comprimir-pdf"}')
    expect(a).not.toBeNull()
    expect(planFromAction(index, a!)).toBeNull()
  })

  it('las instrucciones listan las herramientas con su nombre en el idioma de la base', () => {
    const tools = aiPlanTools(index)
    expect(tools.length).toBeGreaterThan(60)
    expect(tools).toContainEqual(['comprimir-pdf', 'Comprimir PDF'])
    expect(aiPlanSystemPrompt(tools)).toContain('- comprimir-pdf: Comprimir PDF')
    expect(aiPlanSystemPrompt(tools)).toMatch(/Never include passwords/)
  })
})

describe('conexión con la IA del navegador (simulada)', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.useRealTimers()
    vi.resetModules()
  })

  /** Simula la Prompt API: `answer` decide qué devuelve prompt(). */
  function fakeApi(answer: (input: string, opts?: { responseConstraint?: object }) => Promise<string>) {
    const calls: Array<{ input: string; opts?: { responseConstraint?: object } }> = []
    vi.stubGlobal('LanguageModel', {
      availability: async () => 'available',
      create: async () => ({
        promptStreaming: () => new ReadableStream<string>(),
        prompt: (input: string, opts?: { responseConstraint?: object }) => (calls.push({ input, opts }), answer(input, opts)),
        destroy: () => {},
      }),
    })
    return calls
  }

  it('pide el JSON con el esquema como restricción y devuelve la acción validada', async () => {
    const calls = fakeApi(async () => '{"kind":"openTool","tool":"rotar-pdf","options":{"angle":"90"}}')
    const { localAiFor } = await import('../../../../src/features/assistant/infra/browserAi')
    const ai = await localAiFor('es')
    const a = await ai!.planAction('pon derecho este documento que quedó acostado', [['rotar-pdf', 'Rotar PDF']])
    expect(a).toEqual({ kind: 'openTool', tool: 'rotar-pdf', options: { angle: '90' } })
    expect(calls[0].opts?.responseConstraint).toHaveProperty('oneOf')
    expect(calls[0].opts).toMatchObject({ omitResponseConstraintInput: true })
    expect(calls[0].input).toContain('pon derecho este documento')
  })

  it('si tarda más del límite, no propone nada', async () => {
    vi.useFakeTimers()
    fakeApi(() => new Promise(() => {}))
    const { localAiFor } = await import('../../../../src/features/assistant/infra/browserAi')
    const ai = await localAiFor('en')
    const pending = ai!.planAction('make it small', [])
    await vi.advanceTimersByTimeAsync(AI_PLAN_MS + 10)
    await expect(pending).resolves.toBeNull()
  })

  it('si la IA falla, no propone nada', async () => {
    fakeApi(async () => {
      throw new Error('modelo ocupado')
    })
    const { localAiFor } = await import('../../../../src/features/assistant/infra/browserAi')
    const ai = await localAiFor('ja')
    await expect(ai!.planAction('PDF を小さく', [])).resolves.toBeNull()
  })
})
