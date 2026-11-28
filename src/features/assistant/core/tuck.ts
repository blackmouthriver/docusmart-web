/**
 * Botón del asistente que se aparta al desplazar (W-154 k): en el celular, el botón flotante tapaba
 * opciones y tarjetas de la derecha mientras se bajaba por la página. Se esconde hacia el borde al
 * bajar y vuelve al subir, al detenerse o cerca del principio de la página.
 */

/** Cuánto hay que desplazarse (px) para que cuente como bajar o subir (evita parpadeos). */
export const TUCK_DELTA = 12
/** Cerca del principio de la página el botón siempre se ve. */
export const TUCK_TOP = 120
/** Al dejar de desplazarse, el botón vuelve después de este tiempo (ms). */
export const TUCK_IDLE_MS = 900

/** Si el botón debe quedar apartado tras pasar del desplazamiento `from` al `to`. */
export function nextTucked(tucked: boolean, from: number, to: number): boolean {
  if (to <= TUCK_TOP) return false
  if (to - from >= TUCK_DELTA) return true
  if (from - to >= TUCK_DELTA) return false
  return tucked
}
