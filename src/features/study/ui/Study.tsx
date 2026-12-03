import { Fragment, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { go, useApp } from '../../../app/state'
import { Icon, type IconName } from '../../../shared/ui/Icon'
import { BackButton, HeroCard, Notice, Segmented } from '../../../shared/ui/ui'
import { baseName, kindOf } from '../../../shared/files/files'
import { closePdf, extractPagesText, openPdf } from '../../../shared/pdf/pdf'
import { EDIT_PDF, handOff } from '../../../shared/files/handoff'
import { SaveOptions } from '../../../shared/ui/DocPreview'
import { documentId, entryPercent, removeEntry, resumeParagraph, upsertEntry, type ReadingEntry } from '../core/readingHistory'
import { loadFile as loadStoredFile, loadHistory, pruneFiles, saveHistory, storeFile } from '../infra/historyStore'
import { groupByDoc, isHighlighted, quoteNote, removeDocHighlights, removeHighlight, toggleHighlight, type Highlight } from '../core/highlights'
import { getHighlights, setHighlights, subscribeHighlights } from '../infra/highlightsStore'
import { summarize } from '../core/summarize'
import { readerKeyAction, silentWav, type ReaderKeyAction } from '../core/controls'
import { firstDayOfWeek, hoursMinutes, weekCounts, weekDays } from '../core/stats'
import { getStats, recordPomodoro, recordReading, subscribeStats } from '../infra/statsStore'
import { MAX_NOTE_IMAGES, exportName, notesToBlocks, notesToMarkdown, notesToText, orphanImages, parseNotes, upsertNote, type NoteLabels, type StudyNote } from '../core/notes'
import { Agenda } from './Agenda'
import { Cards } from './Cards'
import { Citations } from './Citations'
import { deleteNoteImages, loadNoteImage, saveNoteImage, storedNoteImageIds } from '../infra/noteImages'
import { PageNav, usePdfPreview } from '../../pdf/ui/PdfPreview'
import { track } from '../../../shared/platform/analytics'
import { tr } from '../../../shared/i18n/translate'
import { useT } from '../../../shared/i18n/I18n'
import type { MessageKey } from '../../../shared/i18n/messages/es'
import { firstParagraphOfPage, listenedPercent, needsOcr, nextPosition, ocrLangFor, pageProgress, toPagedParagraphs, toParagraphs } from '../core/reading'
import type { OcrProgress } from '../../ocr/core/ocr'
import { docxToText, isDocx } from '../../convert/infra/officeRender'
import { guessFeminine, personaAvatar, personasForVoices, voicesForLanguage, type VoicePersona } from '../core/voicePersonas'

// ── Menú del Modo Estudio (W-59): una tarjeta por función, como en la app ──
type StudyTab = 'lectura' | 'notas' | 'tarjetas' | 'citas' | 'agenda' | 'pomodoro' | 'estadisticas'
type Report = (status: string) => void

const STUDY_TABS: Array<{ id: StudyTab; icon: IconName; cls: string; title: MessageKey; desc: MessageKey }> = [
  { id: 'lectura', icon: 'volume', cls: 'ico-green', title: 'study.readAloud', desc: 'study.menuReadDesc' },
  { id: 'notas', icon: 'note', cls: 'ico-blue', title: 'study.notes', desc: 'study.menuNotesDesc' },
  { id: 'tarjetas', icon: 'grid', cls: 'ico-green', title: 'study.cards', desc: 'study.menuCardsDesc' },
  { id: 'citas', icon: 'text', cls: 'ico-blue', title: 'study.cite', desc: 'study.menuCiteDesc' },
  { id: 'agenda', icon: 'calendar', cls: 'ico-cyan', title: 'study.agenda', desc: 'study.menuAgendaDesc' },
  { id: 'pomodoro', icon: 'timer', cls: 'ico-amber', title: 'study.pomodoro', desc: 'study.menuPomodoroDesc' },
  { id: 'estadisticas', icon: 'chart', cls: 'ico-violet', title: 'study.stats', desc: 'study.menuStatsDesc' },
]

export function Study({ sub }: { sub?: string }) {
  const tab = STUDY_TABS.find((t) => t.id === sub)?.id
  // Las secciones abiertas siguen montadas (ocultas) al volver al menú o cambiar de sección:
  // el Pomodoro sigue contando y la lectura sigue sonando.
  const [opened, setOpened] = useState<ReadonlySet<StudyTab>>(() => new Set(tab ? [tab] : []))
  const [status, setStatus] = useState<Partial<Record<StudyTab, string>>>({})
  useEffect(() => {
    if (tab) setOpened((o) => (o.has(tab) ? o : new Set([...o, tab])))
  }, [tab])
  const reporters = useMemo(() => {
    const make = (id: StudyTab): Report => (s) => setStatus((cur) => (cur[id] === s ? cur : { ...cur, [id]: s }))
    return { lectura: make('lectura'), notas: make('notas'), tarjetas: make('tarjetas'), citas: make('citas'), agenda: make('agenda'), pomodoro: make('pomodoro'), estadisticas: make('estadisticas') }
  }, [])

  const section = (id: StudyTab) => {
    if (id === 'lectura') return <ReadAloud onStatus={reporters.lectura} visible={tab === 'lectura'} />
    if (id === 'notas') return <Notes />
    if (id === 'tarjetas') return <Cards onStatus={reporters.tarjetas} />
    if (id === 'citas') return <Citations />
    if (id === 'agenda') return <Agenda />
    if (id === 'estadisticas') return <Stats />
    return <Pomodoro onStatus={reporters.pomodoro} />
  }

  return (
    <>
      <HeroCard title={tr('nav.study')} subtitle={tr('study.heroSub')} />
      {tab ? (
        <div style={{ margin: '14px 0' }}>
          <BackButton label={tr('nav.study')} onClick={() => go('estudio')} />
        </div>
      ) : (
        <>
          <h2 className="section-title">{tr('study.menuPrompt')}</h2>
          <div className="study-menu">
            {STUDY_TABS.map((t) => (
              <button key={t.id} type="button" className="tool-card study-card" onClick={() => go('estudio', t.id)}>
                <span className={'ico ' + t.cls}><Icon name={t.icon} /></span>
                <span className="study-card-text">
                  <b>{tr(t.title)}</b>
                  <small>{tr(t.desc)}</small>
                  {status[t.id] && <span className="study-live">{status[t.id]}</span>}
                </span>
                <span className="study-card-arrow"><Icon name="back" /></span>
              </button>
            ))}
          </div>
        </>
      )}
      {STUDY_TABS.filter((t) => opened.has(t.id)).map((t) => (
        <div key={t.id} hidden={t.id !== tab}>
          {section(t.id)}
        </div>
      ))}
    </>
  )
}

// ── Lectura en voz alta por párrafos (W-60) ─────────────────────────
type Pos = { p: number; c: number }

function ReadAloud({ onStatus, visible }: { onStatus: Report; visible: boolean }) {
  const { toast } = useApp()
  const { lang: uiLang } = useT()
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [text, setText] = useState('')
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [voiceURI, setVoiceURI] = useState(readSavedVoice)
  const [rate, setRate] = useState(1)
  const [view, setView] = useState<'edit' | 'read'>('edit')
  const [pos, setPos] = useState<Pos>({ p: 0, c: 0 })
  const [state, setState] = useState<'idle' | 'playing' | 'paused'>('idle')
  const [finished, setFinished] = useState(false)
  const [loading, setLoading] = useState(false)
  // PDF cargado: su texto por página, para mostrar el documento y el avance por páginas (W-60b).
  const [pdf, setPdf] = useState<{ file: File; pages: string[] } | null>(null)
  // Nombre del TXT cargado, para guardar el texto editado con el mismo nombre (W-80).
  const [txtName, setTxtName] = useState<string | null>(null)
  const textFile = useMemo(() => (text.trim() && !pdf ? new File([text], txtName ?? `${tr('file.studyText')}.txt`, { type: 'text/plain' }) : null), [text, pdf, txtName])
  const [docView, setDocView] = useState<'document' | 'text'>('document')
  // Retomar lectura (W-62): documentos recientes con su avance, solo en este navegador.
  const [history, setHistory] = useState<ReadingEntry[]>(loadHistory)
  const [doc, setDoc] = useState<{ id: string; name: string; kind: 'pdf' | 'text' } | null>(null)
  const [resumed, setResumed] = useState<string | null>(null)
  const highlights = useSyncExternalStore(subscribeHighlights, getHighlights)
  // Resumen local (W-64): se calcula al pedirlo y se puede escuchar, copiar o guardar.
  // Más documentos (W-61): Word, PDF escaneado o foto de una página (con OCR) y arrastrar y soltar.
  const [ocrOffer, setOcrOffer] = useState<File | null>(null)
  const [ocrProgress, setOcrProgress] = useState<OcrProgress | null>(null)
  const [dragging, setDragging] = useState(false)
  // Los atajos solo se sugieren con teclado y mouse (no en celulares).
  const finePointer = useMemo(() => typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: fine)').matches, [])
  const [summaryOpen, setSummaryOpen] = useState(false)
  const [summaryAt, setSummaryAt] = useState(-1)
  const summary = useMemo(() => (summaryOpen ? summarize(text) : null), [summaryOpen, text])
  const paragraphs = useMemo(() => (pdf ? toPagedParagraphs(pdf.pages) : toParagraphs(text)), [pdf, text])
  const totalPages = pdf?.pages.length ?? 0
  const currentPage = paragraphs[pos.p]?.page ?? 1
  // Cada lectura lleva un número: al cancelar, los avisos de la anterior se ignoran.
  const run = useRef(0)
  const fileInput = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!supported) return
    const load = () => setVoices(speechSynthesis.getVoices())
    load()
    speechSynthesis.addEventListener('voiceschanged', load)
    return () => {
      speechSynthesis.removeEventListener('voiceschanged', load)
      run.current++
      speechSynthesis.cancel()
    }
  }, [supported])

  // Estado para la tarjeta del menú ("Leyendo · párrafo 3 de 18").
  useEffect(() => {
    const vars = totalPages ? { i: currentPage, n: totalPages } : { i: Math.min(pos.p + 1, paragraphs.length), n: paragraphs.length }
    const [reading, paused] = totalPages ? (['study.statusReadingPage', 'study.statusPausedPage'] as const) : (['study.statusReading', 'study.statusPaused'] as const)
    onStatus(state === 'playing' ? tr(reading, vars) : state === 'paused' ? tr(paused, vars) : '')
  }, [state, pos.p, paragraphs.length, totalPages, currentPage, onStatus])

  // ── W-67: atajos de teclado, controles del sistema y pantalla encendida ──
  // Las acciones se actualizan en cada render (ver más abajo); los efectos las leen de la ref.
  const keyActions = useRef<Record<ReaderKeyAction, () => void> | null>(null)
  const mediaStop = useRef<() => void>(() => {})
  const mediaTitle = useRef('')
  useEffect(() => {
    if (!visible) return
    const onKey = (e: KeyboardEvent) => {
      const action = readerKeyAction(e as KeyboardEvent & { target: HTMLElement | null })
      if (!action || !keyActions.current) return
      e.preventDefault()
      keyActions.current[action]()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible])

  // Auriculares y pantalla bloqueada: el sistema solo muestra los controles si suena un audio,
  // así que mientras se lee suena un audio silencioso y se registran las acciones.
  const silentAudio = useRef<HTMLAudioElement | null>(null)
  useEffect(() => {
    const ms = typeof navigator === 'undefined' ? undefined : navigator.mediaSession
    if (!ms) return
    if (state === 'idle') {
      silentAudio.current?.pause()
      ms.playbackState = 'none'
      return
    }
    if (!silentAudio.current) {
      const audio = new Audio(URL.createObjectURL(new Blob([silentWav(2) as BlobPart], { type: 'audio/wav' })))
      audio.loop = true
      silentAudio.current = audio
    }
    if (state === 'playing') void silentAudio.current.play().catch(() => {})
    else silentAudio.current.pause()
    ms.playbackState = state === 'playing' ? 'playing' : 'paused'
    try {
      ms.metadata = new MediaMetadata({ title: mediaTitle.current, artist: 'DocuSmart', artwork: [{ src: '/img/icon.svg', sizes: '512x512', type: 'image/svg+xml' }] })
    } catch {
      /* navegador sin metadatos multimedia */
    }
    const actions: Array<[MediaSessionAction, () => void]> = [
      ['play', () => keyActions.current?.toggle()],
      ['pause', () => keyActions.current?.toggle()],
      ['previoustrack', () => keyActions.current?.prev()],
      ['nexttrack', () => keyActions.current?.next()],
      ['stop', () => mediaStop.current()],
    ]
    for (const [action, handler] of actions) {
      try {
        ms.setActionHandler(action, handler)
      } catch {
        /* acción no soportada */
      }
    }
  }, [state])
  useEffect(
    () => () => {
      const audio = silentAudio.current
      if (!audio) return
      audio.pause()
      URL.revokeObjectURL(audio.src)
    },
    [],
  )

  // La pantalla no se apaga mientras se lee (se vuelve a pedir al regresar a la pestaña).
  useEffect(() => {
    if (state !== 'playing' || typeof navigator === 'undefined' || !('wakeLock' in navigator)) return
    let lock: WakeLockSentinel | null = null
    let alive = true
    const request = () =>
      void navigator.wakeLock
        .request('screen')
        .then((l) => {
          if (alive) lock = l
          else void l.release()
        })
        .catch(() => {})
    const onVisible = () => {
      if (document.visibilityState === 'visible') request()
    }
    request()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      alive = false
      document.removeEventListener('visibilitychange', onVisible)
      void lock?.release().catch(() => {})
    }
  }, [state])

  // Estadísticas (W-66): el tiempo que suena la lectura se suma al total escuchado.
  useEffect(() => {
    if (state !== 'playing') return
    const startedAt = Date.now()
    return () => recordReading(Date.now() - startedAt)
  }, [state])

  // Guarda el avance del documento abierto en cada cambio de párrafo.
  useEffect(() => {
    if (!doc || !paragraphs.length) return
    const entry: ReadingEntry = { ...doc, paragraph: pos.p, totalParagraphs: paragraphs.length, page: totalPages ? currentPage : 0, totalPages, finished, updatedAt: Date.now() }
    setHistory((list) => {
      const next = upsertEntry(list, entry)
      saveHistory(next)
      return next
    })
  }, [doc, pos.p, finished, paragraphs.length, totalPages, currentPage])

  // El párrafo que se lee queda siempre a la vista.
  useEffect(() => {
    if (view !== 'read' || state === 'idle') return
    const el = listRef.current?.querySelector<HTMLElement>(`[data-p="${pos.p}"]`)
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    el?.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' })
  }, [pos.p, state, view])

  const chooseVoice = (uri: string) => {
    setVoiceURI(uri)
    // Con la lectura en marcha, el trozo actual se repite con la voz nueva.
    if (state === 'playing') speak(pos, rate, uri)
    try {
      localStorage.setItem(VOICE_KEY, uri)
    } catch {
      /* almacenamiento bloqueado: se elige de nuevo la próxima vez */
    }
  }

  const speak = (at: Pos, speed = rate, uri = voiceURI) => {
    const id = ++run.current
    speechSynthesis.cancel()
    setSummaryAt(-1)
    const chunk = paragraphs[at.p]?.chunks[at.c]
    if (!chunk) return
    const u = new SpeechSynthesisUtterance(chunk)
    const voice = voices.find((v) => v.voiceURI === uri) ?? defaultVoice(voices, uiLang)
    if (voice) {
      u.voice = voice
      u.lang = voice.lang
    }
    u.rate = speed
    u.onend = () => {
      if (id !== run.current) return
      const next = nextPosition(paragraphs, at.p, at.c)
      if (next) speak(next, speed, uri)
      else {
        setState('idle')
        setFinished(true)
        setPos({ p: paragraphs.length - 1, c: 0 })
      }
    }
    u.onerror = (e) => {
      if (id !== run.current || e.error === 'interrupted' || e.error === 'canceled') return
      setState('idle')
      toast(tr('study.speakError'))
    }
    setPos(at)
    setState('playing')
    speechSynthesis.speak(u)
  }

  const start = (p = 0) => {
    if (!paragraphs.length) return
    setResumed(null)
    setView('read')
    setFinished(false)
    if (state === 'idle') track('study_session_started', { mode: 'read_aloud' })
    speak({ p, c: 0 })
  }
  // Pausar cancela y recuerda la posición: más confiable que speechSynthesis.pause() con voces en línea.
  const pause = () => {
    run.current++
    speechSynthesis.cancel()
    setState('paused')
  }
  const stop = () => {
    run.current++
    speechSynthesis.cancel()
    setState('idle')
  }
  const jump = (delta: number) => {
    const p = Math.max(0, Math.min(paragraphs.length - 1, pos.p + delta))
    setFinished(false)
    if (state === 'playing') speak({ p, c: 0 })
    else setPos({ p, c: 0 })
  }
  const changeRate = (r: number) => {
    setRate(r)
    if (state === 'playing') speak({ p: pos.p, c: pos.c }, r)
  }
  // Abrir el editor no mueve la posición (ni el avance guardado): solo cambiar el texto la reinicia.
  const edit = () => {
    stop()
    setView('edit')
  }

  /** Deja listo para leer el texto cargado y, si ya se había leído, retoma donde quedó. */
  const finishLoad = (file: File, kindOfDoc: 'pdf' | 'text', loaded: string, pdfPages: string[]) => {
    setText(loaded)
    setFinished(false)
    setView(loaded.trim() ? 'read' : 'edit')
    const id = documentId(file)
    const count = kindOfDoc === 'pdf' ? toPagedParagraphs(pdfPages).length : toParagraphs(loaded).length
    const before = history.find((e) => e.id === id)
    const p = resumeParagraph(before, count)
    setPos({ p, c: 0 })
    setResumed(p > 0 && before ? (before.totalPages ? tr('study.pageOf', { i: before.page, n: before.totalPages }) : tr('study.paragraphOf', { i: p + 1, n: count })) : null)
    if (loaded.trim()) {
      setDoc({ id, name: file.name, kind: kindOfDoc })
      const listed = upsertEntry(history, { id, name: file.name, kind: kindOfDoc, paragraph: p, totalParagraphs: count, page: 0, totalPages: 0, finished: false, updatedAt: Date.now() })
      void storeFile(id, file).then(() => pruneFiles(listed))
    } else setDoc(null)
  }

  /** Reconoce el texto de un PDF escaneado o de una foto con OCR, en el navegador. */
  const readWithOcr = async (file: File) => {
    setOcrOffer(null)
    stop()
    setLoading(true)
    setOcrProgress({ page: 1, pages: 1, fraction: 0, stage: 'preparando' })
    try {
      const [{ sourceFromFile }, { runOcr }] = await Promise.all([import('../../ocr/infra/ocrSources'), import('../../ocr/core/ocr')])
      const source = await sourceFromFile(file)
      try {
        const r = await runOcr(source.pages, { lang: ocrLangFor(uiLang), wantPdf: false, onProgress: setOcrProgress })
        const asPdf = kindOf(file) === 'pdf'
        setPdf(asPdf ? { file, pages: r.pageTexts } : null)
        if (asPdf) setDocView('document')
        setTxtName(`${baseName(file.name)}.txt`)
        const loaded = r.pageTexts.join('\n\n')
        if (!loaded.trim()) toast(tr('study.ocrNothing'))
        finishLoad(file, asPdf ? 'pdf' : 'text', loaded, asPdf ? r.pageTexts : [])
        track('ocr_done', { lang: ocrLangFor(uiLang), pages: r.pages, pdf: false, confidence: r.confidence })
      } finally {
        await source.close()
      }
    } catch {
      toast(tr('study.cantRead'))
    } finally {
      setOcrProgress(null)
      setLoading(false)
    }
  }

  const loadFile = async (file: File | undefined) => {
    if (!file) return
    setOcrOffer(null)
    const kind = kindOf(file)
    // Una foto de una página: se lee con OCR directamente.
    if (kind === 'image') return readWithOcr(file)
    if (/\.doc$/i.test(file.name)) {
      toast(tr('libErr.officeDocx'))
      return
    }
    stop()
    setLoading(true)
    try {
      if (kind === 'pdf') {
        // Si se edita el texto del PDF, se guarda como TXT con el mismo nombre.
        setTxtName(`${baseName(file.name)}.txt`)
        const opened = await openPdf(await file.arrayBuffer())
        let pages: string[]
        try {
          pages = await extractPagesText(opened)
        } finally {
          await closePdf(opened)
        }
        setPdf({ file, pages })
        setDocView('document')
        // Un PDF escaneado no tiene texto: se ofrece reconocerlo con OCR.
        if (needsOcr(pages)) setOcrOffer(file)
        finishLoad(file, 'pdf', pages.join('\n\n'), pages)
      } else if (isDocx(file)) {
        setPdf(null)
        setTxtName(`${baseName(file.name)}.txt`)
        finishLoad(file, 'text', await docxToText(file), [])
      } else if (kind === 'text') {
        setPdf(null)
        setTxtName(/\.txt$/i.test(file.name) ? file.name : `${baseName(file.name)}.txt`)
        finishLoad(file, 'text', await file.text(), [])
      } else toast(tr('study.pickDocument'))
    } catch {
      toast(tr('study.cantRead'))
    } finally {
      setLoading(false)
    }
  }

  /** Escucha el resumen oración por oración con la voz y la velocidad elegidas. */
  const playSummary = (i = 0) => {
    if (!summary) return
    const id = ++run.current
    speechSynthesis.cancel()
    setState('idle')
    if (i >= summary.sentences.length) {
      setSummaryAt(-1)
      return
    }
    const u = new SpeechSynthesisUtterance(summary.sentences[i])
    const voice = voices.find((v) => v.voiceURI === voiceURI) ?? defaultVoice(voices, uiLang)
    if (voice) {
      u.voice = voice
      u.lang = voice.lang
    }
    u.rate = rate
    u.onend = () => id === run.current && playSummary(i + 1)
    u.onerror = (e) => {
      if (id === run.current && e.error !== 'interrupted' && e.error !== 'canceled') setSummaryAt(-1)
    }
    setSummaryAt(i)
    speechSynthesis.speak(u)
  }
  const stopSummary = () => {
    run.current++
    speechSynthesis.cancel()
    setSummaryAt(-1)
  }
  const openSummary = () => {
    setSummaryOpen(true)
    track('study_summary_created', { kind: pdf ? 'pdf' : 'text' })
  }
  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary?.sentences.join('\n') ?? '')
      toast(tr('study.summaryCopied'))
    } catch {
      toast(tr('shareApp.copyError'))
    }
  }

  const continueEntry = async (e: ReadingEntry) => {
    const file = await loadStoredFile(e.id)
    if (file) await loadFile(file)
    else toast(tr('study.historyMissing', { name: e.name }))
  }
  const forget = (e: ReadingEntry) => {
    const next = removeEntry(history, e.id)
    setHistory(next)
    saveHistory(next)
    void pruneFiles(next)
    if (doc?.id === e.id) setDoc(null)
  }

  if (!supported) return <Notice kind="error">{tr('study.unsupported')}</Notice>

  const total = paragraphs.length
  // Resaltados (W-63): del documento abierto ('texto' si es texto pegado).
  const docKey = doc?.id ?? PASTED_ID
  const docLabel = doc?.name ?? tr('study.pastedText')
  const marked = (i: number) => !!paragraphs[i] && isHighlighted(highlights, { docId: docKey, paragraph: i, text: paragraphs[i].text })
  const docMarks = highlights.filter((h) => h.docId === docKey).length
  const toggleMark = () => {
    const para = paragraphs[pos.p]
    if (!para) return
    setHighlights(toggleHighlight(getHighlights(), { docId: docKey, docName: docLabel, paragraph: pos.p, page: para.page ?? 0, text: para.text, at: Date.now() }))
  }
  keyActions.current = {
    toggle: () => {
      if (state === 'playing') pause()
      else if (state === 'paused') speak(pos)
      else if (total) start(view === 'read' && !finished ? pos.p : 0)
    },
    prev: () => view === 'read' && jump(-1),
    next: () => view === 'read' && jump(1),
    mark: () => view === 'read' && toggleMark(),
  }
  mediaStop.current = stop
  mediaTitle.current = doc?.name ?? pdf?.file.name ?? tr('study.readAloud')
  const pages = pageProgress(currentPage, totalPages, finished)
  const percent = totalPages ? pages.percent : listenedPercent(pos.p, total, finished)
  const active = state !== 'idle' || finished

  const paragraphList = (
    <div className="reading reading-paras" ref={listRef} aria-live="off">
      {paragraphs.map((para, i) => (
        <Fragment key={i}>
          {para.page && para.page !== paragraphs[i - 1]?.page && <div className="page-sep">{tr('study.pageLabel', { n: para.page })}</div>}
          <p data-p={i} className={[i === pos.p && active ? 'is-current' : '', marked(i) ? 'is-marked' : ''].join(' ').trim() || undefined}>
            <button type="button" className="para-btn" title={tr('study.readFromHere', { n: i + 1 })} onClick={() => start(i)}>
              {i === pos.p && state === 'playing'
                ? para.chunks.map((ch, j) => (
                    <span key={j}>{j === pos.c ? <mark>{ch}</mark> : ch} </span>
                  ))
                : para.text}
            </button>
          </p>
        </Fragment>
      ))}
    </div>
  )

  // Barra de progreso y controles: debajo del nombre del documento al leer.
  const playerBar = (
    <div className={'player' + (view === 'read' ? ' is-card' : '')}>
      {view === 'read' && total > 0 && (
        <div className="player-progress">
          <span className="faint">{totalPages ? tr('study.pageOf', { i: currentPage, n: totalPages }) : tr('study.paragraphOf', { i: Math.min(pos.p + 1, total), n: total })}</span>
          <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label={tr('study.listened', { n: percent })}>
            <i style={{ width: `${percent}%` }} />
          </div>
          <span className="faint">{totalPages ? tr('study.pagesRead', { r: pages.read, n: totalPages, p: percent }) : tr('study.listened', { n: percent })}</span>
        </div>
      )}
      <div className="player-controls">
        <button type="button" className="icon-btn" aria-label={tr('study.prevParagraph')} disabled={view !== 'read' || pos.p === 0} onClick={() => jump(-1)}>
          <Icon name="back" />
        </button>
        {state === 'playing' ? (
          <button type="button" className="btn btn-primary" onClick={pause}><Icon name="pause" /> {tr('study.pause')}</button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => (state === 'paused' ? speak(pos) : start(view === 'read' && !finished ? pos.p : 0))} disabled={!total}>
            <Icon name="play" /> {state === 'paused' ? tr('study.resume') : tr('study.read')}
          </button>
        )}
        <button type="button" className="icon-btn icon-flip" aria-label={tr('study.nextParagraph')} disabled={view !== 'read' || pos.p >= total - 1} onClick={() => jump(1)}>
          <Icon name="back" />
        </button>
        {state !== 'idle' && <button type="button" className="btn btn-soft" onClick={stop}><Icon name="stop" /> {tr('study.stop')}</button>}
        {view === 'read' && total > 0 && (
          <button type="button" className="btn btn-outline btn-sm mark-btn" aria-pressed={marked(pos.p)} onClick={toggleMark}>
            <Icon name="marker" /> {marked(pos.p) ? tr('study.unmarkParagraph') : tr('study.markParagraph')}
          </button>
        )}
        {view === 'read' && docMarks > 0 && (
          <button type="button" className="link-btn" onClick={() => go('estudio', 'notas')}>
            {tr('study.marksInNotes', { n: docMarks })}
          </button>
        )}
      </div>
      {view === 'edit' && total > 0 && <span className="faint">{tr('study.paragraphs', { n: total })}</span>}
      {view === 'read' && total > 0 && finePointer && <small className="faint kbd-hint">{tr('study.keysHint')}</small>}
    </div>
  )
  const resumedNotice = resumed && !finished && state === 'idle' && (
    <Notice kind="info">
      {tr('study.resumedAt', { where: resumed })}{' '}
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setPos({ p: 0, c: 0 }); setResumed(null) }}>
        <Icon name="reset" /> {tr('study.fromStart')}
      </button>
    </Notice>
  )
  const finishedNotice = finished && (
    <Notice kind="success">
      {tr('study.finished')}{' '}
      <button type="button" className="btn btn-soft btn-sm" onClick={() => start(0)}>
        <Icon name="reset" /> {tr('study.readAgain')}
      </button>
    </Notice>
  )

  return (
    <div
      className={'card stack read-card' + (dragging ? ' is-dragging' : '')}
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes('Files')) return
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false)
      }}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        void loadFile(e.dataTransfer.files[0])
      }}
    >
      {dragging && <div className="drop-hint" aria-hidden="true"><Icon name="upload" /> {tr('study.dropHere')}</div>}
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h3>{tr('study.readAloud')}</h3>
        <div className="row read-actions">
          <VoiceMenu voices={voices} value={voiceURI} onChange={chooseVoice} rate={rate} onRate={changeRate} playing={state === 'playing'} />
          {text.trim() && (
            <button type="button" className="btn btn-outline btn-sm" aria-pressed={summaryOpen} onClick={() => (summaryOpen ? (stopSummary(), setSummaryOpen(false)) : openSummary())}>
              <Icon name="note" /> {tr('study.summarize')}
            </button>
          )}
          {view === 'read' && (
            <button type="button" className="btn btn-outline btn-sm" onClick={edit}>
              <Icon name="edit" /> {tr('study.editText')}
            </button>
          )}
          <button type="button" className="btn btn-soft btn-sm" onClick={() => fileInput.current?.click()} disabled={loading}>
            {loading ? <span className="spinner" /> : <Icon name="open" />} {tr('study.load')}
          </button>
        </div>
        <input ref={fileInput} type="file" hidden accept="application/pdf,.pdf,.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,.txt,.md,image/*" onChange={(e) => { void loadFile(e.target.files?.[0]); e.target.value = '' }} />
      </div>

      {ocrProgress && (
        <Notice kind="info">
          <span className="ocr-status">
            <span className="spinner" aria-hidden="true" />
            {ocrProgress.stage === 'preparando' ? tr('study.ocrPreparing') : tr('study.ocrProgress', { i: ocrProgress.page, n: ocrProgress.pages, p: Math.round(ocrProgress.fraction * 100) })}
          </span>
          <span className="progress" aria-hidden="true"><i style={{ width: `${Math.round(ocrProgress.fraction * 100)}%` }} /></span>
        </Notice>
      )}
      {ocrOffer && !ocrProgress && (
        <Notice kind="info">
          {tr('study.ocrOffer')}{' '}
          <button type="button" className="btn btn-primary btn-sm" onClick={() => void readWithOcr(ocrOffer)}>
            <Icon name="text" /> {tr('study.ocrRun')}
          </button>
        </Notice>
      )}
      {summary && (
        <section className="summary" aria-label={tr('study.summaryTitle')}>
          <div className="summary-head">
            <h4><Icon name="note" /> {tr('study.summaryTitle')}</h4>
            <button type="button" className="icon-btn" aria-label={tr('study.closeSummary')} onClick={() => { stopSummary(); setSummaryOpen(false) }}>
              <Icon name="close" />
            </button>
          </div>
          {summary.sentences.length ? (
            <>
              <p className="faint summary-meta">{tr('study.summaryMeta', { n: summary.sentences.length, total: summary.total })}</p>
              <ol className="summary-list">
                {summary.sentences.map((sentence, i) => (
                  <li key={i} className={i === summaryAt ? 'is-current' : undefined}>{sentence}</li>
                ))}
              </ol>
              <div className="row" style={{ gap: 8 }}>
                {summaryAt >= 0 ? (
                  <button type="button" className="btn btn-primary btn-sm" onClick={stopSummary}><Icon name="stop" /> {tr('study.stop')}</button>
                ) : (
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => playSummary(0)}><Icon name="volume" /> {tr('study.listenSummary')}</button>
                )}
                <button type="button" className="btn btn-soft btn-sm" onClick={() => void copySummary()}><Icon name="copy" /> {tr('study.copySummary')}</button>
              </div>
              <SaveOptions file={new File([summary.sentences.join('\n')], `${baseName(doc?.name ?? txtName ?? tr('file.studyText'))}-${tr('file.summary')}.txt`, { type: 'text/plain' })} toolName="study_summary" />
            </>
          ) : (
            <p className="faint">{tr('study.summaryEmpty')}</p>
          )}
        </section>
      )}

      {view === 'edit' ? (
        <>
          {history.length > 0 && (
            <section className="history" aria-label={tr('study.continueReading')}>
              <h4>{tr('study.continueReading')}</h4>
              <ul className="history-list">
                {history.map((e) => {
                  const pct = entryPercent(e)
                  return (
                    <li key={e.id} className="history-item">
                      <span className={'ico ' + (e.kind === 'pdf' ? 'ico-red' : 'ico-blue')}><Icon name={e.kind === 'pdf' ? 'pdf' : 'text'} /></span>
                      <span className="history-text">
                        <b title={e.name}>{e.name}</b>
                        <span className="faint">
                          {e.finished ? tr('study.readDone') : e.totalPages ? tr('study.pageOf', { i: e.page, n: e.totalPages }) : tr('study.paragraphOf', { i: e.paragraph + 1, n: e.totalParagraphs })} · {pct} %
                        </span>
                        <span className="progress" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
                      </span>
                      <button type="button" className="btn btn-soft btn-sm" disabled={loading} onClick={() => void continueEntry(e)}>
                        <Icon name="play" /> {e.finished ? tr('study.readAgain') : tr('study.continue')}
                      </button>
                      <button type="button" className="icon-btn" aria-label={tr('study.removeFromList', { name: e.name })} title={tr('study.removeFromList', { name: e.name })} onClick={() => forget(e)}>
                        <Icon name="trash" />
                      </button>
                    </li>
                  )
                })}
              </ul>
              <small className="faint">{tr('study.historyLocal')}</small>
            </section>
          )}
          <label className="field">
            <span>{tr('study.textToRead')}</span>
            <textarea className="textarea" value={text} placeholder={tr('study.textPh')} onChange={(e) => { setText(e.target.value); setPdf(null); setDoc(null); setPos({ p: 0, c: 0 }); setFinished(false); setResumed(null) }} />
          </label>
          {playerBar}
          {textFile && (
            <section className="stack text-save" aria-label={tr('study.saveText')}>
              <h4>{tr('study.saveText')}</h4>
              <SaveOptions file={textFile} toolName="study_text" />
            </section>
          )}
        </>
      ) : pdf ? (
        <>
          <div className="doc-banner">
            <Icon name="pdf" />
            <span className="doc-banner-text">
              <b title={pdf.file.name}>{pdf.file.name}</b>
              <span className="faint">{tr('study.pagesCount', { n: totalPages })}</span>
            </span>
            <button type="button" className="btn btn-outline btn-sm" title={tr('study.editDocumentHint')} onClick={() => { stop(); handOff(EDIT_PDF, pdf.file); go('pdf', 'editar') }}>
              <Icon name="edit" /> {tr('study.editDocument')}
            </button>
            <Segmented
              label={tr('study.viewMode')}
              value={docView}
              onChange={setDocView}
              options={[
                { value: 'document', label: tr('study.viewDocument') },
                { value: 'text', label: tr('study.viewText') },
              ]}
            />
          </div>
          {playerBar}
          {finishedNotice}
          {resumedNotice}
          {docView === 'document' ? (
            <DocPages file={pdf.file} readingPage={active ? currentPage : null} follow={state === 'playing'} onReadPage={(n) => { const i = firstParagraphOfPage(paragraphs, n); if (i >= 0) start(i) }} />
          ) : (
            paragraphList
          )}
        </>
      ) : (
        <>
          {playerBar}
          {finishedNotice}
          {resumedNotice}
          {paragraphList}
        </>
      )}
    </div>
  )
}

// ── Vista del documento al leer (W-60b): la página que se lee, como en la app ──
function DocPages({ file, readingPage, follow, onReadPage }: { file: File; readingPage: number | null; follow: boolean; onReadPage: (page: number) => void }) {
  const { pages, pageNo, setPageNo, preview, error } = usePdfPreview(file, 900)
  // Mientras suena, la vista sigue a la página que se lee; en pausa se puede recorrer libre.
  useEffect(() => {
    if (follow && readingPage) setPageNo(readingPage)
  }, [follow, readingPage, setPageNo])

  if (error) return <Notice kind="error">{error}</Notice>
  const isReading = readingPage === pageNo
  return (
    <div className="doc-pages">
      <div className={'doc-page' + (isReading ? ' is-reading' : '')}>
        {preview ? (
          <img src={preview.url} alt={tr('study.pageLabel', { n: pageNo })} style={{ aspectRatio: `${preview.widthPt} / ${preview.heightPt}` }} />
        ) : (
          <span className="spinner" />
        )}
        {isReading && <span className="doc-page-badge"><Icon name="volume" /> {tr('study.pageLabel', { n: pageNo })}</span>}
      </div>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <PageNav pageNo={pageNo} pages={pages} onChange={setPageNo} />
        {!isReading && (
          <button type="button" className="btn btn-soft btn-sm" onClick={() => onReadPage(pageNo)}>
            <Icon name="play" /> {tr('study.readThisPage')}
          </button>
        )}
      </div>
    </div>
  )
}

// ── Personajes de voz (W-58): los mismos de la app ───────────────────
const VOICE_KEY = 'ds-study-voice'
const readSavedVoice = () => {
  try {
    return localStorage.getItem(VOICE_KEY) ?? ''
  } catch {
    return ''
  }
}

/** Voces que muestra el selector: las del idioma de la web o, si no hay, todas. */
function shownVoices(voices: SpeechSynthesisVoice[], lang: string, all: boolean) {
  const own = all ? [] : voicesForLanguage(voices, lang)
  return own.length ? own : voicesForLanguage(voices, null)
}
const defaultVoice = (voices: SpeechSynthesisVoice[], lang: string): SpeechSynthesisVoice | undefined => shownVoices(voices, lang, false)[0]

function languageName(code: string, uiLang: string) {
  try {
    return new Intl.DisplayNames([uiLang], { type: 'language' }).of(code) ?? code
  } catch {
    return code
  }
}

function VoiceAvatar({ persona, size }: { persona: VoicePersona; size: number }) {
  return <img className="voice-avatar" src={personaAvatar(persona)} alt="" width={size} height={size} style={{ borderColor: persona.color }} />
}

/** Avatar de la voz en la cabecera de Lectura: al tocarlo se despliega un panel para elegir voz y velocidad. */
function VoiceMenu({ voices, value, onChange, rate, onRate, playing }: { voices: SpeechSynthesisVoice[]; value: string; onChange: (uri: string) => void; rate: number; onRate: (r: number) => void; playing: boolean }) {
  const { lang } = useT()
  const [open, setOpen] = useState(false)
  const [all, setAll] = useState(false)
  const [previewing, setPreviewing] = useState('')
  const box = useRef<HTMLDivElement>(null)
  const shown = useMemo(() => shownVoices(voices, lang, all), [voices, lang, all])
  const personas = useMemo(() => personasForVoices(shown.map((v) => ({ id: v.voiceURI, feminine: guessFeminine(v.name) }))), [shown])
  const selected = voices.find((v) => v.voiceURI === value) ?? shown[0]
  // La voz guardada puede no estar en la lista visible (otro idioma): su personaje se calcula aparte.
  const selectedPersona = selected && (personas.get(selected.voiceURI) ?? personasForVoices([{ id: selected.voiceURI, feminine: guessFeminine(selected.name) }]).get(selected.voiceURI))

  // Se cierra al tocar fuera o con Esc.
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const detail = (v: SpeechSynthesisVoice) => `${languageName(v.lang, lang)}${v.localService ? '' : ` · ${tr('study.voiceOnline')}`}`

  const preview = (v: SpeechSynthesisVoice, persona: VoicePersona) => {
    speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(tr('study.voiceSample', { name: persona.name }))
    u.voice = v
    u.lang = v.lang
    u.rate = rate
    u.onend = () => setPreviewing('')
    u.onerror = () => setPreviewing('')
    setPreviewing(v.voiceURI)
    speechSynthesis.speak(u)
  }

  if (!voices.length || !selected || !selectedPersona) {
    return (
      <button type="button" className="voice-chip" disabled title={tr('study.noVoices')}>
        <span className="voice-chip-empty"><Icon name="volume" /></span>
        <span className="voice-chip-text"><b>{tr('study.voice')}</b></span>
      </button>
    )
  }

  return (
    <div className="voice-menu" ref={box}>
      <button type="button" className="voice-chip" aria-expanded={open} aria-haspopup="dialog" aria-label={`${tr('study.voiceSettings')}: ${selectedPersona.name}, ${rate.toFixed(1)}×`} onClick={() => setOpen((o) => !o)}>
        <VoiceAvatar persona={selectedPersona} size={32} />
        <span className="voice-chip-text">
          <b>{selectedPersona.name}</b>
          <small>{rate.toFixed(1)}×</small>
        </span>
        <span className="voice-chip-caret" aria-hidden="true"><Icon name="back" /></span>
      </button>
      {open && (
        <div className="voice-pop" role="dialog" aria-label={tr('study.voiceSettings')}>
          <div className="voice-current">
            <VoiceAvatar persona={selectedPersona} size={56} />
            <div className="voice-text">
              <span className="faint">{tr('study.voice')}</span>
              <b>{selectedPersona.name}</b>
              <span className="faint">{detail(selected)}</span>
            </div>
          </div>
          <label className="field">
            <span>{tr('study.speed', { n: rate.toFixed(1) })}</span>
            <input type="range" min={0.6} max={1.8} step={0.1} value={rate} onChange={(e) => onRate(Number(e.target.value))} />
          </label>
          <div className="voice-list" role="radiogroup" aria-label={tr('study.chooseVoice')}>
            {shown.map((v) => {
              const p = personas.get(v.voiceURI)
              if (!p) return null
              const isSel = v.voiceURI === selected.voiceURI
              return (
                <div key={v.voiceURI} className={'voice-row' + (isSel ? ' is-selected' : '')}>
                  <label className="voice-choice">
                    <input type="radio" name="study-voice" checked={isSel} onChange={() => onChange(v.voiceURI)} />
                    <VoiceAvatar persona={p} size={40} />
                    <span className="voice-text">
                      <b>{p.name}</b>
                      <span className="faint" title={v.name}>{detail(v)}</span>
                    </span>
                  </label>
                  {/* Con la lectura en marcha no hay muestra: cortaría la lectura. */}
                  <button type="button" className="icon-btn" aria-label={`${tr('study.voicePreview')}: ${p.name}`} disabled={playing || previewing === v.voiceURI} onClick={() => preview(v, p)}>
                    <Icon name={previewing === v.voiceURI ? 'volume' : 'play'} />
                  </button>
                </div>
              )
            })}
            <label className="voice-all faint">
              <input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} />
              {tr('study.allVoices')}
            </label>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>{tr('study.doneChoosing')}</button>
        </div>
      )}
    </div>
  )
}

// ── Notas (W-65): título, imágenes, editar y exportar; solo en este navegador ──
const NOTES_KEY = 'ds-notes'
const readNotes = (): StudyNote[] => {
  try {
    return parseNotes(localStorage.getItem(NOTES_KEY))
  } catch {
    return []
  }
}

/** Id de los resaltados de un texto pegado (sin documento). */
const PASTED_ID = 'texto'

type Draft = { id: string | null; title: string; text: string; images: string[] }
const emptyDraft = (): Draft => ({ id: null, title: '', text: '', images: [] })

/** Miniatura de una imagen guardada en el navegador. */
function NoteThumb({ id, onRemove }: { id: string; onRemove?: () => void }) {
  const [src, setSrc] = useState('')
  useEffect(() => {
    let url = ''
    let alive = true
    void loadNoteImage(id).then((b) => {
      if (!b || !alive) return
      url = URL.createObjectURL(b)
      setSrc(url)
    })
    return () => {
      alive = false
      if (url) URL.revokeObjectURL(url)
    }
  }, [id])
  return (
    <span className="note-thumb">
      {src ? <img src={src} alt={tr('study.imageLabel')} /> : <span className="spinner" aria-hidden="true" />}
      {onRemove && (
        <button type="button" className="note-thumb-del" aria-label={tr('study.removeImage')} onClick={onRemove}>
          <Icon name="close" />
        </button>
      )}
    </span>
  )
}

function Notes() {
  const { toast } = useApp()
  const { lang } = useT()
  const [notes, setNotes] = useState<StudyNote[]>(readNotes)
  const highlights = useSyncExternalStore(subscribeHighlights, getHighlights)
  const groups = useMemo(() => groupByDoc(highlights), [highlights])
  const [draft, setDraft] = useState<Draft>(emptyDraft)
  const [storageOk, setStorageOk] = useState(true)
  const [busyImage, setBusyImage] = useState(false)
  const [exported, setExported] = useState<File | null>(null)
  const [exporting, setExporting] = useState(false)
  const imageInput = useRef<HTMLInputElement>(null)
  const editor = useRef<HTMLDivElement>(null)

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes))
      setStorageOk(true)
    } catch {
      setStorageOk(false)
    }
  }, [notes])

  const labels: NoteLabels = { untitled: tr('study.untitledNote'), date: (ms) => new Date(ms).toLocaleString(lang), image: tr('study.imageLabel') }
  /** Borra las imágenes que ya no usa ninguna nota (p. ej. al cancelar o borrar). */
  const cleanImages = (list: StudyNote[], keep: string[] = []) => void storedNoteImageIds().then((ids) => deleteNoteImages(orphanImages(list, ids).filter((id) => !keep.includes(id))))

  const save = () => {
    if (!draft.text.trim() && !draft.title.trim() && !draft.images.length) return
    const now = Date.now()
    const old = notes.find((n) => n.id === draft.id)
    const note: StudyNote = { id: draft.id ?? crypto.randomUUID(), title: draft.title.trim(), text: draft.text.trim(), at: old?.at ?? now, updatedAt: now, images: draft.images }
    const next = upsertNote(notes, note)
    setNotes(next)
    setDraft(emptyDraft())
    cleanImages(next)
    if (!old) track('note_created', { images: note.images.length })
  }
  const cancel = () => {
    setDraft(emptyDraft())
    cleanImages(notes)
  }
  const edit = (n: StudyNote) => {
    setDraft({ id: n.id, title: n.title, text: n.text, images: [...n.images] })
    editor.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }
  const remove = (n: StudyNote) => {
    const next = notes.filter((x) => x.id !== n.id)
    setNotes(next)
    if (draft.id === n.id) setDraft(emptyDraft())
    cleanImages(next, draft.id === n.id ? [] : draft.images)
  }
  const attach = async (files: FileList | null) => {
    const picked = Array.from(files ?? [])
    if (!picked.length) return
    const room = MAX_NOTE_IMAGES - draft.images.length
    if (picked.length > room) toast(tr('study.maxImages', { n: MAX_NOTE_IMAGES }))
    setBusyImage(true)
    try {
      for (const f of picked.slice(0, Math.max(0, room))) {
        const id = await saveNoteImage(f)
        setDraft((d) => ({ ...d, images: [...d.images, id] }))
      }
    } catch {
      toast(tr('study.imageError'))
    } finally {
      setBusyImage(false)
    }
  }

  const exportNotes = async (list: StudyNote[], format: 'txt' | 'md' | 'pdf') => {
    setExporting(true)
    try {
      const name = exportName(list, tr('file.notes'), format)
      if (format === 'txt') {
        setExported(new File([notesToText(list, labels)], name, { type: 'text/plain' }))
      } else if (format === 'md') {
        setExported(new File([notesToMarkdown(list, labels)], name, { type: 'text/markdown' }))
      } else {
        const [{ layoutPdf }, { imageSize }] = await Promise.all([import('../../convert/core/officePdf'), import('../../convert/core/officeModels')])
        const images = new Map<string, { data: Uint8Array; type: 'png' | 'jpg'; width: number; height: number }>()
        for (const id of list.flatMap((n) => n.images)) {
          const blob = await loadNoteImage(id)
          if (!blob) continue
          const data = new Uint8Array(await blob.arrayBuffer())
          const size = imageSize(data)
          if (size) images.set(id, { data, ...size })
        }
        const pdf = await layoutPdf(notesToBlocks(list, images, labels), { title: list.length === 1 ? list[0].title || tr('study.notes') : tr('study.notes') })
        setExported(new File([pdf as BlobPart], name, { type: 'application/pdf' }))
      }
      track('notes_exported', { format, count: list.length })
    } catch {
      toast(tr('study.cantRead'))
    } finally {
      setExporting(false)
    }
  }

  // Un resaltado (o todos los de un documento) pasa a ser una nota con la cita y su origen.
  const source = (h: Highlight) => (h.page ? `${h.docName}, ${tr('study.pageLabel', { n: h.page })}` : h.docName)
  const saveMarks = (items: Highlight[], from: string) => {
    const now = Date.now()
    setNotes((n) => upsertNote(n, { id: crypto.randomUUID(), title: from, text: quoteNote(items, from), at: now, updatedAt: now, images: [] }))
    track('note_created', { source: 'highlight' })
    toast(tr('study.markSaved'))
  }

  const editing = draft.id !== null
  const canSave = !!(draft.text.trim() || draft.title.trim() || draft.images.length)

  return (
    <div className="card stack">
      <h3>{tr('study.notes')}</h3>
      <div className={'note-editor' + (editing ? ' is-editing' : '')} ref={editor}>
        {editing && <span className="note-editing">{tr('study.editNote')}</span>}
        <label className="field">
          <span className="sr-only">{tr('study.noteTitle')}</span>
          <input className="input note-title-input" value={draft.title} placeholder={tr('study.noteTitlePh')} maxLength={120} onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))} />
        </label>
        <label className="field">
          <span className="sr-only">{tr('study.newNote')}</span>
          <textarea
            className="textarea"
            style={{ minHeight: 100 }}
            value={draft.text}
            placeholder={tr('study.notePh')}
            onChange={(e) => setDraft((d) => ({ ...d, text: e.target.value }))}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) save()
            }}
          />
        </label>
        {draft.images.length > 0 && (
          <div className="note-thumbs">
            {draft.images.map((id) => (
              <NoteThumb key={id} id={id} onRemove={() => setDraft((d) => ({ ...d, images: d.images.filter((x) => x !== id) }))} />
            ))}
          </div>
        )}
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <button type="button" className="btn btn-soft btn-sm" disabled={busyImage || draft.images.length >= MAX_NOTE_IMAGES} onClick={() => imageInput.current?.click()}>
            {busyImage ? <span className="spinner" /> : <Icon name="image" />} {tr('study.attachImage')}
          </button>
          <input ref={imageInput} type="file" accept="image/*" multiple hidden onChange={(e) => { void attach(e.target.files); e.target.value = '' }} />
          <span className="row" style={{ gap: 8 }}>
            {editing && <button type="button" className="btn btn-ghost" onClick={cancel}>{tr('study.cancel')}</button>}
            <button type="button" className="btn btn-primary" disabled={!canSave || busyImage} onClick={save}>
              <Icon name={editing ? 'check' : 'plus'} /> {editing ? tr('study.saveChanges') : tr('study.saveNote')}
            </button>
          </span>
        </div>
        <span className="faint">{tr('study.localOnly')}</span>
      </div>
      {!storageOk && <Notice kind="error">{tr('study.noStorage')}</Notice>}
      {groups.length > 0 && (
        <section className="marks" aria-label={tr('study.highlightsTitle', { n: highlights.length })}>
          <h4><Icon name="marker" /> {tr('study.highlightsTitle', { n: highlights.length })}</h4>
          {groups.map((g) => (
            <div key={g.docId} className="mark-group">
              <div className="mark-head">
                <b title={g.docName}>{g.docName}</b>
                <span className="row" style={{ gap: 6 }}>
                  {g.items.length > 1 && (
                    <button type="button" className="btn btn-soft btn-sm" onClick={() => saveMarks(g.items, g.docName)}>
                      <Icon name="note" /> {tr('study.saveAllMarks')}
                    </button>
                  )}
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setHighlights(removeDocHighlights(getHighlights(), g.docId))}>
                    <Icon name="trash" /> {tr('study.removeAllMarks')}
                  </button>
                </span>
              </div>
              {g.items.map((h) => (
                <blockquote key={`${h.paragraph}-${h.at}`} className="mark">
                  <p>{h.text}</p>
                  <footer>
                    <span className="faint">{h.page ? tr('study.pageLabel', { n: h.page }) : ''}</span>
                    <span className="row" style={{ gap: 4 }}>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => saveMarks([h], source(h))}>
                        <Icon name="note" /> {tr('study.saveMark')}
                      </button>
                      <button type="button" className="icon-btn" aria-label={tr('study.removeMark')} onClick={() => setHighlights(removeHighlight(getHighlights(), h))}>
                        <Icon name="close" />
                      </button>
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          ))}
        </section>
      )}
      {notes.length > 0 && (
        <div className="notes-bar">
          <b>{tr('study.savedNotes', { n: notes.length })}</b>
          <span className="row" style={{ gap: 6 }}>
            <span className="faint">{tr('study.exportAll')}</span>
            <button type="button" className="btn btn-outline btn-sm" disabled={exporting} onClick={() => void exportNotes(notes, 'txt')}>TXT</button>
            <button type="button" className="btn btn-outline btn-sm" disabled={exporting} title={tr('study.markdown')} onClick={() => void exportNotes(notes, 'md')}>MD</button>
            <button type="button" className="btn btn-outline btn-sm" disabled={exporting} onClick={() => void exportNotes(notes, 'pdf')}>PDF</button>
          </span>
        </div>
      )}
      {(exported || exporting) && (
        <section className="note-export" aria-label={tr('study.exportReady')}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <b>{exporting ? <><span className="spinner" aria-hidden="true" /> {tr('study.exporting')}</> : exported?.name}</b>
            <button type="button" className="icon-btn" aria-label={tr('study.closeExport')} onClick={() => setExported(null)}><Icon name="close" /></button>
          </div>
          {exported && !exporting && <SaveOptions file={exported} toolName="study_notes" />}
        </section>
      )}
      {notes.length > 0 && (
        <div className="notes">
          {notes.map((n) => (
            <article key={n.id} className={'note' + (draft.id === n.id ? ' is-editing' : '')}>
              <h4 className="note-title">{n.title || labels.untitled}</h4>
              {n.text && <p>{n.text}</p>}
              {n.images.length > 0 && (
                <div className="note-thumbs">
                  {n.images.map((id) => <NoteThumb key={id} id={id} />)}
                </div>
              )}
              <footer>
                <time dateTime={new Date(n.at).toISOString()}>{labels.date(n.at)}</time>
                <span className="row" style={{ gap: 2 }}>
                  <button type="button" className="icon-btn" aria-label={tr('study.editNote')} title={tr('study.editNote')} onClick={() => edit(n)}><Icon name="edit" /></button>
                  <button type="button" className="btn btn-ghost btn-sm" disabled={exporting} title={tr('study.exportNote')} onClick={() => void exportNotes([n], 'txt')}>TXT</button>
                  <button type="button" className="btn btn-ghost btn-sm" disabled={exporting} title={tr('study.exportNoteMd')} onClick={() => void exportNotes([n], 'md')}>MD</button>
                  <button type="button" className="btn btn-ghost btn-sm" disabled={exporting} title={tr('study.exportNote')} onClick={() => void exportNotes([n], 'pdf')}>PDF</button>
                  <button type="button" className="icon-btn" aria-label={tr('study.deleteNote')} title={tr('study.deleteNote')} onClick={() => remove(n)}><Icon name="trash" /></button>
                </span>
              </footer>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Estadísticas de estudio (W-66), como en la app ───────────────────
function Stats() {
  const { lang } = useT()
  const stats = useSyncExternalStore(subscribeStats, getStats)
  const now = Date.now()
  const locale = typeof navigator === 'undefined' ? lang : navigator.language || lang
  const firstDay = firstDayOfWeek(locale)
  const counts = weekCounts(stats.pomodoros, now, firstDay)
  const days = weekDays(now, firstDay)
  const week = counts.reduce((a, b) => a + b, 0)
  const max = Math.max(1, ...counts)
  const today = new Date(now).toDateString()
  const { h, m } = hoursMinutes(stats.readingMs)
  const dayName = new Intl.DateTimeFormat(lang, { weekday: 'short' })
  const dayLong = new Intl.DateTimeFormat(lang, { weekday: 'long' })
  const empty = !stats.readingMs && !stats.totalPomodoros

  return (
    <div className="card stack">
      <h3>{tr('study.stats')}</h3>
      {empty && <Notice kind="info">{tr('study.statsEmpty')}</Notice>}
      <div className="stats-grid">
        <div className="stat">
          <span className="ico ico-green"><Icon name="volume" /></span>
          <span className="stat-text">
            <span className="faint">{tr('study.statsListened')}</span>
            <b>{tr('study.statsDuration', { h, m })}</b>
          </span>
        </div>
        <div className="stat">
          <span className="ico ico-amber"><Icon name="timer" /></span>
          <span className="stat-text">
            <span className="faint">{tr('study.statsTotal')}</span>
            <b>{stats.totalPomodoros}</b>
          </span>
        </div>
      </div>
      <section className="week" aria-label={tr('study.statsWeek', { n: week })}>
        <h4>{tr('study.statsWeek', { n: week })}</h4>
        <div className="week-bars">
          {counts.map((c, i) => (
            <div key={i} className={'week-day' + (days[i].toDateString() === today ? ' is-today' : '')} title={`${dayLong.format(days[i])}: ${c}`}>
              <span className="week-count">{c || ''}</span>
              <span className="week-bar" style={{ height: `${(c / max) * 100}%` }} aria-hidden="true" />
              <span className="week-label">{dayName.format(days[i])}</span>
              <span className="sr-only">{`${dayLong.format(days[i])}: ${c}`}</span>
            </div>
          ))}
        </div>
      </section>
      <small className="faint">{tr('study.localOnly')}</small>
    </div>
  )
}

// ── Pomodoro: 25 min de foco, 5 de descanso, 15 cada 4 pomodoros ─────
const FOCUS = 25 * 60
const SHORT = 5 * 60
const LONG = 15 * 60
const CIRC = 2 * Math.PI * 100

function Pomodoro({ onStatus }: { onStatus: Report }) {
  const [phase, setPhase] = useState<'focus' | 'short' | 'long'>('focus')
  const [left, setLeft] = useState(FOCUS)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(0)
  const endAt = useRef(0)
  const total = phase === 'focus' ? FOCUS : phase === 'short' ? SHORT : LONG

  useEffect(() => {
    if (!running) return
    endAt.current = Date.now() + left * 1000
    // Se calcula contra el reloj para no desfasarse si la pestaña queda en segundo plano.
    const id = setInterval(() => {
      const remaining = Math.max(0, Math.round((endAt.current - Date.now()) / 1000))
      setLeft(remaining)
      if (remaining === 0) {
        clearInterval(id)
        setRunning(false)
        beep()
        if (phase === 'focus') {
          const count = done + 1
          notifyEnd(tr('study.notifyFocusTitle'), tr('study.notifyFocusBody', { n: count % 4 === 0 ? 15 : 5 }))
          setDone(count)
          track('pomodoro_completed', { pomodoro_count: count })
          recordPomodoro()
          const next = count % 4 === 0 ? 'long' : 'short'
          setPhase(next)
          setLeft(next === 'long' ? LONG : SHORT)
        } else {
          notifyEnd(tr('study.notifyBreakTitle'), tr('study.notifyBreakBody'))
          setPhase('focus')
          setLeft(FOCUS)
        }
      }
    }, 250)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running])

  useEffect(() => {
    const base = `${tr('nav.study')} · DocuSmart Web`
    document.title = running ? `${fmt(left)} · ${phase === 'focus' ? tr('study.focus') : tr('study.break')}` : base
    return () => {
      document.title = base
    }
  }, [left, running, phase])

  useEffect(() => {
    onStatus(running ? `${fmt(left)} · ${phase === 'focus' ? tr('study.focused') : phase === 'short' ? tr('study.shortBreak') : tr('study.longBreak')}` : '')
  }, [running, left, phase, onStatus])

  const reset = () => {
    setRunning(false)
    setPhase('focus')
    setLeft(FOCUS)
  }

  return (
    <div className="card">
      <div className="timer-wrap">
        <div className={'timer' + (phase === 'focus' ? '' : ' is-break')}>
          <svg viewBox="0 0 220 220" aria-hidden="true">
            <circle className="track" cx="110" cy="110" r="100" />
            <circle className="prog" cx="110" cy="110" r="100" strokeDasharray={CIRC} strokeDashoffset={CIRC * (left / total)} />
          </svg>
          <div className="timer-label" role="timer" aria-live="off">
            <b>{fmt(left)}</b>
            <small>{phase === 'focus' ? (running ? tr('study.focused') : tr('study.paused')) : phase === 'short' ? tr('study.shortBreak') : tr('study.longBreak')}</small>
          </div>
        </div>
        <div className="row">
          <button type="button" className="btn btn-outline" onClick={reset}><Icon name="reset" /> {tr('study.restart')}</button>
          {running ? (
            <button type="button" className="btn btn-primary" onClick={() => setRunning(false)}><Icon name="pause" /> {tr('study.pause')}</button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                if (phase === 'focus' && left === FOCUS) track('study_session_started', { mode: 'pomodoro' })
                // Se pide permiso con el toque del usuario, la primera vez, para avisar al terminar.
                if (typeof Notification !== 'undefined' && Notification.permission === 'default') void Notification.requestPermission().catch(() => {})
                setRunning(true)
              }}
            >
              <Icon name="play" /> {tr('study.start')}
            </button>
          )}
        </div>
        <div className="row" style={{ gap: 12 }}>
          <span className="faint">{tr('study.done', { n: done })}</span>
          <span className="dots" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => <i key={i} className={i < done % 4 || (done > 0 && done % 4 === 0) ? 'on' : ''} />)}
          </span>
        </div>
        <span className="faint">{tr('study.every4')}</span>
        {typeof Notification !== 'undefined' && Notification.permission === 'denied' && <small className="faint">{tr('study.notifyDenied')}</small>}
      </div>
    </div>
  )
}

/** Aviso del navegador al terminar un bloque, si la pestaña no está a la vista y hay permiso. */
function notifyEnd(title: string, body: string) {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
  if (document.visibilityState === 'visible' && document.hasFocus()) return
  try {
    new Notification(title, { body, icon: '/img/icon.svg', tag: 'ds-pomodoro' })
  } catch {
    /* en Android el navegador exige un service worker: queda el sonido */
  }
}

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

function beep() {
  try {
    const ctx = new AudioContext()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.frequency.value = 880
    g.gain.setValueAtTime(0.0001, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6)
    o.connect(g).connect(ctx.destination)
    o.start()
    o.stop(ctx.currentTime + 0.65)
  } catch {
    /* sin audio disponible */
  }
}
