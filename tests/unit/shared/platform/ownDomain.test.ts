// Dominio propio (W-173): los dominios de Firebase saltan a la misma dirección en docusmart.online.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ownDomainUrl } from '../../../../src/shared/platform/ownDomain'

const at = (hostname: string, pathname = '/', search = '', hash = '') => ({ hostname, pathname, search, hash })

describe('dominio propio (W-173)', () => {
  it('desde web.app y firebaseapp.com va a la misma página en docusmart.online, con su consulta y su ancla', () => {
    expect(ownDomainUrl(at('docusmart-8904e.web.app', '/en/merge-pdf', '?a=1', '#tool'))).toBe('https://docusmart.online/en/merge-pdf?a=1#tool')
    expect(ownDomainUrl(at('docusmart-8904e.firebaseapp.com', '/app/', '', '#/convertir'))).toBe('https://docusmart.online/app/#/convertir')
  })
  it('en docusmart.online, en localhost o en otros dominios no hace nada', () => {
    for (const host of ['docusmart.online', 'localhost', '127.0.0.1', 'otro.web.app', 'docusmart-8904e.web.app.evil.com']) expect(ownDomainUrl(at(host)), host).toBeNull()
  })
  it('las rutas internas de Firebase no se tocan', () => {
    expect(ownDomainUrl(at('docusmart-8904e.firebaseapp.com', '/__/auth/handler'))).toBeNull()
  })
  it('una ruta que empieza con «//» sigue quedándose en docusmart.online', () => {
    expect(ownDomainUrl(at('docusmart-8904e.web.app', '//otro-sitio.com/x'))).toBe('https://docusmart.online//otro-sitio.com/x')
  })

  describe('al cargar la página', () => {
    afterEach(() => {
      vi.unstubAllGlobals()
      vi.resetModules()
    })
    const load = async (hostname: string) => {
      const replace = vi.fn()
      vi.stubGlobal('location', { ...at(hostname, '/unir-pdf', '', '#tool'), replace })
      vi.resetModules()
      await import('../../../../src/shared/platform/ownDomain')
      return replace
    }
    it('en un dominio de Firebase salta a docusmart.online', async () => {
      expect(await load('docusmart-8904e.web.app')).toHaveBeenCalledWith('https://docusmart.online/unir-pdf#tool')
    })
    it('en docusmart.online se queda donde está', async () => {
      expect(await load('docusmart.online')).not.toHaveBeenCalled()
    })
  })
})
