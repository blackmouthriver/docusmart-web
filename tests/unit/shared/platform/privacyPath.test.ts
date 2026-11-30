import { describe, expect, it } from 'vitest'
import { infoHref, privacyHref } from '../../../../src/shared/platform/privacyPath'
import { LANGS } from '../../../../tools/locales/index.mjs'
import { infoPath } from '../../../../tools/info/index.mjs'
import { privacyPath } from '../../../../tools/privacy/index.mjs'

describe('enlace a la política de privacidad (W-156)', () => {
  it.each(LANGS.map((l) => l.lang))('en %s lleva a la página de ese idioma', (lang) => {
    expect(privacyHref(lang)).toBe(`${privacyPath(lang)}.html`)
    for (const id of ['terms', 'contact'] as const) expect(infoHref(id, lang)).toBe(`${infoPath(id, lang)}.html`)
  })

  it('acepta variantes regionales y, sin traducción, usa el español', () => {
    expect(privacyHref('pt-BR')).toBe('/pt/privacidade.html')
    expect(privacyHref('sv')).toBe('/privacidad.html')
    expect(privacyHref('')).toBe('/privacidad.html')
  })
})
