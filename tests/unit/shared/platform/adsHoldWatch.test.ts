// Anuncios diferidos (W-171): cómo `watchUserContent` sigue lo que la persona hace en la herramienta. Corre en Node,
// sin DOM: la herramienta, la ventana y el MutationObserver se simulan con lo mínimo que usa el módulo.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

class FakeElement {
  isConnected = true
  value = ''
  constructor(private readonly selector = '') {}
  matches(sel: string) {
    return this.selector !== '' && sel.split(',').some((s) => s.trim() === this.selector)
  }
}
class FakeInput extends FakeElement {
  constructor(
    public type: string,
    public files: { length: number } | null = null,
  ) {
    super(type === 'text' ? 'input[type="text"]' : '')
  }
}

class FakeRoot {
  content = false
  handlers = new Map<string, (e: unknown) => void>()
  addEventListener(type: string, fn: (e: unknown) => void) {
    this.handlers.set(type, fn)
  }
  removeEventListener(type: string) {
    this.handlers.delete(type)
  }
  querySelector() {
    return this.content ? {} : null
  }
  fire(type: string, e: unknown) {
    this.handlers.get(type)?.(e)
  }
}

let mutate: () => void = () => {}
let disconnected = false

async function setup() {
  vi.resetModules()
  const win = Object.assign(new EventTarget(), { setTimeout: (fn: () => void, ms: number) => setTimeout(fn, ms) })
  vi.stubGlobal('window', win)
  vi.stubGlobal('Element', FakeElement)
  vi.stubGlobal('HTMLInputElement', FakeInput)
  vi.stubGlobal('requestAnimationFrame', (fn: () => void) => setTimeout(fn, 16))
  vi.stubGlobal('cancelAnimationFrame', (id: ReturnType<typeof setTimeout>) => clearTimeout(id))
  vi.stubGlobal(
    'MutationObserver',
    class {
      constructor(cb: () => void) {
        mutate = cb
      }
      observe() {}
      disconnect() {
        disconnected = true
      }
    },
  )
  vi.spyOn(performance, 'now').mockImplementation(() => Date.now())
  const mod = await import('../../../../src/shared/platform/adsHold')
  const events: boolean[] = []
  win.addEventListener(mod.HOLD_EVENT, () => events.push(mod.adsHeld()))
  const root = new FakeRoot()
  const stop = mod.watchUserContent(root as unknown as Element)
  return { mod, win, root, stop, events }
}

describe('anuncios diferidos: vigilancia de la herramienta (W-171)', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    disconnected = false
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('al elegir un archivo retiene el anuncio; si después no queda nada a la vista, lo suelta al pasar el margen', async () => {
    const { mod, root, events } = await setup()
    root.fire('change', { target: new FakeInput('file', { length: 1 }) })
    expect(mod.adsHeld()).toBe(true)
    vi.advanceTimersByTime(4000)
    expect(mod.adsHeld()).toBe(true)
    vi.advanceTimersByTime(2000)
    expect(mod.adsHeld()).toBe(false)
    expect(events).toEqual([true, false])
  })

  it('con el archivo a la vista lo sigue reteniendo, y al quitarlo lo suelta', async () => {
    const { mod, root } = await setup()
    root.fire('change', { target: new FakeInput('file', { length: 2 }) })
    root.content = true
    vi.advanceTimersByTime(6000)
    expect(mod.adsHeld()).toBe(true)
    root.content = false
    mutate()
    vi.advanceTimersByTime(20)
    expect(mod.adsHeld()).toBe(false)
  })

  it('un selector sin archivos u otro control que cambia no cuentan', async () => {
    const { mod, root } = await setup()
    root.fire('change', { target: new FakeInput('file', { length: 0 }) })
    root.fire('change', { target: new FakeInput('checkbox') })
    root.fire('change', { target: null })
    expect(mod.adsHeld()).toBe(false)
  })

  it('escribir en un campo lo retiene; al borrarlo y pasar el margen, lo suelta', async () => {
    const { mod, root } = await setup()
    const area = new FakeElement('textarea')
    area.value = 'Texto privado'
    root.fire('input', { target: area })
    expect(mod.adsHeld()).toBe(true)
    vi.advanceTimersByTime(6000)
    expect(mod.adsHeld()).toBe(true)
    area.value = ''
    root.fire('input', { target: area })
    vi.advanceTimersByTime(20)
    expect(mod.adsHeld()).toBe(false)
  })

  it('lo que no es un campo de texto no cuenta al escribir', async () => {
    const { mod, root } = await setup()
    root.fire('input', { target: new FakeElement('select') })
    root.fire('input', { target: 'no es un elemento' })
    expect(mod.adsHeld()).toBe(false)
  })

  it('arrastrar archivos, pegar en la página o tocar la herramienta también lo retienen', async () => {
    const { mod, root, win } = await setup()
    root.fire('drop', { dataTransfer: { files: { length: 0 } } })
    expect(mod.adsHeld()).toBe(false)
    root.fire('drop', { dataTransfer: { files: { length: 1 } } })
    expect(mod.adsHeld()).toBe(true)
    vi.advanceTimersByTime(6000)
    expect(mod.adsHeld()).toBe(false)
    win.dispatchEvent(new Event('paste'))
    expect(mod.adsHeld()).toBe(true)
    vi.advanceTimersByTime(6000)
    root.fire('pointerdown', {})
    expect(mod.adsHeld()).toBe(true)
  })

  it('al dejar de vigilar, suelta el anuncio y quita los oyentes', async () => {
    const { mod, root, stop } = await setup()
    root.fire('change', { target: new FakeInput('file', { length: 1 }) })
    mutate()
    stop()
    expect(mod.adsHeld()).toBe(false)
    expect(root.handlers.size).toBe(0)
    expect(disconnected).toBe(true)
  })
})
