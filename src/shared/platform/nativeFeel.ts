// Detalles «nativos» de la app web instalada (W-149.15): que no parezca una página web.
// - La barra de estado toma el color del fondo según el tema.
// - El gesto o botón «atrás» cierra primero la ventana abierta (Ajustes, asistente, escáner…).
// - Una vibración muy corta al terminar una herramienta (solo la app instalada; iPhone no vibra desde la web).
// - Con el teclado abierto se oculta la barra inferior, para que no tape los campos.
import { useEffect, useRef } from 'react'

/** ¿Corre como app instalada (PWA o dentro de la app nativa)? */
export function isInstalled(): boolean {
  if (typeof matchMedia !== 'function') return false
  return matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || (navigator as { standalone?: boolean }).standalone === true
}

/* ───────────── Barra de estado ───────────── */

const hex2 = (n: number) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, '0')

/**
 * Color calculado por el navegador → `#rrggbb`. Chrome devuelve `rgb(…)` o, si el color sale de una
 * mezcla, `color(srgb r g b)` con valores de 0 a 1; algunas barras de estado solo entienden el primero.
 * Null si es transparente o de otro espacio de color. Exportada para las pruebas.
 */
export function toHexColor(css: string): string | null {
  const rgb = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(css.trim())
  const srgb = /^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/.exec(css.trim())
  const m = rgb ?? srgb
  if (!m) return null
  if (m[4] !== undefined && Number.parseFloat(m[4]) === 0) return null
  const scale = srgb ? 255 : 1
  return `#${[m[1], m[2], m[3]].map((v) => hex2(Number.parseFloat(v) * scale)).join('')}`
}

/**
 * Pone en <meta name="theme-color"> el color de fondo de la página. Se toma ya calculado (rgb), porque
 * el fondo puede venir de una mezcla con el acento (`color-mix`) que la barra de estado no entiende.
 */
export function syncStatusBar(page: HTMLElement | null = document.body) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  const color = page ? toHexColor(getComputedStyle(page).backgroundColor) : null
  if (meta && color && meta.content !== color) meta.content = color
}

/** Mantiene la barra de estado al día cada vez que cambia el tema. Devuelve cómo dejar de hacerlo. */
export function followThemeInStatusBar(root: HTMLElement = document.documentElement): () => void {
  syncStatusBar()
  const observer = new MutationObserver(() => syncStatusBar())
  observer.observe(root, { attributes: true, attributeFilter: ['data-theme', 'style'] })
  return () => observer.disconnect()
}

/* ───────────── Atrás cierra la ventana ───────────── */

let nextId = 0

/**
 * Mientras la ventana está abierta, «atrás» la cierra en vez de salir de la pantalla: al abrir se agrega
 * una entrada al historial (con la misma dirección), y al cerrarla con su botón se quita.
 */
export function useBackToClose(onClose: () => void, open = true) {
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    if (!open) return
    const id = `ds-dialog-${++nextId}`
    let pushed = false
    let closedByBack = false
    // Después de un instante: en desarrollo, StrictMode monta y desmonta dos veces seguidas.
    const timer = setTimeout(() => {
      history.pushState({ ...(history.state ?? {}), dsDialog: id }, '')
      pushed = true
    }, 0)
    const onPop = () => {
      if (!pushed || history.state?.dsDialog === id) return
      closedByBack = true
      close.current()
    }
    addEventListener('popstate', onPop)
    return () => {
      clearTimeout(timer)
      removeEventListener('popstate', onPop)
      // Cerrada con su botón: se quita la entrada, salvo que ya se haya ido a otra pantalla.
      if (pushed && !closedByBack && history.state?.dsDialog === id) history.back()
    }
  }, [open])
}

/* ───────────── Vibración al terminar ───────────── */

/** Vibración muy corta al terminar bien una herramienta, solo en la app instalada. */
export function hapticDone() {
  if (!isInstalled()) return
  try {
    navigator.vibrate?.(15)
  } catch {
    // Algunos navegadores lo bloquean sin un toque reciente: no pasa nada.
  }
}

/* ───────────── Teclado ───────────── */

/** Diferencia de alto a partir de la cual se considera que el teclado está abierto. */
const KEYBOARD_MIN_PX = 150

const isTextField = (el: Element | null) =>
  !!el && (el instanceof HTMLTextAreaElement || (el instanceof HTMLElement && el.isContentEditable) || (el instanceof HTMLInputElement && !['button', 'checkbox', 'radio', 'range', 'file', 'color', 'submit', 'reset', 'image'].includes(el.type)))

/** Marca `data-keyboard="open"` en <html> mientras el teclado en pantalla está abierto. */
export function watchKeyboard(root: HTMLElement = document.documentElement, win: Window = window): () => void {
  const vv = win.visualViewport
  if (!vv) return () => {}
  const update = () => {
    const open = win.innerHeight - vv.height > KEYBOARD_MIN_PX && isTextField(win.document.activeElement)
    if (open) root.dataset.keyboard = 'open'
    else delete root.dataset.keyboard
  }
  vv.addEventListener('resize', update)
  win.addEventListener('focusin', update)
  win.addEventListener('focusout', update)
  return () => {
    vv.removeEventListener('resize', update)
    win.removeEventListener('focusin', update)
    win.removeEventListener('focusout', update)
  }
}
