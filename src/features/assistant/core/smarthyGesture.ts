/**
 * Smarthy con el gesto según lo que dice (W-160.8): al llegar una respuesta, antes de los gestos de hablar
 * (`talkPose` en core/smarthy.ts, W-153), Smarthy hace un gesto propio de esa respuesta:
 *  - saluda con la mano al decir hola, al presentarse o al despedirse;
 *  - se ríe con un agradecimiento;
 *  - señala la tarjeta «Hacer» de un pedido listo.
 * El resto de las respuestas empiezan directo con los gestos de hablar. Lógica pura: solo ids de la base.
 */
import type { Pose } from './smarthy'

/** Cuánto dura el gesto inicial antes de pasar a los gestos de hablar. */
export const GESTURE_MS = 1300

const WAVE: ReadonlySet<string> = new Set(['hola', 'quien-eres', 'adios'])

export function replyGesture(reply: { entryId?: string; plan?: boolean }): Pose | null {
  if (reply.plan) return 'point'
  if (!reply.entryId) return null
  if (reply.entryId === 'gracias') return 'laugh'
  return WAVE.has(reply.entryId) ? 'wave' : null
}

/** El gesto de la respuesta mientras dura; después, null (siguen los gestos de hablar). */
export function gestureNow(gesture: Pose | null, talkFrom: number, now: number): Pose | null {
  return gesture && now >= talkFrom && now < talkFrom + GESTURE_MS ? gesture : null
}
