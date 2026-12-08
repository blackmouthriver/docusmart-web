// Anuncios diferidos (W-171): la regla que decide si la herramienta tiene algo de la persona abierto.
import { describe, expect, it } from 'vitest'
import { hasUserContent } from '../../../../src/shared/platform/adsHold'

const root = (content: boolean) => ({ querySelector: () => (content ? {} : null) }) as unknown as Element
const field = (value: string, isConnected = true) => ({ value, isConnected }) as unknown as Element

describe('anuncios diferidos (W-171)', () => {
  it('si la persona no ha hecho nada, nada retiene el anuncio (lienzos o textos que la herramienta muestra vacía)', () => {
    expect(hasUserContent(root(true), new Set([field('hola')]), false)).toBe(false)
  })
  it('un archivo, una vista previa o un resultado a la vista lo retienen', () => {
    expect(hasUserContent(root(true), new Set(), true)).toBe(true)
  })
  it('un texto escrito lo retiene; vacío o fuera de la página, ya no', () => {
    expect(hasUserContent(root(false), new Set([field('mi hoja de vida')]), true)).toBe(true)
    expect(hasUserContent(root(false), new Set([field('   ')]), true)).toBe(false)
    expect(hasUserContent(root(false), new Set([field('texto', false)]), true)).toBe(false)
  })
  it('con la herramienta vacía otra vez, el anuncio puede cargarse', () => {
    expect(hasUserContent(root(false), new Set(), true)).toBe(false)
  })
})
