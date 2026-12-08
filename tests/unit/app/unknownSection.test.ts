import { describe, expect, it } from 'vitest'
import { isUnknownSection, SECTIONS } from '../../../src/app/state'

describe('sección desconocida en /app (W-167)', () => {
  it('avisa solo con #/ y una sección que no existe', () => {
    expect(isUnknownSection('xyz', '#/xyz')).toBe(true)
    expect(isUnknownSection('', '#/')).toBe(false)
    expect(isUnknownSection('', '')).toBe(false)
    for (const s of SECTIONS) expect(isUnknownSection(s, `#/${s}`)).toBe(false)
  })
  it('un ancla normal (#algo) no cuenta como ruta', () => {
    expect(isUnknownSection('contenido', '#contenido')).toBe(false)
  })
})
