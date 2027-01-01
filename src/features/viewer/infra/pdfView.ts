// Visor de PDF (W-179) sobre pdf.js: medidas, dibujo cancelable, texto seleccionable e índice.
// Excluido de la cobertura como los demás adaptadores; las cuentas viven en core/.
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { loadPdfjs } from '../../../shared/pdf/pdf'
import { canvasWidth, flattenOutline, type OutlineEntry, type OutlineNode } from '../core/pages'
import { buildPageText, type PageBase, type PageText, type TextChunk } from '../core/search'

/** pdf.js avisa así que hace falta la contraseña (code 1) o que no es la correcta (code 2). */
export const isLocked = (e: unknown): e is Error & { code?: number } => e instanceof Error && e.name === 'PasswordException'
const isCancelled = (e: unknown) => e instanceof Error && /RenderingCancelled|AbortException/.test(e.name)

/** Medidas de todas las páginas, para reservar su lugar antes de dibujarlas. */
export async function pageSizes(doc: PDFDocumentProxy, onProgress: (value: number) => void, alive: () => boolean): Promise<PageBase[]> {
  const out: PageBase[] = []
  for (let i = 1; i <= doc.numPages && alive(); i++) {
    const v = (await doc.getPage(i)).getViewport({ scale: 1 })
    out.push({ width: v.width, height: v.height, transform: v.transform })
    if (i % 25 === 0) onProgress(i / doc.numPages)
  }
  return out
}

/**
 * Dibuja una página en `host` (lienzo + texto invisible que se puede seleccionar y copiar).
 * Devuelve cómo cancelarla y liberar su memoria al alejarse.
 */
export function drawPage(doc: PDFDocumentProxy, pageNumber: number, host: HTMLElement, onError: (e: unknown) => void): () => void {
  let cancelled = false
  let stop: (() => void) | undefined
  const canvas = document.createElement('canvas')
  const text = document.createElement('div')
  text.className = 'vw-text'
  void (async () => {
    try {
      const [page, { TextLayer }] = await Promise.all([doc.getPage(pageNumber), loadPdfjs()])
      if (cancelled) return
      const base = page.getViewport({ scale: 1 })
      const css = host.clientWidth
      const viewport = page.getViewport({ scale: canvasWidth(css, base, devicePixelRatio) / base.width })
      canvas.width = Math.floor(viewport.width)
      canvas.height = Math.floor(viewport.height)
      canvas.setAttribute('aria-hidden', 'true')
      const task = page.render({ canvas, viewport })
      stop = () => task.cancel()
      await task.promise
      if (cancelled) return
      const scale = css / base.width
      text.style.setProperty('--total-scale-factor', String(scale))
      const layer = new TextLayer({ textContentSource: page.streamTextContent(), container: text, viewport: page.getViewport({ scale }) })
      stop = () => layer.cancel()
      // El lienzo anterior (otro zoom) se queda hasta que el nuevo está listo: sin parpadeo.
      host.replaceChildren(canvas, text)
      await layer.render()
    } catch (e) {
      if (!cancelled && !isCancelled(e)) onError(e)
    }
  })()
  return () => {
    cancelled = true
    stop?.()
  }
}

/** Vacía una página lejana. El ancho en 0 devuelve la memoria del lienzo enseguida (Safari la retiene). */
export function clearPage(host: HTMLElement) {
  host.querySelectorAll('canvas').forEach((c) => (c.width = 0))
  host.replaceChildren()
}

export async function readPageText(doc: PDFDocumentProxy, pageNumber: number): Promise<PageText> {
  const content = await (await doc.getPage(pageNumber)).getTextContent()
  return buildPageText(content.items.filter((i) => 'str' in i) as TextChunk[])
}

export async function readOutline(doc: PDFDocumentProxy): Promise<OutlineEntry[]> {
  return flattenOutline((await doc.getOutline()) as OutlineNode[] | null)
}

/** Página a la que lleva una entrada del índice (null si el destino está roto). */
export async function outlinePage(doc: PDFDocumentProxy, dest: OutlineEntry['dest']): Promise<number | null> {
  try {
    const target = typeof dest === 'string' ? await doc.getDestination(dest) : dest
    const ref = target?.[0]
    if (typeof ref === 'number') return ref + 1
    return ref ? (await doc.getPageIndex(ref as Parameters<PDFDocumentProxy['getPageIndex']>[0])) + 1 : null
  } catch {
    return null
  }
}
