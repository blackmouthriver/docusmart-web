import { describe, expect, it } from 'vitest'
import { TUCK_DELTA, TUCK_TOP, nextTucked } from '../../../../src/features/assistant/core/tuck'

describe('botón del asistente que se aparta al desplazar (W-154 k)', () => {
  const y = TUCK_TOP + 400
  it('se aparta al bajar y vuelve al subir', () => {
    expect(nextTucked(false, y, y + TUCK_DELTA)).toBe(true)
    expect(nextTucked(true, y + TUCK_DELTA, y)).toBe(false)
  })
  it('un desplazamiento chico no cambia nada (sin parpadeos)', () => {
    expect(nextTucked(false, y, y + TUCK_DELTA - 1)).toBe(false)
    expect(nextTucked(true, y, y - TUCK_DELTA + 1)).toBe(true)
  })
  it('cerca del principio de la página siempre se ve', () => {
    expect(nextTucked(true, 0, TUCK_TOP)).toBe(false)
    expect(nextTucked(false, 0, TUCK_TOP + TUCK_DELTA)).toBe(true)
  })
})
