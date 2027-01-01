import { useEffect, useMemo, useState } from 'react'
import { go, useApp } from '../../../app/state'
import { Icon } from '../../../shared/ui/Icon'
import { DropZone, Notice, errorMessage } from '../../../shared/ui/ui'
import { download, isSvgFile, safeMimeType, svgDataUrl } from '../../../shared/files/files'
import { setChainedFiles, setOpenedFiles } from '../../../shared/files/handoff'
import { canShareFile, shareFile } from '../../../shared/files/share'
import { track } from '../../../shared/platform/analytics'
import { tr } from '../../../shared/i18n/translate'
import { viewerTools } from '../../tools/core/nextSteps'
import { VIEWER_ACCEPT, isOfficeKind, isOldOffice, viewerKind } from '../core/viewerKind'
import { PdfView } from './PdfView'

export function Viewer() {
  const { openFile, setOpenFile } = useApp()

  if (!openFile) {
    return (
      <>
        <h1 style={{ fontSize: 28, marginBottom: 16 }}>{tr('nav.viewer')}</h1>
        <DropZone
          accept={VIEWER_ACCEPT}
          title={tr('viewer.title')}
          hint={tr('viewer.hint')}
          onFiles={([f]) => {
            setOpenFile(f)
            track('document_opened', { document_type: viewerKind(f) })
          }}
        />
      </>
    )
  }

  const kind = viewerKind(openFile)
  return (
    <>
      <div className="viewer-bar">
        <button type="button" className="icon-btn" aria-label={tr('viewer.backHome')} onClick={() => go('')}>
          <Icon name="back" />
        </button>
        <h1 className="title" title={openFile.name}>
          {openFile.name}
        </h1>
        <FileActions file={openFile} />
        <button type="button" className="btn btn-soft btn-sm" onClick={() => setOpenFile(null)}>
          {tr('settings.close')}
        </button>
      </div>
      <ToolActions file={openFile} />
      {kind === 'pdf' && <PdfView data={openFile} id={openFile} />}
      {isOfficeKind(kind) && (isOldOffice(openFile) ? <Notice kind="error">{tr('viewer.oldOffice')}</Notice> : <OfficeView file={openFile} kind={kind} />)}
      {(kind === 'image' || kind === 'heic') && <ImageView file={openFile} heic={kind === 'heic'} />}
      {kind === 'text' && <TextView file={openFile} />}
      {kind === 'other' && <Notice kind="error">{tr('viewer.unsupported')}</Notice>}
    </>
  )
}

/** Compartir (donde el sistema lo permite) y descargar el archivo original, sin cambios. */
function FileActions({ file }: { file: File }) {
  const { toast } = useApp()
  const canShare = useMemo(() => canShareFile(file), [file])
  return (
    <>
      {canShare && (
        <button type="button" className="icon-btn" aria-label={tr('save.share')} title={tr('save.share')} onClick={() => void shareFile(file).catch((e) => toast(errorMessage(e)))}>
          <Icon name="share" />
        </button>
      )}
      <button type="button" className="icon-btn" aria-label={tr('save.download')} title={tr('save.download')} onClick={() => download(file, file.name)}>
        <Icon name="download" />
      </button>
    </>
  )
}

/** Seguir en una herramienta con el mismo archivo, sin volver a elegirlo. */
function ToolActions({ file }: { file: File }) {
  const { tools, more } = useMemo(() => viewerTools(file), [file])
  if (!tools.length) return null
  return (
    <div className="viewer-actions" role="group" aria-label={tr('viewer.actions')}>
      {tools.map((tool) => (
        <button
          key={tool.key}
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => {
            setChainedFiles([file])
            track('open_with', { to_tool: tool.key, kind: viewerKind(file), count: 1 })
            go(tool.section, tool.sub)
          }}
        >
          <Icon name={tool.icon} /> {tr(tool.name)}
        </button>
      ))}
      {more && (
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            setOpenedFiles([file])
            go('abrir')
          }}
        >
          <Icon name="grid" /> {tr('viewer.moreTools')}
        </button>
      )}
    </div>
  )
}

/** Word, Excel y PowerPoint: se pasan a PDF aquí mismo (como en el Convertidor) y se ven con el visor de PDF. */
function OfficeView({ file, kind }: { file: File; kind: 'word' | 'excel' | 'powerpoint' }) {
  const [pdf, setPdf] = useState<Blob | null>(null)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    let alive = true
    setPdf(null)
    setError(null)
    void (async () => {
      try {
        const m = await import('../../convert/infra/officeRender')
        const bytes = kind === 'word' ? (await m.docxToPdf(file, file.name)).pdf : kind === 'excel' ? await m.xlsxToPdf(file, file.name) : (await m.pptxToPdf(file, file.name)).pdf
        if (alive) setPdf(new Blob([bytes as BlobPart], { type: 'application/pdf' }))
      } catch (e) {
        if (alive) setError(e instanceof Error && (e.name === 'OfficeFormatError' || e.name === 'OfficeEmptyError') ? e.message : errorMessage(e))
      }
    })()
    return () => {
      alive = false
    }
  }, [file, kind])
  if (error) return <Notice kind="error">{error}</Notice>
  if (!pdf) return <Preparing />
  return (
    <>
      <p className="faint viewer-note">{tr('viewer.approx')}</p>
      <PdfView data={pdf} id={file} />
    </>
  )
}

const Preparing = () => (
  <p className="row faint" role="status">
    <span className="spinner" aria-hidden="true" /> {tr('common.loading')}
  </p>
)

const IMAGE_ZOOMS = [1, 1.5, 2, 3, 4]

function ImageView({ file, heic }: { file: File; heic: boolean }) {
  const [url, setUrl] = useState<string>()
  const [error, setError] = useState<string | null>(null)
  const [zoom, setZoom] = useState(0)
  useEffect(() => {
    let alive = true
    let own: string | undefined
    const show = (blob: Blob) => {
      if (alive) setUrl((own = URL.createObjectURL(blob)))
    }
    setUrl(undefined)
    setError(null)
    setZoom(0)
    if (heic) {
      void (async () => {
        try {
          const [{ heicToCanvas }, { canvasToBlob }] = await Promise.all([import('../../convert/infra/heicDecoder'), import('../../../shared/pdf/pdf')])
          show(await canvasToBlob(await heicToCanvas(file), 'image/jpeg', 0.92))
        } catch (e) {
          if (alive) setError(e instanceof Error && e.name === 'HeicError' ? e.message : errorMessage(e))
        }
      })()
    } else if (isSvgFile(file)) {
      // SVG: como data: para que sus scripts nunca corran con el origen del sitio.
      svgDataUrl(file).then(
        (u) => alive && setUrl(u),
        () => alive && setError(tr('err.generic')),
      )
    } else {
      // Resto: re-empaquetado con un tipo de imagen conocido (como en DocPreview).
      show(new Blob([file], { type: safeMimeType(file.type).startsWith('image/') ? file.type : 'image/png' }))
    }
    return () => {
      alive = false
      if (own) URL.revokeObjectURL(own)
    }
  }, [file, heic])
  if (error) return <Notice kind="error">{error}</Notice>
  if (!url) return <Preparing />
  return (
    <>
      <div className="vw-tools">
        <div className="vw-group">
          <button type="button" className="icon-btn" aria-label={tr('viewer.zoomOut')} title={tr('viewer.zoomOut')} disabled={zoom === 0} onClick={() => setZoom(zoom - 1)}>
            <Icon name="minus" />
          </button>
          <span className="vw-zoom">{IMAGE_ZOOMS[zoom] * 100}%</span>
          <button type="button" className="icon-btn" aria-label={tr('viewer.zoomIn')} title={tr('viewer.zoomIn')} disabled={zoom === IMAGE_ZOOMS.length - 1} onClick={() => setZoom(zoom + 1)}>
            <Icon name="plus" />
          </button>
        </div>
      </div>
      <div className="vw-pages">
        <img className="vw-image" src={url} alt={file.name} style={{ width: zoom ? `${IMAGE_ZOOMS[zoom] * 100}%` : undefined }} onError={() => setError(tr('err.generic'))} />
      </div>
    </>
  )
}

function TextView({ file }: { file: File }) {
  const [text, setText] = useState('')
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let alive = true
    setFailed(false)
    file.text().then(
      (t) => alive && setText(t),
      () => alive && setFailed(true),
    )
    return () => {
      alive = false
    }
  }, [file])
  if (failed) return <Notice kind="error">{tr('viewer.textError')}</Notice>
  return <pre className="text-view">{text}</pre>
}
