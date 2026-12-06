import { describe, expect, it } from 'vitest'
import { pickNotFoundLang } from '../../../../src/shared/platform/notFoundLang'

const ALL = ['es', 'en', 'pt', 'fr', 'it', 'de', 'ca', 'eu', 'ru', 'ja', 'ko', 'zh']

describe('idioma de la página 404 (W-167)', () => {
  it('usa el idioma de la ruta', () => {
    expect(pickNotFoundLang('/en/no-existe', ['es-CO'], ALL)).toBe('en')
    expect(pickNotFoundLang('/ja/x/y', [], ALL)).toBe('ja')
  })
  it('sin idioma en la ruta, usa el del navegador', () => {
    expect(pickNotFoundLang('/no-existe', ['fr-FR', 'en'], ALL)).toBe('fr')
    expect(pickNotFoundLang('/no-existe', ['nl', 'pt-BR'], ALL)).toBe('pt')
  })
  it('si nada coincide, español', () => {
    expect(pickNotFoundLang('/xx/no-existe', ['nl-NL'], ALL)).toBe('es')
    expect(pickNotFoundLang('/', [], ALL)).toBe('es')
  })
  it('un idioma que la página no trae no se elige', () => {
    expect(pickNotFoundLang('/en/x', ['de'], ['es', 'de'])).toBe('de')
  })
})
