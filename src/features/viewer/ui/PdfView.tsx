import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { useApp } from '../../../app/state'
import { closePdf, openPdf } from '../../../shared/pdf/pdf'
import { tr } from '../../../shared/i18n/translate'
import { Icon, type IconName } from '../../../shared/ui/Icon'
import { Notice, Progress, errorMessage } from '../../../shared/ui/ui'
import { DEFAULT_ZOOM, ZOOMS, parsePage, type OutlineEntry } from '../core/pages'
import { MAX_MATCHES, findInPage, firstMatchFrom, matchBoxes, type Match, type PageBase, type PageText } from '../core/search'
import { docKey, recall, toggleMark } from '../core/viewerMemory'
import { loadMemory, saveDark, saveDoc } from '../infra/memoryStore'
import { isLocked, outlinePage, pageSizes, readOutline, readPageText } from '../infra/pdfView'
import { PdfPage, type Hit } from './PdfPage'

type Opened = { doc: PDFDocumentProxy; sizes: PageBase[] }

/** Abre el PDF (pide la contraseña si hace falta) y muestra sus páginas. `id` es el archivo que eligió la persona. */
export function PdfView({ data, id }: { data: Blob; id: Pick<File, 'name' | 'size'> }) {
  const [opened, setOpened] = useState<Opened | null>(null)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [locked, setLocked] = useState<'ask' | 'wrong' | null>(null)
  // Solo en la memoria de esta pantalla: nunca se guarda.
  const [secret, setSecret] = useState<string | undefined>(undefined)
  useEffect(() => {
    let alive = true
    let doc: PDFDocumentProxy | undefined
    setOpened(null)
    setError(null)
    setProgress(0)
    void (async () => {
      try {
        doc = await openPdf(await data.arrayBuffer(), secret)
        if (!alive) return void closePdf(doc)
        setLocked(null)
        const sizes = await pageSizes(doc, (v) => alive && setProgress(v), () => alive)
        if (alive) setOpened({ doc, sizes })
      } catch (e) {
        if (!alive) return
        if (isLocked(e)) setLocked(secret === undefined ? 'ask' : 'wrong')
        else setError(errorMessage(e))
      }
    })()
    return () => {
      alive = false
      if (doc) void closePdf(doc)
    }
  }, [data, secret])

  if (error) return <Notice kind="error">{error}</Notice>
  if (locked) return <LockedForm wrong={locked === 'wrong'} onSubmit={setSecret} />
  if (!opened) return <Progress value={progress} />
  return <Pages {...opened} memoryKey={docKey(id)} />
}

function LockedForm({ wrong, onSubmit }: { wrong: boolean; onSubmit: (secret: string) => void }) {
  const [value, setValue] = useState('')
  const [show, setShow] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (value) onSubmit(value)
  }
  return (
    <form className="card stack vw-locked" onSubmit={submit}>
      <Notice kind="info">{tr('viewer.locked')}</Notice>
      <label className="field">
        <span>{tr('unlock.pw')}</span>
        <input className="input" type={show ? 'text' : 'password'} autoComplete="off" autoFocus value={value} onChange={(e) => setValue(e.target.value)} aria-invalid={wrong || undefined} />
      </label>
      {wrong && <Notice kind="error">{tr('qr.wrong')}</Notice>}
      <div className="row">
        <button type="submit" className="btn btn-primary" disabled={!value}>
          <Icon name="unlock" /> {tr('home.open')}
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => setShow(!show)}>
          <Icon name={show ? 'eyeOff' : 'eye'} /> {tr(show ? 'protect.hide' : 'protect.show')}
        </button>
      </div>
    </form>
  )
}

function Tool({ icon, label, onClick, pressed, expanded, disabled }: { icon: IconName; label: string; onClick: () => void; pressed?: boolean; expanded?: boolean; disabled?: boolean }) {
  return (
    <button type="button" className="icon-btn" aria-label={label} title={label} aria-pressed={pressed} aria-expanded={expanded} disabled={disabled} onClick={onClick}>
      <Icon name={icon} />
    </button>
  )
}

function Pages({ doc, sizes, memoryKey }: Opened & { memoryKey: string }) {
  const { toast } = useApp()
  const total = sizes.length
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const tools = useRef<HTMLDivElement>(null)
  const [start] = useState(() => recall(loadMemory(), memoryKey, total))
  const [page, setPage] = useState(start.page)
  const [marks, setMarks] = useState(start.marks)
  const [dark, setDark] = useState(() => loadMemory().dark)
  const [zoom, setZoom] = useState(DEFAULT_ZOOM)
  const [near, setNear] = useState<ReadonlySet<number>>(new Set())
  const [width, setWidth] = useState(0)
  const [panel, setPanel] = useState(false)
  const [searching, setSearching] = useState(false)
  const [full, setFull] = useState(false)

  const slot = (n: number) => list.current?.querySelector<HTMLElement>(`[data-page="${n}"]`)
  const goTo = useCallback((n: number) => {
    slot(n)?.scrollIntoView({ block: 'start' })
    setPage(n)
  }, [])

  // Retomar donde se quedó, antes de que se pinte la primera página.
  useLayoutEffect(() => {
    if (start.page <= 1) return
    goTo(start.page)
    toast(tr('viewer.resumed', { n: start.page }))
  }, [])
  useEffect(() => {
    const id = setTimeout(() => saveDoc(memoryKey, { page, marks }), 400)
    return () => clearTimeout(id)
  }, [memoryKey, page, marks])

  // Qué páginas están cerca (se dibujan) y cuál cruza la parte alta de la pantalla (la actual).
  useEffect(() => {
    const els = list.current?.querySelectorAll<HTMLElement>('[data-page]') ?? []
    const num = (e: IntersectionObserverEntry) => Number((e.target as HTMLElement).dataset.page)
    const close = new IntersectionObserver(
      (entries) =>
        setNear((prev) => {
          const next = new Set(prev)
          for (const e of entries) e.isIntersecting ? next.add(num(e)) : next.delete(num(e))
          return next
        }),
      // `scrollMargin`: lo mismo cuando quien se desplaza es el visor en pantalla completa.
      { rootMargin: '900px 0px', scrollMargin: '900px 0px' } as IntersectionObserverInit,
    )
    const current = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setPage(num(e))), { rootMargin: '-35% 0px -64% 0px' })
    els.forEach((el) => (close.observe(el), current.observe(el)))
    return () => (close.disconnect(), current.disconnect())
  }, [sizes])

  // Al cambiar el ancho (girar el celular, plegar la barra) se redibuja nítido.
  useEffect(() => {
    if (!list.current) return
    let timer: ReturnType<typeof setTimeout> | undefined
    const ro = new ResizeObserver(([e]) => {
      clearTimeout(timer)
      timer = setTimeout(() => setWidth(Math.round(e.contentRect.width)), 150)
    })
    ro.observe(list.current)
    return () => (clearTimeout(timer), ro.disconnect())
  }, [])

  // El zoom conserva el punto que se estaba leyendo.
  const anchor = useRef<{ n: number; part: number } | null>(null)
  const changeZoom = useCallback(
    (next: number) => {
      if (next < 0 || next >= ZOOMS.length) return
      const r = slot(page)?.getBoundingClientRect()
      const line = tools.current?.getBoundingClientRect().bottom ?? 0
      anchor.current = r ? { n: page, part: (line - r.top) / r.height } : null
      setZoom(next)
    },
    [page],
  )
  useLayoutEffect(() => {
    const a = anchor.current
    anchor.current = null
    const r = a && slot(a.n)?.getBoundingClientRect()
    if (!a || !r) return
    const line = tools.current?.getBoundingClientRect().bottom ?? 0
    const dy = r.top + r.height * a.part - line
    if (document.fullscreenElement) root.current?.scrollBy(0, dy)
    else window.scrollBy(0, dy)
  }, [zoom])

  // Pantalla completa (el iPhone no la ofrece en la web: ahí el botón no aparece).
  const canFull = typeof document !== 'undefined' && !!document.fullscreenEnabled
  useEffect(() => {
    const on = () => {
      setFull(!!document.fullscreenElement)
      slot(page)?.scrollIntoView({ block: 'start' })
    }
    document.addEventListener('fullscreenchange', on)
    return () => document.removeEventListener('fullscreenchange', on)
  }, [page])
  const toggleFull = () => void (document.fullscreenElement ? document.exitFullscreen() : root.current?.requestFullscreen())?.catch(() => undefined)

  // ── Búsqueda ──
  const texts = useRef(new Map<number, PageText>())
  const [query, setQuery] = useState('')
  const [matches, setMatches] = useState<Match[]>([])
  const [active, setActive] = useState(0)
  const [read, setRead] = useState(0)
  const [hasText, setHasText] = useState(true)
  const pageNow = useRef(page)
  pageNow.current = page
  useEffect(() => {
    setMatches([])
    setActive(0)
    setRead(0)
    if (!searching || !query.trim()) return
    let alive = true
    const from = pageNow.current
    const timer = setTimeout(async () => {
      const found: Match[] = []
      let some = false
      let shown = Date.now()
      for (let n = 1; n <= total && found.length < MAX_MATCHES; n++) {
        let t = texts.current.get(n)
        if (!t) {
          try {
            t = await readPageText(doc, n)
          } catch {
            continue // una página dañada no impide buscar en las demás
          }
          texts.current.set(n, t)
        }
        if (!alive) return
        some ||= t.text.trim() !== ''
        found.push(...findInPage(t, n, query, MAX_MATCHES - found.length))
        if (Date.now() - shown > 200) {
          shown = Date.now()
          setRead(n)
        }
      }
      if (!alive) return
      setHasText(some)
      setMatches(found)
      setActive(firstMatchFrom(found, from))
      setRead(total)
    }, 250)
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [doc, query, searching, total])

  const hits = useMemo(() => {
    const byPage = new Map<number, Hit[]>()
    matches.forEach((m, i) => {
      const t = texts.current.get(m.page)
      if (!t) return
      const boxes = matchBoxes(t, m, sizes[m.page - 1]).map((box) => ({ box, active: i === active }))
      byPage.set(m.page, [...(byPage.get(m.page) ?? []), ...boxes])
    })
    return byPage
  }, [matches, active, sizes])
  useEffect(() => {
    if (!matches.length) return
    const el = list.current?.querySelector('.vw-hit.is-active')
    if (el) el.scrollIntoView({ block: 'center', inline: 'nearest' })
    else goTo(matches[active].page)
    setPage(matches[active].page)
  }, [matches, active, goTo])
  const step = (d: number) => matches.length && setActive((a) => (a + d + matches.length) % matches.length)
  const closeSearch = () => {
    setSearching(false)
    setQuery('')
  }

  // Atajos: Ctrl+F busca aquí (la búsqueda del navegador no ve las páginas sin dibujar), ←/→ y +/−.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'f') {
        e.preventDefault()
        setSearching(true)
        requestAnimationFrame(() => root.current?.querySelector<HTMLInputElement>('.vw-search input')?.select())
        return
      }
      const typing = (e.target as HTMLElement | null)?.closest?.('input, textarea, select, [contenteditable], [role="dialog"]')
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === 'ArrowRight' && page < total) goTo(page + 1)
      else if (e.key === 'ArrowLeft' && page > 1) goTo(page - 1)
      else if (e.key === '+') changeZoom(zoom + 1)
      else if (e.key === '-') changeZoom(zoom - 1)
      else return
      e.preventDefault()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [page, total, zoom, goTo, changeZoom])

  const marked = marks.includes(page)
  const status = !query.trim() ? '' : read < total && !matches.length ? tr('viewer.searching', { n: read, total }) : matches.length ? tr('viewer.matches', { i: active + 1, n: matches.length }) : tr(hasText ? 'viewer.noMatches' : 'viewer.noText')

  return (
    <div className={'vw' + (dark ? ' is-dark' : '')} ref={root}>
      <div className="vw-tools" ref={tools}>
        <div className="vw-group">
          <Tool icon="reorder" label={tr('viewer.panel')} expanded={panel} onClick={() => setPanel(!panel)} />
          <PageBox page={page} total={total} onGo={goTo} />
          <Tool icon="bookmark" label={tr(marked ? 'viewer.unmark' : 'viewer.mark')} pressed={marked} onClick={() => setMarks(toggleMark(marks, page))} />
        </div>
        <div className="vw-group">
          <Tool icon="minus" label={tr('viewer.zoomOut')} disabled={zoom === 0} onClick={() => changeZoom(zoom - 1)} />
          <button type="button" className="vw-zoom" title={tr('viewer.zoomReset')} aria-label={`${Math.round(ZOOMS[zoom] * 100)}% · ${tr('viewer.zoomReset')}`} onClick={() => changeZoom(DEFAULT_ZOOM)}>
            {Math.round(ZOOMS[zoom] * 100)}%
          </button>
          <Tool icon="plus" label={tr('viewer.zoomIn')} disabled={zoom === ZOOMS.length - 1} onClick={() => changeZoom(zoom + 1)} />
        </div>
        <div className="vw-group">
          <Tool icon="search" label={tr('viewer.search')} expanded={searching} onClick={() => (searching ? closeSearch() : setSearching(true))} />
          <Tool
            icon="moon"
            label={tr('viewer.dark')}
            pressed={dark}
            onClick={() => {
              setDark(!dark)
              saveDark(!dark)
            }}
          />
          {canFull && <Tool icon="expand" label={tr(full ? 'viewer.exitFull' : 'viewer.full')} pressed={full} onClick={toggleFull} />}
        </div>
        {searching && (
          <div className="vw-search" role="search">
            <input
              className="input"
              type="search"
              autoFocus
              autoComplete="off"
              enterKeyHint="search"
              value={query}
              placeholder={tr('viewer.search')}
              aria-label={tr('viewer.search')}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') step(e.shiftKey ? -1 : 1)
                else if (e.key === 'Escape') closeSearch()
                else return
                e.preventDefault()
              }}
            />
            <span className="faint" role="status">{status}</span>
            <Tool icon="up" label={tr('viewer.prevMatch')} disabled={!matches.length} onClick={() => step(-1)} />
            <Tool icon="downArrow" label={tr('viewer.nextMatch')} disabled={!matches.length} onClick={() => step(1)} />
            <Tool icon="close" label={tr('settings.close')} onClick={closeSearch} />
          </div>
        )}
        {panel && (
          <SidePanel
            doc={doc}
            marks={marks}
            onGo={(n) => {
              setPanel(false)
              goTo(n)
            }}
          />
        )}
      </div>
      <div className="vw-pages" ref={list}>
        {sizes.map((base, i) => (
          <PdfPage key={i} doc={doc} n={i + 1} base={base} near={near.has(i + 1)} zoom={ZOOMS[zoom]} width={width} hits={hits.get(i + 1)} />
        ))}
      </div>
    </div>
  )
}

/** "Página [3] de 20": al escribir un número y pulsar Enter (o salir del campo), va a esa página. */
function PageBox({ page, total, onGo }: { page: number; total: number; onGo: (n: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null)
  const commit = () => {
    const n = draft === null ? null : parsePage(draft, total)
    setDraft(null)
    if (n !== null && n !== page) onGo(n)
  }
  return (
    <span className="vw-pagebox">
      <Tool icon="up" label={tr('viewer.prevPage')} disabled={page <= 1} onClick={() => onGo(page - 1)} />
      <input
        className="input"
        inputMode="numeric"
        aria-label={tr('viewer.goPage')}
        title={tr('viewer.goPage')}
        value={draft ?? String(page)}
        onFocus={(e) => e.target.select()}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
      />
      <span className="faint">{tr('viewer.ofPages', { n: total })}</span>
      <Tool icon="downArrow" label={tr('viewer.nextPage')} disabled={page >= total} onClick={() => onGo(page + 1)} />
    </span>
  )
}

/** Marcadores de la persona e índice del propio PDF (si trae). */
function SidePanel({ doc, marks, onGo }: { doc: PDFDocumentProxy; marks: number[]; onGo: (n: number) => void }) {
  const [outline, setOutline] = useState<OutlineEntry[]>([])
  useEffect(() => {
    let alive = true
    readOutline(doc).then((o) => alive && setOutline(o), () => undefined)
    return () => {
      alive = false
    }
  }, [doc])
  return (
    <div className="card vw-panel">
      <h3>{tr('viewer.marks')}</h3>
      {marks.length ? (
        <div className="row">
          {marks.map((n) => (
            <button key={n} type="button" className="btn btn-soft btn-sm" onClick={() => onGo(n)}>
              <Icon name="bookmark" /> {tr('viewer.pageN', { n })}
            </button>
          ))}
        </div>
      ) : (
        <p className="faint">{tr('viewer.noMarks')}</p>
      )}
      {outline.length > 0 && (
        <>
          <h3>{tr('viewer.outline')}</h3>
          <ul className="vw-outline">
            {outline.map((o, i) => (
              <li key={i} style={{ paddingInlineStart: o.level * 16 }}>
                <button type="button" onClick={() => void outlinePage(doc, o.dest).then((n) => n && onGo(n))}>{o.title}</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
