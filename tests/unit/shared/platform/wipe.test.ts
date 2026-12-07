// «Borrar todos mis datos de este navegador» (W-174).
import { describe, expect, it } from 'vitest'
import { KEEP_KEYS, WIPED_FLAG, clearStorage, takeWipedFlag, wipeLocalData } from '../../../../src/shared/platform/wipe'

class MemStore {
  private m = new Map<string, string>()
  get length() {
    return this.m.size
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null
  }
  getItem(k: string) {
    return this.m.get(k) ?? null
  }
  setItem(k: string, v: string) {
    this.m.set(k, v)
  }
  removeItem(k: string) {
    this.m.delete(k)
  }
  keys() {
    return [...this.m.keys()].sort()
  }
}

const PERSONAL = ['ds-cv-autosave-v1', 'ds-billing-issuer', 'ds-billing-clients', 'ds-signature-v1', 'ds-qr-history', 'ds-notes', 'ds-study-history', 'ds-study-cards', 'ds-agenda', 'otra-clave']

function fakeWindow() {
  const local = new MemStore()
  const session = new MemStore()
  for (const k of [...PERSONAL, ...KEEP_KEYS]) local.setItem(k, 'x')
  session.setItem('ds-tool-options', 'x')
  session.setItem('ds-assistant-chain', 'x')
  const deleted: string[] = []
  const indexedDB = {
    deleteDatabase(name: string) {
      deleted.push(name)
      const req: { onsuccess?: () => void } = {}
      queueMicrotask(() => req.onsuccess?.())
      return req
    },
  }
  const win = { localStorage: local, sessionStorage: session, indexedDB } as unknown as Window
  return { win, local, session, deleted }
}

describe('wipeLocalData', () => {
  it('borra lo personal (hoja de vida, cobros, firma, QR, notas, Estudio) y conserva idioma, apariencia y cookies', async () => {
    const { win, local, session, deleted } = fakeWindow()
    await wipeLocalData(win)
    expect(local.keys()).toEqual([...KEEP_KEYS].sort())
    expect(session.keys()).toEqual([])
    expect(deleted).toEqual(['docusmart-study'])
  })

  it('no se cuelga si la base está abierta en otra pestaña ni falla sin almacenamiento', async () => {
    const blocked = {
      localStorage: new MemStore(),
      sessionStorage: new MemStore(),
      indexedDB: {
        deleteDatabase() {
          const req: { onblocked?: () => void } = {}
          queueMicrotask(() => req.onblocked?.())
          return req
        },
      },
    } as unknown as Window
    await expect(wipeLocalData(blocked)).resolves.toBeUndefined()
    const broken = Object.defineProperty({}, 'localStorage', { get: () => { throw new Error('SecurityError') } }) as Window
    await expect(wipeLocalData(broken)).resolves.toBeUndefined()
  })
})

describe('clearStorage y la marca de «Listo»', () => {
  it('clearStorage devuelve cuántas claves borró', () => {
    const s = new MemStore()
    s.setItem('a', '1')
    s.setItem('b', '1')
    expect(clearStorage(s, new Set(['b']))).toBe(1)
    expect(s.keys()).toEqual(['b'])
    expect(clearStorage(null)).toBe(0)
  })

  it('la marca se lee una sola vez', () => {
    const session = new MemStore()
    const win = { sessionStorage: session } as unknown as Window
    expect(takeWipedFlag(win)).toBe(false)
    session.setItem(WIPED_FLAG, '1')
    expect(takeWipedFlag(win)).toBe(true)
    expect(takeWipedFlag(win)).toBe(false)
  })
})
