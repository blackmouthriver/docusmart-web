import { Suspense, lazy, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { withViewTransition } from '../shared/platform/motion'
import { ScreenSkeleton } from '../shared/ui/ui'
import { Icon, type IconName } from '../shared/ui/Icon'
import { consentNeeded, setCurrentTool, track, trackScreen } from '../shared/platform/analytics'
import { PLAY_URL } from '../shared/files/share'
import { AppContext, isUnknownSection, parseHash, type Route } from './state'
import { useT } from '../shared/i18n/I18n'
import { LANGS } from '../shared/i18n/languages'
import type { MessageKey } from '../shared/i18n/messages/es'
import { CATEGORIES, toolKeyForRoute } from '../features/tools/core/catalog'
import { SettingsPanel } from '../shared/ui/SettingsPanel'
import { wasJustWiped } from '../shared/platform/wipe'
import { DesktopHelp } from '../shared/ui/DesktopHelp'
import { loadCollapsed, saveCollapsed } from './sidebarPref'
import { isStandalone, onOfflineReady, onUpdateReady, promptInstall, watchInstallPrompt } from '../shared/platform/pwa'
import { platformFeatures } from '../shared/platform/native/platform'
import { AnimatedBackground } from '../shared/ui/AnimatedBackground'
import { mountAssistantLauncher } from '../features/assistant/ui/launcher'
import { Home } from '../features/home/ui/Home'
import { SideNav } from './SideNav'
// Cada pantalla se descarga al entrar: pdf.js y las librerías de QR no frenan el Inicio.
const Viewer = lazy(() => import('../features/viewer/ui/Viewer').then((m) => ({ default: m.Viewer })))
const Converter = lazy(() => import('../features/convert/ui/Converter').then((m) => ({ default: m.Converter })))
const PdfTools = lazy(() => import('../features/pdf/ui/PdfTools').then((m) => ({ default: m.PdfTools })))
const QrScreen = lazy(() => import('../features/qr/ui/Qr').then((m) => ({ default: m.QrScreen })))
const Study = lazy(() => import('../features/study/ui/Study').then((m) => ({ default: m.Study })))
const MediaScreen = lazy(() => import('../features/media/ui/Media').then((m) => ({ default: m.MediaScreen })))
const MetadataScreen = lazy(() => import('../features/metadata/ui/Metadata').then((m) => ({ default: m.MetadataScreen })))
const TextScreen = lazy(() => import('../features/text/ui/TextTools').then((m) => ({ default: m.TextScreen })))
const ArchiveScreen = lazy(() => import('../features/archive/ui/Archive').then((m) => ({ default: m.ArchiveScreen })))
const ToolsScreen = lazy(() => import('../features/tools/ui/ToolsScreen').then((m) => ({ default: m.ToolsScreen })))
const OpenWith = lazy(() => import('../features/tools/ui/OpenWith').then((m) => ({ default: m.OpenWith })))
const CvScreen = lazy(() => import('../features/cv/ui/Cv').then((m) => ({ default: m.CvScreen })))
const BillingScreen = lazy(() => import('../features/billing/ui/Billing').then((m) => ({ default: m.BillingScreen })))
const HashScreen = lazy(() => import('../features/integrity/ui/HashTool').then((m) => ({ default: m.HashScreen })))
const ImageToolsScreen = lazy(() => import('../features/image/ui/ImageTools').then((m) => ({ default: m.ImageToolsScreen })))

// `mobile: false`: solo en la barra lateral; la barra inferior del celular tiene 5 lugares.
type NavSub = { sub: string; label: MessageKey; icon: IconName }
// Modo Estudio se despliega en la barra lateral con sus vistas.
const STUDY_SUBS: NavSub[] = [
  { sub: 'lectura', label: 'study.readAloud', icon: 'volume' },
  { sub: 'notas', label: 'study.notes', icon: 'note' },
  { sub: 'tarjetas', label: 'study.cards', icon: 'grid' },
  { sub: 'citas', label: 'study.cite', icon: 'text' },
  { sub: 'agenda', label: 'study.agenda', icon: 'calendar' },
  { sub: 'pomodoro', label: 'study.pomodoro', icon: 'timer' },
  { sub: 'estadisticas', label: 'study.stats', icon: 'chart' },
]
// Códigos QR también se despliega con sus vistas (W-82).
const QR_SUBS: NavSub[] = [
  { sub: 'crear', label: 'qr.create', icon: 'qr' },
  { sub: 'leer', label: 'qr.read', icon: 'camera' },
  { sub: 'historial', label: 'qr.history', icon: 'folder' },
]
const NAV: Array<{ section: string; label: MessageKey; short: MessageKey; icon: IconName; mobile?: boolean; subs?: NavSub[] }> = [
  { section: '', label: 'nav.home', short: 'nav.short.home', icon: 'home' },
  { section: 'herramientas', label: 'nav.tools', short: 'nav.short.tools', icon: 'grid', mobile: false },
  { section: 'convertir', label: 'nav.convert', short: 'nav.short.convert', icon: 'convert' },
  { section: 'pdf', label: 'nav.pdf', short: 'nav.short.pdf', icon: 'pdf' },
  { section: 'qr', label: 'nav.qr', short: 'nav.short.qr', icon: 'qr', subs: QR_SUBS },
  { section: 'estudio', label: 'nav.study', short: 'nav.short.study', icon: 'study', subs: STUDY_SUBS },
  { section: 'imagen', label: 'nav.image', short: 'nav.image', icon: 'image', mobile: false },
  { section: 'multimedia', label: 'nav.media', short: 'nav.media', icon: 'video', mobile: false },
  { section: 'texto', label: 'nav.text', short: 'nav.text', icon: 'text', mobile: false },
  { section: 'archivos', label: 'nav.archive', short: 'nav.archive', icon: 'archive', mobile: false },
]

const SCREEN_NAMES: Record<string, string> = {
  '': 'Home',
  ver: 'Viewer',
  convertir: 'Converter',
  pdf: 'PdfTools',
  qr: 'Qr',
  estudio: 'Study',
  archivos: 'Archive',
  hash: 'Hash',
  metadatos: 'Metadata',
  texto: 'Text',
  documentos: 'Documents',
  multimedia: 'Media',
  imagen: 'ImageTools',
  herramientas: 'Tools',
}

/** localStorage si está disponible (navegación privada o bloqueado: null). */
function safeStorage(): Storage | null {
  try {
    return localStorage
  } catch {
    return null
  }
}

export function App() {
  const [route, setRoute] = useState<Route>(parseHash)
  const [openFile, setOpenFile] = useState<File | null>(null)
  const [toasts, setToasts] = useState<Array<{ id: number; msg: string }>>([])
  // Tras «Borrar todos mis datos» (W-174) la página se recarga: Ajustes se abre otra vez con el «Listo».
  const [wiped] = useState(wasJustWiped)
  const [settingsOpen, setSettingsOpen] = useState(wiped)
  const openSettings = useCallback(() => setSettingsOpen(true), [])
  const closeSettings = useCallback(() => setSettingsOpen(false), [])
  const { t, lang } = useT()
  const current = LANGS.find((l) => l.code === lang)!
  // Barra lateral plegable (solo íconos); se recuerda en este navegador.
  const [collapsed, setCollapsed] = useState(() => loadCollapsed(safeStorage()))
  // Animación al plegar/desplegar: al plegar, primero se desvanecen los textos y después
  // se angosta la barra; al desplegar, la barra se ensancha y los textos entran en cascada.
  const [sideAnim, setSideAnim] = useState<'' | 'is-opening' | 'is-closing'>('')
  const animTimer = useRef<number | undefined>(undefined)
  // Título del HTML (descriptivo, para buscadores): se conserva en el inicio del navegador.
  const htmlTitle = useRef(document.title)
  const toggleSidebar = () => {
    const closing = !collapsed
    saveCollapsed(safeStorage(), closing)
    window.clearTimeout(animTimer.current)
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setCollapsed(closing)
      return
    }
    if (closing) {
      setSideAnim('is-closing')
      animTimer.current = window.setTimeout(() => {
        setCollapsed(true)
        animTimer.current = window.setTimeout(() => setSideAnim(''), 420)
      }, 150)
    } else {
      setCollapsed(false)
      setSideAnim('is-opening')
      animTimer.current = window.setTimeout(() => setSideAnim(''), 700)
    }
  }
  useEffect(() => () => window.clearTimeout(animTimer.current), [])

  // Instalar la web como app (W-16): el botón aparece solo cuando el navegador lo permite.
  const [canInstall, setCanInstall] = useState(false)
  useEffect(() => watchInstallPrompt(setCanInstall), [])
  const [deskOpen, setDeskOpen] = useState(false)
  // Dentro de la app de iPhone/Android (W-149.8) no hay PWA que instalar ni DocuSmart Desktop que explicar.
  const features = platformFeatures()
  const installed = isStandalone(window)
  const deskLabel = t(installed ? 'desk.sideInstalled' : 'pwa.install')
  const install = () => {
    track('pwa_install_click')
    void promptInstall().then((ok) => ok && track('pwa_installed'))
  }

  // Asistente (W-70c/d): el mismo botón flotante de todo el sitio; se oculta en el Visor.
  useEffect(() => mountAssistantLauncher({ lang, inApp: true, hideWhen: () => parseHash().section === 'ver' }), [lang])

  useEffect(() => {
    // Cambio de pantalla con transición suave (W-74): solo se anima el contenido, no la barra lateral.
    const onHash = () =>
      void withViewTransition(
        () => {
          flushSync(() => setRoute(parseHash()))
          window.scrollTo({ top: 0 })
        },
        document,
        'vt-screen',
      )
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  // W-161.1: la herramienta abierta, para el evento unificado tool_done / tool_error.
  useEffect(() => setCurrentTool(toolKeyForRoute(route.section, route.sub)), [route.section, route.sub])

  useEffect(() => {
    const name = SCREEN_NAMES[route.section] ?? 'Home'
    trackScreen(route.sub ? `${name}/${route.sub}` : name)
    const nav = NAV.find((n) => n.section === route.section)
    // Instalada en la computadora se llama DocuSmart Desktop (W-16); en el navegador, DocuSmart Web.
    const standalone = isStandalone(window)
    const brand = !platformFeatures().desktopHelp ? 'DocuSmart' : standalone ? 'DocuSmart Desktop' : 'DocuSmart Web'
    // La vista de una categoría (#/herramientas/seguridad) lleva su nombre en la pestaña.
    const category = route.section === 'herramientas' && CATEGORIES.some((c) => c.id === route.sub) ? (`cat.${route.sub}` as MessageKey) : route.section === 'abrir' ? 'open.title' : null
    if (route.section !== '') document.title = `${t(category ?? nav?.label ?? 'nav.viewer')} · ${brand}`
    else document.title = standalone || !htmlTitle.current ? brand : htmlTitle.current
  }, [route.section, route.sub, t])

  const nextToastId = useRef(0)
  const toast = useCallback((msg: string) => {
    const id = ++nextToastId.current
    setToasts((t) => [...t, { id, msg }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])
  // Avisos de la Agenda (W-126): solo si hay eventos con aviso; mientras la página esté abierta.
  useEffect(() => {
    let stopReminders: (() => void) | undefined
    let unsubscribe: (() => void) | undefined
    let alive = true
    // Si la carga del módulo falla (versión nueva publicada, red cortada), Vite avisa con vite:preloadError y, como
    // ofrecemos "Actualizar" en vez de un error, el import llega vacío: los recordatorios esperan a la próxima carga.
    void import('../features/study/infra/agendaStore').then((mod) => {
      if (!mod) return
      const { hasReminders, startReminders, subscribeEvents } = mod
      const begin = () => {
        if (!alive || stopReminders || !hasReminders()) return
        stopReminders = startReminders((event) => {
          const body = event.time ? t('agenda.reminderStarts', { time: event.time }) : t('agenda.reminderAllDay')
          const title = t('agenda.reminderTitle', { title: event.title })
          toast(`${title} · ${body}`)
          if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
            try {
              new Notification(title, { body, icon: '/img/icon.svg', tag: `ds-agenda-${event.id}` })
            } catch {
              /* en Android el navegador exige un service worker: queda el aviso en pantalla */
            }
          }
        })
      }
      if (!alive) return
      begin()
      // Si se agrega el primer evento con aviso, empieza a revisar sin recargar.
      unsubscribe = subscribeEvents(begin)
    })
    return () => {
      alive = false
      unsubscribe?.()
      stopReminders?.()
    }
  }, [toast, t])
  // App instalada (W-16): avisa cuando ya descargó todas las herramientas para usarlas sin conexión.
  useEffect(() => onOfflineReady(() => toast(t('pwa.offlineReady'))), [toast, t])
  // Sección que no existe (W-167): se muestra el inicio, pero avisando, y la dirección queda limpia.
  useEffect(() => {
    if (!isUnknownSection(route.section)) return
    toast(t('app.unknownSection'))
    history.replaceState(null, '', location.pathname + location.search)
  }, [route.section, toast, t])
  // Versión nueva publicada mientras la app seguía abierta: aviso con "Actualizar" (recarga
  // cuando el usuario quiera, sin cortar lo que esté haciendo) y "Más tarde".
  const [updateReady, setUpdateReady] = useState(false)
  useEffect(() => onUpdateReady(() => setUpdateReady(true)), [])

  const active = route.section === 'ver' ? '' : route.section
  let screen: ReactNode
  switch (route.section) {
    case 'ver':
      screen = <Viewer />
      break
    case 'convertir':
      screen = <Converter sub={route.sub} />
      break
    case 'herramientas':
      screen = <ToolsScreen sub={route.sub} />
      break
    case 'abrir':
      screen = <OpenWith />
      break
    case 'pdf':
      screen = <PdfTools sub={route.sub} />
      break
    case 'qr':
      screen = <QrScreen sub={route.sub} />
      break
    case 'archivos':
      screen = <ArchiveScreen sub={route.sub} />
      break
    case 'texto':
      screen = <TextScreen sub={route.sub} />
      break
    case 'metadatos':
      screen = <MetadataScreen />
      break
    case 'hash':
      screen = <HashScreen sub={route.sub} />
      break
    case 'multimedia':
      screen = <MediaScreen sub={route.sub} />
      break
    case 'documentos':
      screen = route.sub === 'cv' ? <CvScreen /> : <BillingScreen />
      break
    case 'imagen':
      screen = <ImageToolsScreen sub={route.sub} />
      break
    case 'estudio':
      screen = <Study sub={route.sub} />
      break
    default:
      screen = <Home />
  }

  return (
    <AppContext.Provider value={{ openFile, setOpenFile, toast, openSettings }}>
      <div className={'shell' + (collapsed ? ' is-collapsed' : '') + (sideAnim ? ` ${sideAnim}` : '')}>
        <aside className="sidebar">
          <div className="side-top">
            {/* En la app nativa no va la portada del sitio (W-149.5): la marca lleva al Inicio de la app. */}
            <a className="side-brand" href={features.desktopHelp ? '/' : '#/'} aria-label={features.desktopHelp ? 'DocuSmart Web' : 'DocuSmart'}>
              <img src="/img/icon.svg" alt="" />
              <span className="side-brand-text">
                DocuSmart {features.desktopHelp && <small>Web</small>}
              </span>
            </a>
          </div>
          {/* Pestaña para plegar/desplegar, en la mitad del borde derecho: no tapa la marca. */}
          <button type="button" className="side-toggle" aria-expanded={!collapsed} aria-label={t(collapsed ? 'nav.expand' : 'nav.collapse')} title={t(collapsed ? 'nav.expand' : 'nav.collapse')} onClick={toggleSidebar}>
            <Icon name="back" />
          </button>
          {/* Navegación y pie se desplazan cuando la ventana es baja: nada queda cortado. */}
          <div className="side-scroll">
          <SideNav route={route} collapsed={collapsed} onExpand={() => collapsed && toggleSidebar()} />
          <div className="side-foot">
            <button type="button" className="side-settings" data-tip={t('settings.open')} aria-label={collapsed ? t('settings.open') : undefined} onClick={openSettings}>
              <Icon name="settings" />
              <span>{t('settings.open')}</span>
              <span aria-hidden="true">{current.flag} {lang.toUpperCase()}</span>
            </button>
            {/* DocuSmart Desktop (W-16): cómo instalarla o, ya instalada, sus atajos (ícono del
                escritorio, barra de tareas, sin conexión, actualizaciones). */}
            {features.desktopHelp && (
              <button type="button" className="side-settings side-install" data-tip={deskLabel} aria-label={collapsed ? deskLabel : undefined} onClick={() => setDeskOpen(true)}>
                <Icon name={installed ? 'info' : 'download'} />
                <span>{deskLabel}</span>
              </button>
            )}
            <div className="privacy-note" data-tip={t('side.privacy')}>
              <Icon name="shield" />
              <span>{t('side.privacy')}</span>
            </div>
            <a className="side-getapp" href="/">
              {t('side.getApp')}
            </a>
            <a className="side-play" href={PLAY_URL} data-tip="Google Play" aria-label={collapsed ? `${t('side.playOn')} Google Play` : undefined} target="_blank" rel="noopener noreferrer" onClick={() => track('landing_cta_click', { cta: 'play_store_sidebar', destination: 'play_store' })}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#2563EB" d="M3.6 2.2a1.3 1.3 0 0 0-.6 1.1v17.4c0 .5.2.9.6 1.1l9.7-9.8z" />
                <path fill="#22C55E" d="m16.6 8.7-3.3 3.3-9.7-9.8c.3-.2.8-.2 1.2 0z" />
                <path fill="#EF4444" d="m16.6 15.3-11.8 6.5c-.4.2-.9.2-1.2 0l9.7-9.8z" />
                <path fill="#FBBF24" d="m20.4 10.8-3.8-2.1-3.3 3.3 3.3 3.3 3.8-2.1c.9-.5.9-1.9 0-2.4" />
              </svg>
              <span>
                <small>{t('side.playOn')}</small>
                <b>Google Play</b>
              </span>
            </a>
            {consentNeeded && (
              <button type="button" className="link-btn side-analytics" data-consent-open>
                {t('side.analytics')}
              </button>
            )}
          </div>
          </div>
        </aside>

        {/* Fondo animado (W-89); el Visor y la lectura van con fondo sólido, como en la app. */}
        {route.section !== 'ver' && !(route.section === 'estudio' && route.sub === 'lectura') && <AnimatedBackground />}

        <main className="main">
          <div className="content">
            <div className="screen" key={route.section === 'estudio' ? route.section : route.section + (route.sub ?? '')}>
              <Suspense fallback={<ScreenSkeleton label={t('common.loading')} />}>{screen}</Suspense>
            </div>
            {/* Publicidad al pie (W-90), nunca en el Visor ni en la lectura; apagada sin IDs ni consentimiento. */}
          </div>
        </main>

        <nav className="bottom-nav" aria-label={t('nav.sections')}>
          {NAV.filter((n) => n.mobile !== false).map((n) => (
            <a key={n.section} href={'#/' + n.section} aria-current={active === n.section ? 'page' : undefined}>
              <span className="bn-pill">
                <Icon name={n.icon} />
              </span>
              {t(n.short)}
            </a>
          ))}
        </nav>

        {settingsOpen && <SettingsPanel onClose={closeSettings} wiped={wiped} />}
        {deskOpen && <DesktopHelp onClose={() => setDeskOpen(false)} canInstall={canInstall} onInstall={install} />}

        <div className="toast-wrap" aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className="toast">
              {t.msg}
            </div>
          ))}
        </div>

        {updateReady && (
          <div className="update-bar" role="status">
            <Icon name="download" />
            <span>{t('pwa.updateReady')}</span>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => location.reload()}>
              {t('pwa.update')}
            </button>
            <button type="button" className="icon-btn" aria-label={t('pwa.later')} title={t('pwa.later')} onClick={() => setUpdateReady(false)}>
              <Icon name="close" />
            </button>
          </div>
        )}
      </div>
    </AppContext.Provider>
  )
}
