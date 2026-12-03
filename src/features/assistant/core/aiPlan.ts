/**
 * Pedidos complejos con la IA del navegador (W-151.14). Cuando ni el analizador, ni el buscador, ni el
 * modelo entienden un pedido, y el navegador ya tiene su IA (Gemini Nano en Chrome), se le pide SOLO un
 * JSON con una acción del catálogo (W-151.3), con el esquema como restricción de salida. Lo que devuelve
 * se valida con las mismas reglas que el analizador: lo que no cumpla se descarta y el asistente responde
 * como siempre. La IA no redacta nada ni ejecuta nada: a lo sumo propone una tarjeta «Hacer / Cambiar»
 * que la persona confirma. Corre en el dispositivo.
 */
import { validateAction, type AssistantAction } from './actions'
import type { Index } from './engine'

/** Tiempo máximo para la propuesta: si tarda más, se responde como siempre. */
export const AI_PLAN_MS = 6000

/** Instrucciones para convertir el pedido en una acción. `tools`: [slug, nombre en el idioma de la persona]. */
export function aiPlanSystemPrompt(tools: ReadonlyArray<readonly [string, string]>): string {
  return [
    'You turn a request about documents into ONE JSON action for DocuSmart. Output only the JSON.',
    'Tools (slug: name):',
    ...tools.map(([slug, name]) => `- ${slug}: ${name}`),
    'Action kinds:',
    '- {"kind":"openTool","tool":<slug>,"options":{...},"useCurrentFile":true?} for one tool.',
    '- {"kind":"chain","steps":[openTool, ...]} with 2 to 5 steps, only when the user asks for several things in order; each step works on the result of the previous one.',
    '- {"kind":"explain","entry":"none"} when the request is not about one of these tools.',
    'Options (only the ones the user asked for): targetSize = maximum size in bytes (1 MB = 1048576); pages = page ranges like "2-4" or "1,3"; angle = "90", "180" or "270" clockwise; format; quality 1-100; width and height in pixels; percent of the original size; dpi; text = watermark text exactly as written by the user; position; grayscale = true for black and white; language.',
    'Set useCurrentFile to true only if the user refers to "this file", "these files" or similar.',
    'Never include passwords. Never invent options, tools or values the user did not mention.',
  ].join('\n')
}

/** El pedido de la persona, recortado. */
export const aiPlanUserPrompt = (request: string): string => `REQUEST:\n${request.trim().slice(0, 400)}`

/**
 * Lo que devolvió la IA, si es una acción válida que lleva a una herramienta (openTool o chain); null si
 * no es JSON, no cumple el catálogo o es «explain» (eso ya lo responde la base).
 */
export function parseAiPlan(text: string): AssistantAction | null {
  let raw: unknown
  try {
    raw = JSON.parse(text.trim().replace(/^```(?:json)?\s*|\s*```$/g, ''))
  } catch {
    return null
  }
  const v = validateAction(raw)
  if (!v.ok || v.action.kind === 'explain') return null
  // La contraseña nunca llega de la IA (el esquema ni la ofrece); por si acaso, se descarta la acción.
  const steps = v.action.kind === 'chain' ? v.action.steps : [v.action]
  if (steps.some((s) => s.options?.password !== undefined)) return null
  return v.action
}

/** Las herramientas para las instrucciones: [slug, nombre en el idioma de la base]. */
export function aiPlanTools(index: Index): Array<[string, string]> {
  return index.docs.map((d) => d.entry).filter((e) => e.tool && e.id === `tool:${e.tool}`).map((e) => [e.tool!, e.q[0]])
}
