/**
 * «Probar sin conexión» (W-175): privacidad que la persona puede comprobar. Se descargan todas las
 * herramientas (lo mismo que hace la app instalada), se le pide quitar la conexión y, si obtiene el
 * resultado sin red, se le confirma que su archivo no salió del equipo.
 */

export type OfflineStep = 'idle' | 'preparing' | 'ready' | 'offline' | 'done' | 'failed' | 'unsupported'

/** Tiempo máximo para que el service worker esté listo, y para descargar todo (~5 MB). */
const READY_TIMEOUT = 15_000
const PRECACHE_TIMEOUT = 5 * 60_000

const withTimeout = <T>(p: Promise<T>, ms: number): Promise<T | 'timeout'> =>
  Promise.race([p, new Promise<'timeout'>((resolve) => setTimeout(() => resolve('timeout'), ms))])

/**
 * Pide al service worker todas las herramientas y espera su respuesta.
 * 'unsupported': el navegador no deja usar el sitio sin conexión (ventana privada, sin service worker).
 */
export async function prepareOffline(win: Window = window): Promise<'ready' | 'failed' | 'unsupported'> {
  const sw = win.navigator.serviceWorker
  if (!win.isSecureContext || !sw) return 'unsupported'
  let reg: ServiceWorkerRegistration | 'timeout'
  try {
    reg = await withTimeout(sw.ready, READY_TIMEOUT)
  } catch {
    return 'unsupported'
  }
  if (reg === 'timeout' || !reg.active) return 'unsupported'
  const active = reg.active
  const done = new Promise<number>((resolve) => {
    const onMessage = (e: MessageEvent) => {
      const data = e.data as { type?: string; failed?: number } | null
      if (e.origin !== win.location.origin || data?.type !== 'precache-done') return
      sw.removeEventListener('message', onMessage)
      resolve(data.failed ?? 0)
    }
    sw.addEventListener('message', onMessage)
  })
  active.postMessage({ type: 'precache-tools', reply: true })
  const failed = await withTimeout(done, PRECACHE_TIMEOUT)
  if (failed === 'timeout' || failed > 0) return 'failed'
  // Sin un service worker que controle la página, lo descargado no se usaría al quitar la red.
  return sw.controller ? 'ready' : 'unsupported'
}

/** Paso siguiente según la conexión: sin red se puede probar; con red, se espera. */
export function stepForConnection(step: OfflineStep, online: boolean): OfflineStep {
  if (step === 'ready' && !online) return 'offline'
  if (step === 'offline' && online) return 'ready'
  return step
}

/** Al aparecer un resultado: si fue sin conexión, la prueba se cumplió. */
export function stepForResult(step: OfflineStep, online: boolean): OfflineStep {
  return step === 'offline' && !online ? 'done' : step
}
