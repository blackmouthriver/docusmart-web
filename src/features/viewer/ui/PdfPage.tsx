import { memo, useEffect, useRef, useState } from 'react'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { Notice, errorMessage } from '../../../shared/ui/ui'
import { tr } from '../../../shared/i18n/translate'
import { clearPage, drawPage } from '../infra/pdfView'
import type { Box, PageBase } from '../core/search'

export type Hit = { box: Box; active: boolean }

/** Una página: su lugar siempre está reservado, pero solo se dibuja cuando está cerca de la pantalla. */
export const PdfPage = memo(function PdfPage({ doc, n, base, near, zoom, width, hits }: { doc: PDFDocumentProxy; n: number; base: PageBase; near: boolean; zoom: number; width: number; hits?: Hit[] }) {
  const host = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    const el = host.current
    if (!el) return
    if (!near) return clearPage(el)
    setError(null)
    return drawPage(doc, n, el, (e) => setError(errorMessage(e)))
  }, [doc, n, near, zoom, width])
  useEffect(() => {
    const el = host.current
    return () => void (el && clearPage(el))
  }, [])
  return (
    <div className="vw-page" data-page={n} role="group" aria-label={tr('viewer.pageN', { n })} style={{ aspectRatio: `${base.width} / ${base.height}`, width: `calc(min(860px, 100%) * ${zoom})` }}>
      <div className="vw-draw" ref={host} />
      {hits?.map((h, i) => (
        <span key={i} className={'vw-hit' + (h.active ? ' is-active' : '')} style={{ left: `${h.box.left}%`, top: `${h.box.top}%`, width: `${h.box.width}%`, height: `${h.box.height}%` }} />
      ))}
      {error && <Notice kind="error">{error}</Notice>}
    </div>
  )
})
