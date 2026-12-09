// «Atrás» cierra la ventana abierta (W-149.15). El hook se prueba sin DOM: React se reemplaza por una
// versión mínima que guarda el efecto para correrlo a mano.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const effects: Array<() => void | (() => void)> = []
vi.mock('react', () => ({
  useRef: <T,>(v: T) => ({ current: v }),
  useEffect: (fn: () => void | (() => void)) => void effects.push(fn),
}))

const { useBackToClose } = await import('../../../../src/shared/platform/nativeFeel')

/** Historial falso: pushState agrega, back quita y avisa con popstate. */
function fakeHistory() {
  const listeners = new Set<() => void>()
  const stack: Array<Record<string, unknown> | null> = [null]
  const history = {
    get state() {
      return stack[stack.length - 1]
    },
    pushState: vi.fn((s: Record<string, unknown>) => void stack.push(s)),
    back: vi.fn(() => {
      stack.pop()
      listeners.forEach((f) => f())
    }),
  }
  vi.stubGlobal('history', history)
  vi.stubGlobal('addEventListener', (e: string, f: () => void) => e === 'popstate' && listeners.add(f))
  vi.stubGlobal('removeEventListener', (e: string, f: () => void) => e === 'popstate' && listeners.delete(f))
  /** Lo que hace el navegador con el gesto «atrás». */
  const userBack = () => {
    stack.pop()
    listeners.forEach((f) => f())
  }
  /** Ir a otra pantalla (otra dirección) sin cerrar la ventana. */
  const navigate = () => void stack.push(null)
  return { history, stack, userBack, navigate }
}

/** Monta el hook: corre su efecto y espera la entrada del historial. Devuelve el desmontaje. */
function mount(onClose: () => void, open = true) {
  effects.length = 0
  useBackToClose(onClose, open)
  const cleanup = effects[0]()
  vi.runAllTimers()
  return () => cleanup?.()
}

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('useBackToClose', () => {
  it('«atrás» cierra la ventana y no vuelve a quitar la entrada', () => {
    const { history, userBack } = fakeHistory()
    const onClose = vi.fn()
    const unmount = mount(onClose)
    expect(history.pushState).toHaveBeenCalledTimes(1)
    userBack()
    expect(onClose).toHaveBeenCalledTimes(1)
    unmount()
    expect(history.back).not.toHaveBeenCalled()
  })

  it('cerrada con su botón, quita la entrada que agregó (sin llamar a onClose otra vez)', () => {
    const { history, stack } = fakeHistory()
    const onClose = vi.fn()
    const unmount = mount(onClose)
    unmount()
    expect(history.back).toHaveBeenCalledTimes(1)
    expect(stack).toEqual([null])
    expect(onClose).not.toHaveBeenCalled()
  })

  it('si ya se fue a otra pantalla, no deshace esa navegación', () => {
    const { history, navigate } = fakeHistory()
    const unmount = mount(vi.fn())
    navigate()
    unmount()
    expect(history.back).not.toHaveBeenCalled()
  })

  it('montada y desmontada al instante (StrictMode) no toca el historial', () => {
    const { history } = fakeHistory()
    effects.length = 0
    useBackToClose(vi.fn())
    const cleanup = effects[0]()
    cleanup?.()
    vi.runAllTimers()
    expect(history.pushState).not.toHaveBeenCalled()
    expect(history.back).not.toHaveBeenCalled()
  })

  it('cerrada (open = false) no hace nada', () => {
    const { history } = fakeHistory()
    mount(vi.fn(), false)()
    expect(history.pushState).not.toHaveBeenCalled()
  })
})
