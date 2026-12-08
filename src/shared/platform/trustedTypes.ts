/**
 * Política por defecto de Trusted Types (la CSP exige `require-trusted-types-for 'script'`).
 *
 * Con Trusted Types el navegador rechaza cualquier string que llegue a un
 * "sink" peligroso (innerHTML, script.src, new Worker, eval…) salvo que pase
 * por una política. Esta es la única política del sitio:
 *  - HTML como texto: nunca. El sitio arma el DOM con APIs seguras.
 *  - Código como texto (eval, new Function): nunca.
 *  - URLs de scripts/workers: solo del propio dominio, blob: creados por la
 *    página (pdf.js), Google Tag Manager (analítica, solo con consentimiento)
 *    y AdSense únicamente cuando los anuncios están activos (W-90).
 *  - De Google Tag Manager, solo `/gtag/js` y `/gtag/destination` con el ID de
 *    Analytics propio (W-173): un contenedor ajeno (`?id=<otro>`) serviría para
 *    saltarse la CSP si alguna vez hubiera una inyección de HTML.
 *
 * Debe importarse antes que cualquier otro módulo en cada punto de entrada.
 */
import { adsEnabled, ADS_ORIGIN } from './adsConfig'

/** Scripts que carga AdSense además del principal: verificación de tráfico y mensaje de consentimiento. */
const ADS_EXTRA_ORIGINS = ['https://tpc.googlesyndication.com', 'https://fundingchoicesmessages.google.com']
const ADS_HOST_SUFFIX = '.adtrafficquality.google'

const GTM_ORIGIN = 'https://www.googletagmanager.com'
const GTM_PATHS = ['/gtag/js', '/gtag/destination']
/** ID de Analytics propio (el mismo que usa Firebase); sin él no se acepta nada de Google Tag Manager. */
const OWN_TAG_IDS: readonly string[] = [import.meta.env.VITE_FIREBASE_MEASUREMENT_ID as string | undefined].filter(
  (id): id is string => !!id && id.trim() !== '',
)

export function scriptOrigins(ads = adsEnabled()): string[] {
  return [GTM_ORIGIN, ...(ads ? [ADS_ORIGIN, ...ADS_EXTRA_ORIGINS] : [])]
}

/** ¿Es el script de Google Tag Manager de nuestra propia etiqueta? */
export function isOwnGtagUrl(url: URL, tagIds: readonly string[] = OWN_TAG_IDS): boolean {
  const id = url.searchParams.get('id')
  return url.origin === GTM_ORIGIN && GTM_PATHS.includes(url.pathname) && !!id && tagIds.includes(id)
}

export function isAllowedScriptUrl(raw: string, base = location.href, ads = adsEnabled(), tagIds: readonly string[] = OWN_TAG_IDS): boolean {
  let url: URL
  try {
    url = new URL(raw, base)
  } catch {
    return false
  }
  if (url.protocol === 'blob:') return url.href.startsWith(`blob:${new URL(base).origin}/`)
  if (ads && url.protocol === 'https:' && url.hostname.endsWith(ADS_HOST_SUFFIX)) return true
  if (url.origin === GTM_ORIGIN) return isOwnGtagUrl(url, tagIds)
  return url.origin === new URL(base).origin || scriptOrigins(ads).includes(url.origin)
}

type TrustedTypesFactory = {
  createPolicy: (
    name: string,
    rules: {
      createHTML?: (s: string) => string
      createScript?: (s: string) => string
      createScriptURL?: (s: string) => string
    },
  ) => unknown
  defaultPolicy?: unknown
}

export function installTrustedTypesPolicy() {
  const tt = (globalThis as { trustedTypes?: TrustedTypesFactory }).trustedTypes
  // Navegadores sin Trusted Types (Firefox, Safari antiguos): no hay nada que instalar.
  if (!tt || tt.defaultPolicy) return
  tt.createPolicy('default', {
    createHTML: () => {
      throw new TypeError('Trusted Types: no se permite insertar HTML como texto.')
    },
    createScript: () => {
      throw new TypeError('Trusted Types: no se permite ejecutar código como texto.')
    },
    createScriptURL: (s) => {
      if (isAllowedScriptUrl(s)) return s
      throw new TypeError(`Trusted Types: script bloqueado (${s}).`)
    },
  })
}

installTrustedTypesPolicy()
