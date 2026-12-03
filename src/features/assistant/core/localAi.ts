/**
 * IA del propio navegador para redactar respuestas (W-70f), por ejemplo Gemini Nano en Chrome
 * (Prompt API). Reglas: la IA no elige ni inventa la respuesta — la elige el motor y la IA solo la
 * reescribe con naturalidad a partir de ese texto; corre en el dispositivo (nada sale del equipo);
 * ante cualquier duda (idioma no soportado, salida vacía o rara, demora) se usa la respuesta fija.
 */

/**
 * Idiomas en los que la Prompt API de Chrome redacta hoy (documentación oficial, 2026-12: en, ja, es, de y fr).
 * Los demás usan siempre la respuesta fija. Igual se pregunta al navegador si el idioma está disponible.
 */
export const AI_LANGS = ['en', 'es', 'ja', 'de', 'fr'] as const

export const aiLangSupported = (lang: string): boolean => (AI_LANGS as readonly string[]).includes(lang)

/** Tiempo máximo para la primera parte de la respuesta: si tarda más, se muestra la fija. */
export const AI_FIRST_CHUNK_MS = 2500
/** Tiempo máximo total. */
export const AI_TOTAL_MS = 9000
/** Más largo que esto suele ser divagación: se descarta y se usa la fija. */
export const AI_MAX_CHARS = 700

const LANG_NAME: Record<string, string> = { es: 'español', en: 'English', ja: '日本語', de: 'Deutsch', fr: 'français' }

/** Trato con la persona, el mismo del resto del sitio en cada idioma (docs/SMARTHY_PERSONA.md). */
const REGISTER: Record<string, string> = {
  es: 'Address the user informally as "tú".',
  de: 'Address the user informally as "du".',
  fr: 'Address the user informally as "tu".',
  ja: 'Use polite です・ます style.',
}

/**
 * Instrucciones para la IA: la voz de Smarthy (W-160.5), idioma, largo y, sobre todo, ceñirse al texto de
 * referencia. La personalidad completa está en docs/SMARTHY_PERSONA.md; esto es su resumen para la Prompt API.
 */
export function aiSystemPrompt(lang: string): string {
  const name = LANG_NAME[lang] ?? 'English'
  return [
    'You are Smarthy, the DocuSmart assistant. DocuSmart is an app and website for documents (PDF, images, QR codes, study mode).',
    `Always answer in ${name}.`,
    ...(REGISTER[lang] ? [REGISTER[lang]] : []),
    'Rewrite the REFERENCE ANSWER so it directly answers the user question. Be warm, brief and clear, with everyday words: at most 3 short sentences, or a short numbered list if it has steps.',
    'Use ONLY facts from the reference answer. Never invent features, prices, links, numbers, deadlines or promises. If the reference does not answer the question, just restate the reference.',
    'Never ask for personal data or passwords. Never say you saw, received or stored a file: files never leave the device.',
    'Do not describe yourself with gendered words. A light touch of humor only when greeting, thanking or after a success; never about errors, privacy or payments.',
    'Plain text only: no markdown, no headings, no emojis.',
  ].join('\n')
}

/** Mensaje del usuario para la IA: su pregunta y la respuesta de referencia de la base. */
export function aiUserPrompt(question: string, reference: string): string {
  return `USER QUESTION:\n${question.trim().slice(0, 300)}\n\nREFERENCE ANSWER:\n${reference.trim()}`
}

/**
 * Limpia lo que devuelve la IA y decide si sirve: sin markdown, sin espacios de más; null si queda
 * vacío, si es demasiado largo o si menciona enlaces o correos que no están en la referencia.
 */
export function cleanAiOutput(text: string, reference: string): string | null {
  const out = text
    .replace(/\*\*|__|`/g, '')
    .replace(/^#+\s*/gm, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  if (!out || out.length > AI_MAX_CHARS) return null
  const refs = new Set((reference.match(/\S+@\S+|https?:\/\/\S+/g) ?? []).map((s) => s.replace(/[.,;)]+$/, '')))
  const mentions = (out.match(/\S+@\S+|https?:\/\/\S+/g) ?? []).map((s) => s.replace(/[.,;)]+$/, ''))
  if (mentions.some((m) => !refs.has(m))) return null
  return out
}
