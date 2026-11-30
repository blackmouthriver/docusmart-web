import { describe, expect, it } from 'vitest'
import { formatLocale, pageLocale } from '../../../../src/shared/i18n/formatLocale'

describe('formatLocale', () => {
  it('usa la variante del navegador si es del mismo idioma', () => {
    expect(formatLocale('en', ['es-CO', 'en-GB'])).toBe('en-GB')
    expect(formatLocale('es', ['es-MX'])).toBe('es-MX')
  })
  it('si no, la de siempre', () => {
    expect(formatLocale('es', ['en-US'])).toBe('es-CO')
    expect(formatLocale('pt', [])).toBe('pt-BR')
    expect(formatLocale('ja', ['es-CO', 'ja'])).toBe('ja')
  })
  it('sin página (pruebas, trabajos en segundo plano), el español', () => {
    expect(pageLocale()).toBe('es-CO')
  })
})
