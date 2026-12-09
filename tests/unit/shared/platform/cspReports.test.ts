// Avisos de violaciones de la CSP (W-173): solo directiva y origen, sin extensiones ni repetidos.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { blockedLabel, MAX_PER_PAGE, violationParams, watchCspViolations } from '../../../../src/shared/platform/cspReports'

const v = (effectiveDirective: string, blockedURI: string, sourceFile = 'https://docusmart.online/assets/app.js') => ({ effectiveDirective, blockedURI, sourceFile })

/** Un document mínimo: guarda el oyente y permite disparar violaciones. */
function fakeTarget() {
  let listener: ((e: Event) => void) | null = null
  return {
    addEventListener: (type: string, fn: EventListenerOrEventListenerObject) => {
      expect(type).toBe('securitypolicyviolation')
      listener = fn as (e: Event) => void
    },
    fire: (e: ReturnType<typeof v>) => listener?.(e as unknown as Event),
  }
}

describe('lo bloqueado, sin ruta ni consulta', () => {
  it('de una URL solo queda el origen', () => {
    expect(blockedLabel('https://evil.example.com/x/y.js?id=G-OTRO&token=abc#f')).toBe('https://evil.example.com')
    expect(blockedLabel('wss://socket.example.com/canal')).toBe('wss://socket.example.com')
  })
  it('blob:, data: y otros esquemas quedan solo como esquema', () => {
    expect(blockedLabel('blob:https://docusmart.online/1234-5678')).toBe('blob:')
    expect(blockedLabel('data:image/png;base64,AAAA')).toBe('data:')
    expect(blockedLabel('capacitor://localhost/x')).toBe('capacitor:')
  })
  it('las palabras del navegador se mantienen y lo vacío es «inline»', () => {
    for (const k of ['inline', 'eval', 'wasm-eval', 'trusted-types-sink', 'trusted-types-policy']) expect(blockedLabel(k)).toBe(k)
    expect(blockedLabel('')).toBe('inline')
  })
  it('lo que no se entiende queda como «otro»', () => {
    expect(blockedLabel('cualquier cosa')).toBe('otro')
    expect(blockedLabel('https://')).toBe('otro')
  })
})

describe('qué violaciones se avisan', () => {
  it('las del sitio, con la directiva y lo bloqueado', () => {
    expect(violationParams(v('script-src-elem', 'https://evil.example.com/a.js'))).toEqual({ directive: 'script-src-elem', blocked: 'https://evil.example.com' })
    expect(violationParams(v('', 'eval'))).toEqual({ directive: 'desconocida', blocked: 'eval' })
  })
  it('las de extensiones del navegador no', () => {
    expect(violationParams(v('script-src', 'inline', 'chrome-extension://abc/content.js'))).toBeNull()
    expect(violationParams(v('img-src', 'moz-extension://abc/icon.png'))).toBeNull()
    expect(violationParams(v('style-src', 'inline', 'safari-web-extension://abc/x.js'))).toBeNull()
  })
})

describe('en la página', () => {
  it('avisa cada pareja una sola vez y como mucho MAX_PER_PAGE', () => {
    const target = fakeTarget()
    const report = vi.fn()
    const count = watchCspViolations(target, report)
    target.fire(v('script-src-elem', 'https://a.example.com/1.js'))
    target.fire(v('script-src-elem', 'https://a.example.com/2.js'))
    target.fire(v('script-src', 'inline', 'chrome-extension://x/y.js'))
    expect(report).toHaveBeenCalledTimes(1)
    expect(report).toHaveBeenCalledWith('csp_violation', { directive: 'script-src-elem', blocked: 'https://a.example.com' })
    for (let i = 0; i < 10; i++) target.fire(v('img-src', `https://img${i}.example.com/p.png`))
    expect(report).toHaveBeenCalledTimes(MAX_PER_PAGE)
    expect(count()).toBe(MAX_PER_PAGE)
  })

  describe('al cargar el módulo', () => {
    afterEach(() => {
      vi.unstubAllGlobals()
      vi.resetModules()
    })
    it('escucha en document y manda el evento por la analítica (que exige consentimiento)', async () => {
      const target = fakeTarget()
      vi.stubGlobal('document', target)
      vi.resetModules()
      const track = vi.fn()
      vi.doMock('../../../../src/shared/platform/analytics', () => ({ track }))
      await import('../../../../src/shared/platform/cspReports')
      target.fire(v('require-trusted-types-for', 'trusted-types-sink'))
      expect(track).toHaveBeenCalledWith('csp_violation', { directive: 'require-trusted-types-for', blocked: 'trusted-types-sink' })
      vi.doUnmock('../../../../src/shared/platform/analytics')
    })
  })
})
