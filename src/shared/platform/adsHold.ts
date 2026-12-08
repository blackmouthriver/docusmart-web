/**
 * Anuncios diferidos en las páginas de herramientas (W-171): mientras la persona tenga algo suyo abierto en la
 * herramienta (un archivo elegido, arrastrado o pegado, o un texto que escribió), AdSense no se descarga. Así su
 * script nunca convive con un documento recién abierto. Cuando la herramienta vuelve a quedar vacía, el anuncio
 * puede cargarse si su espacio está en pantalla. Si el script ya se había cargado antes, sigue en la página: el
 * navegador no permite sacarlo.
 */

export const HOLD_EVENT = 'ds-ads-hold'
const GRACE_MS = 5000

/** Lo que indica que en la herramienta hay contenido de la persona: filas de archivos, vistas previas y resultados. */
const CONTENT = '.file-item, .doc-preview, canvas, video, audio, img[src^="blob:"], a[href^="blob:"], iframe[src^="blob:"]'
const TEXT_FIELD = 'textarea, input:not([type]), input[type="text"], input[type="email"], input[type="tel"], input[type="url"], input[type="password"], input[type="search"], [contenteditable="true"]'

let held = false

export function adsHeld(): boolean {
  return held
}

function setHeld(value: boolean) {
  if (held === value) return
  held = value
  window.dispatchEvent(new Event(HOLD_EVENT))
}

function fieldValue(el: Element): string {
  if ('value' in el && typeof el.value === 'string') return el.value
  return el.textContent ?? ''
}

/**
 * ¿La herramienta tiene contenido de la persona? Solo cuenta después de que la persona hizo algo (`used`): así los
 * lienzos o textos que una herramienta muestra vacía no detienen los anuncios de quien solo lee la página.
 */
export function hasUserContent(root: Element, typed: ReadonlySet<Element>, used: boolean): boolean {
  if (!used) return false
  if (root.querySelector(CONTENT)) return true
  for (const el of typed) if (el.isConnected && fieldValue(el).trim() !== '') return true
  return false
}

/** Vigila la herramienta montada en `root` y retiene los anuncios mientras tenga contenido de la persona. */
export function watchUserContent(root: Element): () => void {
  const typed = new Set<Element>()
  let used = false
  let frame = 0
  // Entre elegir el archivo y que aparezca en pantalla pasa un momento (leerlo, dibujar la vista previa): durante
  // ese margen los anuncios siguen retenidos aunque todavía no se vea nada.
  let graceUntil = 0
  let graceTimer = 0
  const check = () => {
    frame = 0
    setHeld(performance.now() < graceUntil || hasUserContent(root, typed, used))
  }
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(check)
  }
  const markUsed = () => {
    used = true
    graceUntil = performance.now() + GRACE_MS
    setHeld(true)
    clearTimeout(graceTimer)
    graceTimer = window.setTimeout(schedule, GRACE_MS + 50)
  }
  const onChange = (e: Event) => {
    const t = e.target
    if (t instanceof HTMLInputElement && t.type === 'file' && t.files?.length) markUsed()
  }
  const onInput = (e: Event) => {
    const t = e.target
    if (!(t instanceof Element) || !t.matches(TEXT_FIELD)) return
    typed.add(t)
    if (fieldValue(t).trim() !== '') markUsed()
    else schedule()
  }
  const onDrop = (e: DragEvent) => {
    if (e.dataTransfer?.files.length) markUsed()
  }
  const onPaste = () => markUsed()
  // La cámara, el micrófono y la firma no pasan por el selector de archivos: cualquier toque en la herramienta
  // también cuenta, y lo que quede en pantalla (video, lienzo, resultado) decide si los anuncios siguen retenidos.
  const onPointer = () => markUsed()
  root.addEventListener('pointerdown', onPointer, true)
  root.addEventListener('change', onChange, true)
  root.addEventListener('input', onInput, true)
  root.addEventListener('drop', onDrop as EventListener, true)
  // Pegar una captura con Ctrl+V funciona en toda la página, no solo dentro de la herramienta.
  window.addEventListener('paste', onPaste, true)
  const observer = new MutationObserver(schedule)
  observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'href'] })
  return () => {
    root.removeEventListener('pointerdown', onPointer, true)
    root.removeEventListener('change', onChange, true)
    root.removeEventListener('input', onInput, true)
    root.removeEventListener('drop', onDrop as EventListener, true)
    window.removeEventListener('paste', onPaste, true)
    observer.disconnect()
    if (frame) cancelAnimationFrame(frame)
    clearTimeout(graceTimer)
    setHeld(false)
  }
}
