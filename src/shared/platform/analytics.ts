/**
 * Analítica web de DocuSmart sobre el mismo proyecto Firebase que la app
 * Android (docusmart-8904e). Los nombres de eventos replican los de
 * `DocuSmartAnalytics.kt` para poder comparar plataformas en un solo
 * panel; cada evento lleva además `platform: "web"`.
 *
 * Reglas:
 *  - Firebase solo se descarga si hay configuración (.env.local) y el
 *    visitante aceptó en el banner de consentimiento.
 *  - Un fallo de analítica nunca interrumpe al usuario: se descarta.
 *  - Jamás se envían nombres de archivo ni contenido, solo tipos y conteos.
 */
import type { Analytics } from '@firebase/analytics'
import { adsEnabled } from './adsConfig'
import { isNative } from './native/platform'
import { hapticDone } from './nativeFeel'

type Params = Record<string, string | number | boolean>

const CONSENT_KEY = 'ds-consent'
/** Con anuncios activos (W-90), la decisión debe haberse tomado viendo el aviso que los menciona. */
const SCOPE_KEY = 'ds-consent-scope'
export type Consent = 'granted' | 'denied'

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID as string | undefined,
}

// Dentro de la app de iPhone (W-149) no hay analítica web: su CSP no deja salir nada a Google ni admite la
// política de Trusted Types de Firebase (W-173).
export const analyticsConfigured = Boolean(config.apiKey && config.appId && config.measurementId) && !isNative()

/**
 * Hay algo que consentir: analítica configurada o anuncios activos (W-90). Dentro de la app de iPhone no hay
 * ni lo uno ni lo otro (AdSense no se permite en una app; serían anuncios de AdMob, W-149.16), así que ni el
 * aviso de cookies ni «Preferencias de cookies» aparecen allí (W-173).
 */
export const consentNeeded = analyticsConfigured || (adsEnabled() && !isNative())

let analytics: Analytics | null = null
let loading: Promise<void> | null = null
// Eventos ocurridos antes de que Firebase termine de cargar.
const queue: Array<[string, Params | undefined]> = []

export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY)
    // Una decisión anterior a los anuncios no vale para ellos: se vuelve a preguntar.
    if (adsEnabled() && localStorage.getItem(SCOPE_KEY) !== 'ads') return null
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value)
    if (adsEnabled()) localStorage.setItem(SCOPE_KEY, 'ads')
  } catch {
    /* almacenamiento bloqueado: el consentimiento dura solo esta visita */
  }
  // Avisa a quien dependa de la decisión (los espacios de publicidad, W-90).
  try {
    globalThis.dispatchEvent?.(new CustomEvent('ds-consent', { detail: value }))
  } catch {
    /* entorno sin eventos: nada que avisar */
  }
  if (value === 'granted') {
    if (analytics) void setCollection(true)
    else void load()
    return
  }
  queue.length = 0
  if (analytics) void setCollection(false)
  clearAnalyticsCookies()
}

async function setCollection(enabled: boolean) {
  try {
    const { setAnalyticsCollectionEnabled } = await import('@firebase/analytics')
    if (analytics) setAnalyticsCollectionEnabled(analytics, enabled)
  } catch {
    /* sin analítica cargada: nada que apagar */
  }
}

/** Borra las cookies _ga / _ga_* del dominio actual y del dominio raíz. */
function clearAnalyticsCookies() {
  const host = location.hostname
  const domains = ['', host, '.' + host, '.' + host.split('.').slice(-2).join('.')]
  for (const c of document.cookie.split(';')) {
    const name = c.split('=')[0].trim()
    if (!name.startsWith('_ga')) continue
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? '; domain=' + d : ''}`
    }
  }
}

async function load() {
  if (!analyticsConfigured || analytics || loading) return loading ?? undefined
  loading = (async () => {
    try {
      const [{ initializeApp }, fa] = await Promise.all([
        import('@firebase/app'),
        import('@firebase/analytics'),
      ])
      if (!(await fa.isSupported())) return
      const app = initializeApp(config)
      analytics = fa.initializeAnalytics(app, {
        config: { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false },
      })
      for (const [name, params] of queue.splice(0)) fa.logEvent(analytics, name, { platform: 'web', ...params })
    } catch {
      analytics = null
    }
  })()
  return loading
}

// ── Evento único por herramienta (W-161.1) ───────────────────────────
// Cada herramienta manda su propio evento (pdf_tool_used, ocr_done, qr_created…) y así no se pueden comparar.
// Además de esos, al terminar o fallar cualquier herramienta del catálogo sale `tool_done` / `tool_error`
// con `{ tool: <clave del catálogo> }` ("pdf/unir", "convertir/word-pdf"…). La herramienta abierta la fija
// quien monta la pantalla (App o la página propia de la herramienta) con setCurrentTool.

/** Eventos que significan "la herramienta entregó su resultado". */
const DONE_EVENTS = new Set([
  'pdf_tool_used', 'image_tool_used', 'conversion_success', 'media_done', 'ocr_done', 'image_ocr_done',
  'transcription_done', 'scan_saved', 'qr_created', 'qr_exported', 'qr_scanned', 'text_compare',
  'metadata_removed', 'hash_calculated', 'hash_verified', 'hash_list_verified', 'hash_compared', 'hash_certificate',
  'files_renamed', 'cv_created', 'cover_letter_created', 'billing_created', 'archive_created', 'archive_extracted',
  'pdf_compress_result', 'pdf_compress_batch', 'password_generated',
])
/** Eventos de error de una herramienta. */
const ERROR_EVENTS = new Set(['app_error', 'conversion_error', 'media_failed'])
/** Acciones intermedias que viajan como pdf_tool_used pero no son un resultado. */
const NOT_A_RESULT = new Set(['form_field_add', 'form_answers_save', 'form_answers_load'])
/** Un mismo resultado a veces manda dos eventos (comprimir: pdf_tool_used + pdf_compress_result): se cuenta una vez. */
const SAME_RESULT_MS = 3000

let currentTool: string | null = null
let last: { name: string; tool: string; at: number } | null = null

/** Herramienta del catálogo abierta ahora (null fuera de una herramienta). */
export function setCurrentTool(key: string | null) {
  currentTool = key
  last = null
}

/** Qué evento unificado corresponde a `name`, o null. Exportada para las pruebas. */
export function toolOutcome(name: string, params: Params | undefined, now = Date.now()): ['tool_done' | 'tool_error', Params] | null {
  if (!currentTool) return null
  const kind = DONE_EVENTS.has(name) ? 'tool_done' : ERROR_EVENTS.has(name) ? 'tool_error' : null
  if (!kind || (kind === 'tool_done' && NOT_A_RESULT.has(String(params?.tool_name)))) return null
  if (last && last.name === kind && last.tool === currentTool && now - last.at < SAME_RESULT_MS) return null
  last = { name: kind, tool: currentTool, at: now }
  return [kind, { tool: currentTool }]
}

export function track(name: string, params?: Params) {
  const outcome = toolOutcome(name, params)
  // Vibración corta al terminar una herramienta (W-149.15): no envía nada, así que va con o sin consentimiento.
  if (outcome?.[0] === 'tool_done') hapticDone()
  if (!analyticsConfigured || getConsent() !== 'granted') return
  send(name, params)
  if (outcome) send(...outcome)
}

function send(name: string, params?: Params) {
  if (!analytics) {
    queue.push([name, params])
    void load()
    return
  }
  void import('@firebase/analytics')
    .then(({ logEvent }) => analytics && logEvent(analytics, name, { platform: 'web', ...params }))
    .catch(() => {})
}

/** Vista de pantalla con el mismo evento que la app (screen_view). */
export function trackScreen(screenName: string) {
  track('screen_view', { firebase_screen: screenName, firebase_screen_class: screenName })
}

/** Arranca la analítica si el visitante ya había aceptado antes. */
export function initAnalytics() {
  if (getConsent() === 'granted') void load()
}
