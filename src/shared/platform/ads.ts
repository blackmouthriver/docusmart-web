/**
 * Espacios de publicidad (W-90). Reglas:
 *  - Solo si hay ID para ese lugar (adsConfig.ts) y el visitante aceptó en el
 *    aviso de cookies. Sin las dos cosas no se descarga nada de Google.
 *  - Nunca en páginas en euskera: AdSense no admite ese idioma (adLangSupported).
 *  - Nunca encima de la herramienta, del resultado ni del visor: en las páginas
 *    de herramientas y en las guías va antes de las preguntas frecuentes; en
 *    /herramientas, después de la tercera categoría. En la app web no hay anuncios.
 *  - Carga diferida: el bloque se pide cuando está por entrar en pantalla y, en las páginas de herramientas,
 *    solo mientras la persona no tenga nada suyo abierto en la herramienta (adsHold.ts, W-171).
 *  - Si el visitante retira el consentimiento, los espacios desaparecen.
 */
import { AD_SLOTS, ADS_CLIENT, ADS_SCRIPT, type AdPlace } from './adsConfig'
import { adAllowed, adLabel, adLangSupported, CONSENT_EVENT } from './adsPolicy'
import { adsHeld, HOLD_EVENT } from './adsHold'

export { adAllowed, CONSENT_EVENT }

let script: HTMLScriptElement | null = null

function loadScript() {
  if (script) return
  void import('./ads.css').catch(() => undefined)
  script = document.createElement('script')
  script.async = true
  script.crossOrigin = 'anonymous'
  script.src = ADS_SCRIPT
  document.head.append(script)
}

/** Arma el espacio (etiqueta visible + bloque adaptable) y lo pide al acercarse a la pantalla. */
export function createAdSlot(place: AdPlace, lang = document.documentElement.lang): HTMLElement {
  const box = document.createElement('aside')
  box.className = 'ad-slot'
  box.dataset.ad = place
  box.setAttribute('aria-label', adLabel(lang))
  const label = document.createElement('span')
  label.className = 'ad-label'
  label.setAttribute('aria-hidden', 'true')
  label.textContent = adLabel(lang)
  const ins = document.createElement('ins')
  ins.className = 'adsbygoogle'
  ins.dataset.adClient = ADS_CLIENT
  ins.dataset.adSlot = AD_SLOTS[place]
  ins.dataset.adFormat = 'auto'
  ins.dataset.fullWidthResponsive = 'true'
  box.append(label, ins)

  const request = () => {
    loadScript()
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] }
      ;(w.adsbygoogle = w.adsbygoogle ?? []).push({})
    } catch {
      /* un anuncio que falla nunca interrumpe al usuario */
    }
  }
  // Se pide cuando el espacio está cerca de la pantalla y no hay un documento de la persona abierto; si lo hay,
  // espera a que la herramienta quede vacía (HOLD_EVENT) y a que el espacio siga a la vista.
  let near = !('IntersectionObserver' in window)
  let done = false
  let io: IntersectionObserver | null = null
  const tryRequest = () => {
    if (done || !near || adsHeld()) return
    done = true
    io?.disconnect()
    window.removeEventListener(HOLD_EVENT, tryRequest)
    request()
  }
  window.addEventListener(HOLD_EVENT, tryRequest)
  if (!near) {
    io = new IntersectionObserver(
      (entries) => {
        near = entries.some((e) => e.isIntersecting)
        tryRequest()
      },
      // En las páginas de herramientas, solo con el espacio ya en pantalla: con 400 px de margen, en una herramienta
      // corta AdSense se descargaba al abrir la página, antes de que la persona eligiera su archivo (W-171).
      { rootMargin: place === 'tool' ? '0px' : '400px 0px' },
    )
    queueMicrotask(() => io?.observe(box))
  } else tryRequest()
  return box
}

/** Dónde va el anuncio en las páginas estáticas: antes de las preguntas o tras la 3.ª categoría. */
function anchorFor(place: AdPlace): { node: Element; before: boolean } | null {
  if (place === 'tool' || place === 'guide') {
    const faq = document.querySelector('.tp-faq')?.closest('section')
    return faq ? { node: faq, before: true } : null
  }
  if (place === 'hub') {
    const third = document.querySelectorAll('[data-cat]')[2]
    return third ? { node: third, before: false } : null
  }
  return null
}

/** Páginas de herramientas, guías y /herramientas: coloca el espacio y lo sigue según el consentimiento. */
export function mountPageAd(place: AdPlace) {
  if (AD_SLOTS[place].trim() === '' || !adLangSupported(document.documentElement.lang)) return
  const sync = () => {
    const current = document.querySelector(`.ad-slot[data-ad="${place}"]`)
    if (!adAllowed(place)) {
      current?.remove()
      return
    }
    if (current) return
    const anchor = anchorFor(place)
    if (!anchor) return
    const slot = createAdSlot(place)
    if (anchor.before) anchor.node.before(slot)
    else anchor.node.after(slot)
  }
  window.addEventListener(CONSENT_EVENT, sync)
  sync()
}
