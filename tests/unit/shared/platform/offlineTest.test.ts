// «Probar sin conexión» (W-175).
import { describe, expect, it, vi } from 'vitest'
import { prepareOffline, stepForConnection, stepForResult } from '../../../../src/shared/platform/offlineTest'

type Listener = (e: MessageEvent) => void

function fakeWin({ failed = 0, controller = true, secure = true, sw = true, active = true } = {}) {
  const listeners = new Set<Listener>()
  const post = vi.fn((msg: { type: string; reply?: boolean }) => {
    if (msg.type === 'precache-tools' && msg.reply)
      queueMicrotask(() => listeners.forEach((l) => l({ origin: 'https://docusmart.online', data: { type: 'precache-done', failed } } as MessageEvent)))
  })
  const container = {
    ready: Promise.resolve({ active: active ? { postMessage: post } : null }),
    controller: controller ? {} : null,
    addEventListener: (_: string, l: Listener) => listeners.add(l),
    removeEventListener: (_: string, l: Listener) => listeners.delete(l),
  }
  const win = { isSecureContext: secure, location: { origin: 'https://docusmart.online' }, navigator: { serviceWorker: sw ? container : undefined } } as unknown as Window
  return { win, post, listeners }
}

describe('prepareOffline', () => {
  it('pide todas las herramientas con respuesta y queda lista', async () => {
    const { win, post, listeners } = fakeWin()
    await expect(prepareOffline(win)).resolves.toBe('ready')
    expect(post).toHaveBeenCalledWith({ type: 'precache-tools', reply: true })
    expect(listeners.size).toBe(0)
  })
  it('si algo no se pudo descargar, falla (no promete lo que no puede cumplir)', async () => {
    await expect(prepareOffline(fakeWin({ failed: 3 }).win)).resolves.toBe('failed')
  })
  it('sin service worker, sin contexto seguro o sin control de la página: no se puede', async () => {
    await expect(prepareOffline(fakeWin({ sw: false }).win)).resolves.toBe('unsupported')
    await expect(prepareOffline(fakeWin({ secure: false }).win)).resolves.toBe('unsupported')
    await expect(prepareOffline(fakeWin({ controller: false }).win)).resolves.toBe('unsupported')
    await expect(prepareOffline(fakeWin({ active: false }).win)).resolves.toBe('unsupported')
  })
  it('ignora mensajes de otro origen', async () => {
    const { win, listeners } = fakeWin()
    const p = prepareOffline(win)
    await Promise.resolve()
    listeners.forEach((l) => l({ origin: 'https://otro.example', data: { type: 'precache-done', failed: 9 } } as MessageEvent))
    await expect(p).resolves.toBe('ready')
  })
})

describe('pasos de la prueba', () => {
  it('lista → sin conexión → hecho; con red otra vez vuelve a esperar', () => {
    expect(stepForConnection('ready', false)).toBe('offline')
    expect(stepForConnection('offline', true)).toBe('ready')
    expect(stepForResult('offline', false)).toBe('done')
    expect(stepForConnection('done', true)).toBe('done')
  })
  it('un resultado con conexión no cuenta como prueba', () => {
    expect(stepForResult('ready', true)).toBe('ready')
    expect(stepForResult('idle', false)).toBe('idle')
    expect(stepForConnection('idle', false)).toBe('idle')
  })
})
