// Detalles «nativos» de la app instalada (W-149.15), en el entorno Node con objetos falsos.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { hapticDone, isInstalled, syncStatusBar, toHexColor, watchKeyboard } from '../../../../src/shared/platform/nativeFeel'

afterEach(() => vi.unstubAllGlobals())

const media = (standalone: boolean) => vi.fn((q: string) => ({ matches: standalone && q.includes('standalone') }))

describe('barra de estado', () => {
  it('toma el color de fondo del tema actual', () => {
    const meta = { content: '#0B1020' }
    vi.stubGlobal('document', { querySelector: () => meta })
    vi.stubGlobal('getComputedStyle', () => ({ backgroundColor: 'rgb(245, 246, 248)' }))
    syncStatusBar({} as HTMLElement)
    expect(meta.content).toBe('#f5f6f8')
  })
  it('con el fondo transparente (todavía sin estilos) deja el color que tenía', () => {
    const meta = { content: '#0B1020' }
    vi.stubGlobal('document', { querySelector: () => meta })
    vi.stubGlobal('getComputedStyle', () => ({ backgroundColor: 'rgba(0, 0, 0, 0)' }))
    syncStatusBar({} as HTMLElement)
    expect(meta.content).toBe('#0B1020')
    vi.stubGlobal('document', { querySelector: () => null })
    expect(() => syncStatusBar({} as HTMLElement)).not.toThrow()
  })
})

describe('color de la barra', () => {
  it('pasa a #rrggbb lo que calcula el navegador, también las mezclas', () => {
    expect(toHexColor('rgb(247, 247, 245)')).toBe('#f7f7f5')
    expect(toHexColor('rgba(14, 17, 22, 1)')).toBe('#0e1116')
    expect(toHexColor('color(srgb 0.919216 0.933804 0.958431)')).toBe('#eaeef4')
    expect(toHexColor('rgba(0, 0, 0, 0)')).toBeNull()
    expect(toHexColor('oklch(0.5 0.1 200)')).toBeNull()
  })
})

describe('vibración al terminar', () => {
  it('vibra solo en la app instalada', () => {
    const vibrate = vi.fn()
    vi.stubGlobal('navigator', { vibrate })
    vi.stubGlobal('matchMedia', media(false))
    expect(isInstalled()).toBe(false)
    hapticDone()
    expect(vibrate).not.toHaveBeenCalled()
    vi.stubGlobal('matchMedia', media(true))
    hapticDone()
    expect(vibrate).toHaveBeenCalledWith(15)
  })
  it('sin vibración en el navegador (iPhone) no falla', () => {
    vi.stubGlobal('navigator', {})
    vi.stubGlobal('matchMedia', media(true))
    expect(() => hapticDone()).not.toThrow()
  })
})

describe('teclado', () => {
  function setup(active: unknown) {
    const listeners: Record<string, () => void> = {}
    const vv = { height: 800, addEventListener: (e: string, f: () => void) => (listeners['vv:' + e] = f), removeEventListener: vi.fn() }
    const win = {
      innerHeight: 800,
      visualViewport: vv,
      document: { activeElement: active },
      addEventListener: (e: string, f: () => void) => (listeners[e] = f),
      removeEventListener: vi.fn(),
    }
    const root = { dataset: {} as Record<string, string> }
    watchKeyboard(root as unknown as HTMLElement, win as unknown as Window)
    return { vv, root, fire: () => listeners['vv:resize']() }
  }
  class FakeTextarea {}
  it('marca el teclado abierto cuando se achica la pantalla con un campo activo', () => {
    vi.stubGlobal('HTMLTextAreaElement', FakeTextarea)
    vi.stubGlobal('HTMLInputElement', class {})
    vi.stubGlobal('HTMLElement', class {})
    const { vv, root, fire } = setup(new FakeTextarea())
    vv.height = 450
    fire()
    expect(root.dataset.keyboard).toBe('open')
    vv.height = 790
    fire()
    expect(root.dataset.keyboard).toBeUndefined()
  })
  it('sin un campo de texto activo no lo marca (por ejemplo, al acercar con dos dedos)', () => {
    vi.stubGlobal('HTMLTextAreaElement', FakeTextarea)
    vi.stubGlobal('HTMLInputElement', class {})
    vi.stubGlobal('HTMLElement', class {})
    const { vv, root, fire } = setup(null)
    vv.height = 450
    fire()
    expect(root.dataset.keyboard).toBeUndefined()
  })
})

describe('la barra de estado sigue los cambios de tema', () => {
  it('se actualiza al cambiar data-theme y deja de hacerlo al terminar', async () => {
    const { followThemeInStatusBar } = await import('../../../../src/shared/platform/nativeFeel')
    const meta = { content: '' }
    let bg = 'rgb(247, 247, 245)'
    let notify = () => {}
    const disconnect = vi.fn()
    vi.stubGlobal('document', { querySelector: () => meta, body: {} })
    vi.stubGlobal('getComputedStyle', () => ({ backgroundColor: bg }))
    vi.stubGlobal(
      'MutationObserver',
      class {
        constructor(cb: () => void) {
          notify = cb
        }
        observe(_el: unknown, opts: MutationObserverInit) {
          expect(opts.attributeFilter).toContain('data-theme')
        }
        disconnect = disconnect
      },
    )
    const stop = followThemeInStatusBar({} as HTMLElement)
    expect(meta.content).toBe('#f7f7f5')
    bg = 'rgb(14, 17, 22)'
    notify()
    expect(meta.content).toBe('#0e1116')
    stop()
    expect(disconnect).toHaveBeenCalled()
  })
})

describe('el teclado deja de vigilarse al terminar', () => {
  it('quita los oyentes; sin visualViewport no hace nada', () => {
    const vvRemove = vi.fn()
    const winRemove = vi.fn()
    const win = { innerHeight: 800, visualViewport: { height: 800, addEventListener: vi.fn(), removeEventListener: vvRemove }, document: { activeElement: null }, addEventListener: vi.fn(), removeEventListener: winRemove }
    watchKeyboard({ dataset: {} } as unknown as HTMLElement, win as unknown as Window)()
    expect(vvRemove).toHaveBeenCalledWith('resize', expect.any(Function))
    expect(winRemove).toHaveBeenCalledTimes(2)
    expect(() => watchKeyboard({ dataset: {} } as unknown as HTMLElement, { visualViewport: null } as unknown as Window)()).not.toThrow()
  })
})
