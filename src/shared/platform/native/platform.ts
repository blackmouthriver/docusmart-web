/**
 * Capa de plataforma (W-149.6): ¿la web corre dentro de la app nativa (Capacitor, W-149) o en el navegador?
 *
 * No importa `@capacitor/core`: dentro de la app, Capacitor inyecta `window.Capacitor` antes de cargar la
 * página, con `isNativePlatform()`, `getPlatform()` y los plugins registrados en `Plugins`. Así el sitio
 * web no carga nada de más y, cuando exista la app (W-149.5), esta capa la reconoce sola.
 */

export type NativeName = 'ios' | 'android'

type CapacitorGlobal = {
  isNativePlatform?: () => boolean
  getPlatform?: () => string
  Plugins?: Record<string, unknown>
}

type Host = { Capacitor?: CapacitorGlobal }

const defaultHost = (): Host => globalThis as unknown as Host

function capacitor(host: Host): CapacitorGlobal | null {
  const c = host.Capacitor
  return c && typeof c === 'object' ? c : null
}

/** true dentro de la app de iOS o Android; false en cualquier navegador (también en la PWA instalada). */
export function isNative(host: Host = defaultHost()): boolean {
  try {
    return capacitor(host)?.isNativePlatform?.() === true
  } catch {
    return false
  }
}

/** 'ios' o 'android' dentro de la app; null en el navegador. */
export function nativePlatform(host: Host = defaultHost()): NativeName | null {
  if (!isNative(host)) return null
  const p = capacitor(host)?.getPlatform?.()
  return p === 'ios' || p === 'android' ? p : null
}

/** Un plugin nativo registrado (Filesystem, Share…), o null si no está o si no es la app. */
export function nativePlugin<T>(name: string, host: Host = defaultHost()): T | null {
  if (!isNative(host)) return null
  const plugin = capacitor(host)?.Plugins?.[name]
  return plugin && typeof plugin === 'object' ? (plugin as T) : null
}

/**
 * Qué partes del sitio tienen sentido en esta plataforma. Dentro de la app no hay service worker (WKWebView
 * no lo admite en Capacitor y todo va empaquetado, W-149.8), ni botón de instalar la PWA, ni ayuda de
 * DocuSmart Desktop, ni AdSense (no se permite dentro de una app; en iOS serían anuncios de AdMob, W-149.16).
 */
export type PlatformFeatures = {
  serviceWorker: boolean
  installPrompt: boolean
  desktopHelp: boolean
  webAds: boolean
}

export function platformFeatures(host: Host = defaultHost()): PlatformFeatures {
  const web = !isNative(host)
  return { serviceWorker: web, installPrompt: web, desktopHelp: web, webAds: web }
}
