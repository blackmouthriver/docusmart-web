import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it, vi } from 'vitest'
import { canRegisterServiceWorker, captureInstallPrompt, connectivityNote, desktopBrowser, desktopGuideMode, handleLaunches, isOfflineReady, onOfflineReady, onUpdateReady, promptInstall, registerServiceWorker, shouldOfferInstall, UPDATE_CHECK_MS, urlsToCache, watchForUpdates, watchInstallPrompt } from '../../../../src/shared/platform/pwa'

const DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36'

/** Ventana mínima con eventos, para probar sin navegador. */
function fakeWindow(opts: { ua?: string; standalone?: boolean; ready?: string; secure?: boolean; sw?: boolean; controller?: boolean } = {}) {
  const target = new EventTarget()
  const register = vi.fn().mockResolvedValue(undefined)
  const postMessage = vi.fn()
  const update = vi.fn().mockResolvedValue(undefined)
  // El service worker y el documento también emiten eventos.
  const swTarget = new EventTarget()
  const docTarget = new EventTarget()
  const doc = {
    readyState: opts.ready ?? 'complete',
    visibilityState: 'visible',
    addEventListener: docTarget.addEventListener.bind(docTarget),
    removeEventListener: docTarget.removeEventListener.bind(docTarget),
  }
  const win = {
    addEventListener: target.addEventListener.bind(target),
    removeEventListener: target.removeEventListener.bind(target),
    dispatchEvent: target.dispatchEvent.bind(target),
    setInterval: vi.fn(() => 7),
    clearInterval: vi.fn(),
    isSecureContext: opts.secure ?? true,
    location: { origin: 'https://docusmart.online' },
    performance: { getEntriesByType: () => [{ name: 'https://docusmart.online/assets/search-abc.js' }, { name: 'https://www.googletagmanager.com/gtag/js' }] },
    document: doc,
    matchMedia: () => ({ matches: opts.standalone ?? false }),
    navigator: {
      userAgent: opts.ua ?? DESKTOP,
      ...(opts.sw === false
        ? {}
        : {
            serviceWorker: {
              register,
              controller: opts.controller ? {} : null,
              ready: Promise.resolve({ active: { postMessage }, update }),
              addEventListener: swTarget.addEventListener.bind(swTarget),
              removeEventListener: swTarget.removeEventListener.bind(swTarget),
            },
          }),
    },
  }
  return {
    win: win as unknown as Window,
    doc,
    register,
    postMessage,
    update,
    dispatch: (e: Event) => target.dispatchEvent(e),
    dispatchSw: (e: Event) => swTarget.dispatchEvent(e),
    dispatchDoc: (e: Event) => docTarget.dispatchEvent(e),
  }
}

function installEvent(outcome: 'accepted' | 'dismissed') {
  const e = new Event('beforeinstallprompt', { cancelable: true }) as Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }
  e.prompt = vi.fn().mockResolvedValue(undefined)
  e.userChoice = Promise.resolve({ outcome })
  return e
}

describe('service worker', () => {
  it('solo en producción, con conexión segura y soporte', () => {
    expect(canRegisterServiceWorker({ prod: true, secure: true, supported: true })).toBe(true)
    expect(canRegisterServiceWorker({ prod: false, secure: true, supported: true })).toBe(false)
    expect(canRegisterServiceWorker({ prod: true, secure: false, supported: true })).toBe(false)
    expect(canRegisterServiceWorker({ prod: true, secure: true, supported: false })).toBe(false)
  })

  it('registra /sw.js ya cargada la página, o al terminar de cargar', () => {
    const a = fakeWindow()
    registerServiceWorker(a.win, true)
    expect(a.register).toHaveBeenCalledWith('/sw.js')

    const b = fakeWindow({ ready: 'loading' })
    registerServiceWorker(b.win, true)
    expect(b.register).not.toHaveBeenCalled()
    b.dispatch(new Event('load'))
    expect(b.register).toHaveBeenCalledTimes(1)
  })

  it('dentro de la app nativa (W-149.8) no registra el service worker', () => {
    const a = fakeWindow()
    Object.assign(a.win, { Capacitor: { isNativePlatform: () => true, getPlatform: () => 'ios' } })
    registerServiceWorker(a.win, true)
    expect(a.register).not.toHaveBeenCalled()
  })

  it('al quedar activo le pasa lo ya descargado del propio sitio', async () => {
    const a = fakeWindow()
    registerServiceWorker(a.win, true)
    await vi.waitFor(() => expect(a.postMessage).toHaveBeenCalled())
    expect(a.postMessage).toHaveBeenCalledWith({ type: 'cache', urls: ['/assets/search-abc.js'] })
  })

  it('en el navegador no pide descargar todas las herramientas', async () => {
    const a = fakeWindow()
    registerServiceWorker(a.win, true)
    await vi.waitFor(() => expect(a.postMessage).toHaveBeenCalled())
    await new Promise((r) => setTimeout(r, 10))
    expect(a.postMessage).not.toHaveBeenCalledWith({ type: 'precache-tools' })
  })

  it('la app instalada pide todas las herramientas: al abrir, al cambiar de versión y al instalarse', async () => {
    const a = fakeWindow({ standalone: true })
    registerServiceWorker(a.win, true)
    await vi.waitFor(() => expect(a.postMessage).toHaveBeenCalledWith({ type: 'precache-tools' }))
    a.postMessage.mockClear()
    a.dispatchSw(new Event('controllerchange'))
    await vi.waitFor(() => expect(a.postMessage).toHaveBeenCalledWith({ type: 'precache-tools' }))

    const b = fakeWindow()
    registerServiceWorker(b.win, true)
    await vi.waitFor(() => expect(b.postMessage).toHaveBeenCalled())
    b.postMessage.mockClear()
    b.dispatchSw(new Event('controllerchange'))
    await new Promise((r) => setTimeout(r, 10))
    expect(b.postMessage).not.toHaveBeenCalled()
    b.dispatch(new Event('appinstalled'))
    await vi.waitFor(() => expect(b.postMessage).toHaveBeenCalledWith({ type: 'precache-tools' }))
  })

  it('avisa "listo sin conexión" solo con el mensaje del propio sitio', () => {
    const { win, dispatchSw } = fakeWindow()
    const cb = vi.fn()
    const stop = onOfflineReady(cb, win)
    dispatchSw(new MessageEvent('message', { data: { type: 'offline-ready' }, origin: 'https://otro.com' }))
    dispatchSw(new MessageEvent('message', { data: { type: 'otra-cosa' }, origin: 'https://docusmart.online' }))
    expect(cb).not.toHaveBeenCalled()
    dispatchSw(new MessageEvent('message', { data: { type: 'offline-ready' }, origin: 'https://docusmart.online' }))
    expect(cb).toHaveBeenCalledTimes(1)
    stop()
    dispatchSw(new MessageEvent('message', { data: { type: 'offline-ready' }, origin: 'https://docusmart.online' }))
    expect(cb).toHaveBeenCalledTimes(1)
    expect(onOfflineReady(cb, fakeWindow({ sw: false }).win)()).toBeUndefined()
  })

  it('recuerda que la app instalada ya funciona sin conexión (W-112)', () => {
    const store = new Map<string, string>()
    const a = fakeWindow({ standalone: true, controller: true })
    ;(a.win as unknown as { localStorage: Storage }).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) } as Storage
    expect(isOfflineReady(a.win)).toBe(false)
    onOfflineReady(() => undefined, a.win)
    a.dispatchSw(new MessageEvent('message', { data: { type: 'offline-ready' }, origin: 'https://otro.com' }))
    expect(isOfflineReady(a.win)).toBe(false)
    a.dispatchSw(new MessageEvent('message', { data: { type: 'offline-ready' }, origin: 'https://docusmart.online' }))
    expect(store.get('ds-offline-ready')).toBe('1')
    expect(isOfflineReady(a.win)).toBe(true)
  })

  it('solo promete funcionar sin conexión en la app instalada, con el service worker activo y el aviso ya recibido', () => {
    const flag = { getItem: () => '1', setItem: () => undefined } as unknown as Storage
    const mk = (opts: Parameters<typeof fakeWindow>[0], storage?: Storage) => {
      const a = fakeWindow(opts)
      ;(a.win as unknown as { localStorage?: Storage }).localStorage = storage
      return a.win
    }
    expect(isOfflineReady(mk({ standalone: true, controller: true }, flag))).toBe(true)
    // pestaña normal: no guarda todas las herramientas, no se promete
    expect(isOfflineReady(mk({ standalone: false, controller: true }, flag))).toBe(false)
    // sin service worker activo todavía
    expect(isOfflineReady(mk({ standalone: true, controller: false }, flag))).toBe(false)
    // sin almacenamiento (navegación privada): no falla y no promete
    expect(isOfflineReady(mk({ standalone: true, controller: true }))).toBe(false)
  })

  it('el sello dice "sin conexión" solo cuando es verdad', () => {
    expect(connectivityNote(false, false)).toBe('offline')
    expect(connectivityNote(false, true)).toBe('offline')
    expect(connectivityNote(true, true)).toBe('ready')
    expect(connectivityNote(true, false)).toBe('none')
  })

  it('solo guarda archivos del propio sitio y de sus carpetas cacheables', () => {
    const o = 'https://docusmart.online'
    expect(
      urlsToCache(
        [`${o}/assets/a.js`, `${o}/assets/a.js`, `${o}/pdfjs/pdf.worker.mjs`, `${o}/__/firebase/init.js`, `${o}/app/`, 'https://otro.com/assets/x.js', 'no es url'],
        o,
      ),
    ).toEqual(['/assets/a.js', '/pdfjs/pdf.worker.mjs'])
  })

  it('no registra en desarrollo ni sin soporte', () => {
    const a = fakeWindow()
    registerServiceWorker(a.win, false)
    expect(a.register).not.toHaveBeenCalled()
    const b = fakeWindow({ sw: false })
    expect(() => registerServiceWorker(b.win, true)).not.toThrow()
  })
})

describe('instalar la web', () => {
  it('no se ofrece en Android ni si ya está instalada', () => {
    expect(shouldOfferInstall(DESKTOP, false)).toBe(true)
    expect(shouldOfferInstall(ANDROID, false)).toBe(false)
    expect(shouldOfferInstall(DESKTOP, true)).toBe(false)
  })

  it('guarda el aviso del navegador, lo muestra una vez y avisa el resultado', async () => {
    const { win, dispatch } = fakeWindow()
    const seen: boolean[] = []
    const stop = watchInstallPrompt((v) => seen.push(v), win)
    expect(seen).toEqual([false])

    const e = installEvent('accepted')
    dispatch(e)
    expect(e.defaultPrevented).toBe(true)
    expect(seen.at(-1)).toBe(true)

    await expect(promptInstall()).resolves.toBe(true)
    expect(e.prompt).toHaveBeenCalledTimes(1)
    expect(seen.at(-1)).toBe(false)
    await expect(promptInstall()).resolves.toBe(false)

    dispatch(installEvent('dismissed'))
    await expect(promptInstall()).resolves.toBe(false)

    dispatch(installEvent('accepted'))
    dispatch(new Event('appinstalled'))
    expect(seen.at(-1)).toBe(false)
    stop()
  })

  it('en Android avisa que no hay instalación y no escucha', () => {
    const { win, dispatch } = fakeWindow({ ua: ANDROID })
    const seen: boolean[] = []
    watchInstallPrompt((v) => seen.push(v), win)()
    dispatch(installEvent('accepted'))
    expect(seen).toEqual([false])
  })

  it('guarda el aviso aunque llegue antes de que la interfaz escuche', () => {
    const { win, dispatch } = fakeWindow()
    captureInstallPrompt(win)
    captureInstallPrompt(win) // una sola vez por ventana
    dispatch(installEvent('accepted'))
    const seen: boolean[] = []
    const stop = watchInstallPrompt((v) => seen.push(v), win)
    expect(seen).toEqual([true])
    stop()
  })
})

describe('versión nueva', () => {
  it('avisa cuando un service worker nuevo toma una página que ya tenía uno', () => {
    const a = fakeWindow({ controller: true })
    const cb = vi.fn()
    const stop = onUpdateReady(cb, a.win)
    a.dispatchSw(new Event('controllerchange'))
    a.dispatchSw(new Event('controllerchange'))
    expect(cb).toHaveBeenCalledTimes(1)
    stop()
  })

  it('la primera instalación no cuenta como versión nueva', () => {
    const a = fakeWindow({ controller: false })
    const cb = vi.fn()
    onUpdateReady(cb, a.win)
    a.dispatchSw(new Event('controllerchange'))
    expect(cb).not.toHaveBeenCalled()
  })

  it('si falla la carga de un módulo viejo, evita el error y ofrece actualizar', () => {
    const a = fakeWindow({ sw: false })
    const cb = vi.fn()
    const stop = onUpdateReady(cb, a.win)
    const e = new Event('vite:preloadError', { cancelable: true })
    a.dispatch(e)
    expect(e.defaultPrevented).toBe(true)
    expect(cb).toHaveBeenCalledTimes(1)
    stop()
    a.dispatch(new Event('vite:preloadError', { cancelable: true }))
    expect(cb).toHaveBeenCalledTimes(1)
  })

  it('busca versión nueva al volver a la ventana y cada hora', () => {
    const a = fakeWindow()
    const reg = { update: vi.fn().mockResolvedValue(undefined) }
    const stop = watchForUpdates(reg, a.win)
    expect(a.win.setInterval).toHaveBeenCalledWith(expect.any(Function), UPDATE_CHECK_MS)
    a.dispatchDoc(new Event('visibilitychange'))
    expect(reg.update).toHaveBeenCalledTimes(1)
    a.doc.visibilityState = 'hidden'
    a.dispatchDoc(new Event('visibilitychange'))
    expect(reg.update).toHaveBeenCalledTimes(1)
    const tick = (a.win.setInterval as unknown as { mock: { calls: Array<[() => void]> } }).mock.calls[0][0]
    tick()
    expect(reg.update).toHaveBeenCalledTimes(2)
    stop()
    expect(a.win.clearInterval).toHaveBeenCalledWith(7)
  })

  it('el registro deja programada la búsqueda de versiones', async () => {
    const a = fakeWindow()
    registerServiceWorker(a.win, true)
    await vi.waitFor(() => expect(a.win.setInterval).toHaveBeenCalled())
  })
})

describe('ayuda de DocuSmart Desktop', () => {
  const EDGE = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 Edg/131.0'
  const FIREFOX = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:132.0) Gecko/20100101 Firefox/132.0'
  const SAFARI_MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15'
  const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
  it('reconoce el navegador para dar los pasos exactos', () => {
    expect(desktopBrowser(EDGE)).toBe('edge')
    expect(desktopBrowser(DESKTOP)).toBe('chrome')
    expect(desktopBrowser(FIREFOX)).toBe('firefox')
    expect(desktopBrowser(SAFARI_MAC)).toBe('safari')
    expect(desktopBrowser('curl/8')).toBe('other')
  })
  it('explica instalarla, los atajos de la instalada o la app de Play en el celular', () => {
    expect(desktopGuideMode(DESKTOP, false)).toBe('install')
    expect(desktopGuideMode(EDGE, true)).toBe('installed')
    expect(desktopGuideMode(ANDROID, false)).toBe('mobile')
    expect(desktopGuideMode(IPHONE, false)).toBe('mobile')
  })
})

describe('una sola ventana', () => {
  const launchWindow = (hash = '') => {
    let consumer: ((p: { targetURL?: string }) => void) | null = null
    const win = { location: { origin: 'https://docusmart.online', hash }, launchQueue: { setConsumer: (c: typeof consumer) => (consumer = c) } }
    handleLaunches(win as unknown as Window)
    return { win, launch: (targetURL?: string) => consumer?.({ targetURL }) }
  }
  it('desde un acceso directo va a esa herramienta en la ventana abierta', () => {
    const { win, launch } = launchWindow('#/qr')
    launch('https://docusmart.online/app/#/pdf/unir')
    expect(win.location.hash).toBe('#/pdf/unir')
  })
  it('desde el ícono (sin #) se queda donde estaba; ignora otros sitios y URLs raras', () => {
    const { win, launch } = launchWindow('#/estudio/notas')
    launch('https://docusmart.online/app/')
    launch('https://otro.com/app/#/pdf/unir')
    launch('no es url')
    launch(undefined)
    expect(win.location.hash).toBe('#/estudio/notas')
  })
  it('sin launchQueue (otros navegadores) no hace nada', () => {
    expect(() => handleLaunches({ location: { origin: 'x', hash: '' } } as unknown as Window)).not.toThrow()
  })
})

describe('manifest', () => {
  const root = process.cwd()
  const m = JSON.parse(readFileSync(join(root, 'public', 'manifest.webmanifest'), 'utf-8'))
  it('es instalable: nombre, inicio en la app, standalone e íconos de 192 y 512', () => {
    expect(m.name).toBeTruthy()
    expect(m.start_url).toBe('/app/')
    expect(m.display).toBe('standalone')
    expect(m.launch_handler).toEqual({ client_mode: 'focus-existing' })
    const sizes = m.icons.map((i: { sizes: string }) => i.sizes)
    expect(sizes).toContain('192x192')
    expect(sizes).toContain('512x512')
    expect(m.icons.some((i: { purpose?: string }) => i.purpose === 'maskable')).toBe(true)
  })
  it('todos los íconos existen', () => {
    const files = [...m.icons, ...m.shortcuts.flatMap((s: { icons: unknown[] }) => s.icons)].map((i: { src: string }) => i.src)
    for (const src of files) expect(existsSync(join(root, 'public', src)), src).toBe(true)
  })
  it('capturas para la Microsoft Store (W-150.12): PNG de 1280 × 800 que existen, con su descripción', () => {
    expect(m.screenshots.length).toBeGreaterThanOrEqual(1)
    for (const s of m.screenshots as { src: string; sizes: string; type: string; form_factor: string; label: string }[]) {
      expect(s.sizes, s.src).toBe('1280x800')
      expect(s.type, s.src).toBe('image/png')
      expect(s.form_factor, s.src).toBe('wide')
      expect(s.label, s.src).toBeTruthy()
      const png = readFileSync(join(root, 'public', s.src))
      // Ancho y alto del encabezado IHDR del PNG.
      expect([png.readUInt32BE(16), png.readUInt32BE(20)], s.src).toEqual([1280, 800])
    }
  })
  it('el service worker trae la marca de versión que reemplaza el build', () => {
    const sw = readFileSync(join(root, 'src', 'sw', 'sw.js'), 'utf-8')
    expect(sw).toContain("'__SW_VERSION__'")
    expect(sw).toContain('/*__SW_TOOLS__*/ []')
  })
})
