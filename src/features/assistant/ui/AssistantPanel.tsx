// Panel del asistente (W-70c/W-70d): diálogo accesible con foco atrapado, Esc para cerrar, mensajes
// anunciados y respuestas que solo se pintan como texto y enlaces de una lista permitida (la base).
// Funciona dentro de la app (las acciones navegan con go()) y en el resto del sitio (enlaces normales).
// Lo escrito nunca sale del navegador; con consentimiento de analítica se registra solo el id.
import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { go } from '../../../app/state'
import { Icon } from '../../../shared/ui/Icon'
import { track } from '../../../shared/platform/analytics'
import { prefersReducedMotion } from '../../../shared/platform/motion'
import { suggestionsFor, type Index, type Kb, type KbAction, type KbEntry } from '../core/engine'
import { answerFor, contextForRoute, reply, type Reply } from '../core/reply'
import { loadClassifier, loadKb } from '../infra/kbLoader'
import type { Model } from '../core/classifier'
import { launcherText, typingDelay } from '../core/launcher'
import { kbLangFor } from '../core/reply'
import { localAiFor, type LocalAi } from '../infra/browserAi'
import { questionMail } from '../core/sendQuestion'
import { FEEDBACK_EMAIL } from '../../../shared/files/share'
import { setToolOptions } from '../../../shared/files/toolOptions'
import { startChain } from '../../../shared/files/assistantChain'
import { screenFiles, setChainedFiles } from '../../../shared/files/handoff'
import { planFor, planFromAction, planLines, type Plan } from '../core/plan'
import { aiPlanTools } from '../core/aiPlan'
import { followUpPlan, rememberReply, toolOfEntry } from '../core/memory'
import { withoutName } from '../core/name'
import { asksWhy, type Lexicon } from '../core/parser'
import { screenSnapshot } from '../../../shared/files/screenContext'
import { toolsForFiles } from '../core/fileTools'
import { suggestNextSteps, type ResultKind } from '../../tools/core/nextSteps'
import type { CatalogTool } from '../../tools/core/catalog'
import { nextStepsEnabled } from '../core/prefs'
import { tr } from '../../../shared/i18n/translate'
import { FLASH_MS, TALK_STEP_MS, panelPose, smarthySrc, talkDuration, type Pose } from '../core/smarthy'
import { gestureNow, replyGesture } from '../core/smarthyGesture'

/** Primera letra en mayúscula (las preguntas de la base se escriben como las escribe la gente). */
const capitalize = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1)
/** Duración de la transición de cierre (el panel se encoge hacia el botón). */
const CLOSE_MS = 200

/** text/ai: respuesta redactada por la IA del navegador (W-70f), mientras se escribe ('writing') y al terminar ('done'). */
type Msg =
  | { id: number; role: 'user'; text: string }
  | { id: number; role: 'bot'; reply: Reply | { kind: 'greeting' }; feedback?: 'up' | 'down'; text?: string; ai?: 'writing' | 'done'; question?: string; plan?: Plan; planAi?: boolean; lead?: ScreenLead }
  | { id: number; role: 'next'; tools: CatalogTool[] }

export type PanelProps = {
  lang: string
  onClose: () => void
  /** Dentro de la app web: las acciones navegan sin recargar. */
  inApp?: boolean
  /** En la app: pantalla actual (para deducir la herramienta). */
  section?: string
  sub?: string
  /** Fuera de la app: herramienta de la página (slug), si la hay. */
  context?: string
}

export function AssistantPanel({ lang, onClose: close, inApp = false, section = '', sub, context: pageContext }: PanelProps) {
  const [closing, setClosing] = useState(false)
  /** Cierra con transición (o al instante con "reducir movimiento"). */
  const onClose = () => {
    if (closing) return
    setClosing(true)
    window.setTimeout(close, prefersReducedMotion() ? 0 : CLOSE_MS)
  }
  const [data, setData] = useState<{ kb: Kb; index: Index } | null>(null)
  const [failed, setFailed] = useState(false)
  /** Clasificador entrenado (W-151.12): llega después de la base; mientras tanto responde el buscador. */
  const [model, setModel] = useState<Model | null>(null)
  /** Memoria corta: la última herramienta de la conversación («ahora comprímelo», «¿y a Excel?»). */
  const [lastTool, setLastTool] = useState<string | undefined>(undefined)
  /** W-151.6: herramientas para los archivos elegidos en esta pantalla, al abrir el panel. */
  const [fileTools] = useState(() => toolsForFiles(screenSnapshot().files))
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, role: 'bot', reply: { kind: 'greeting' } }])
  const [typing, setTyping] = useState(false)
  /** IA integrada del navegador, si ya está disponible (W-70f); si no, respuestas fijas. */
  const [ai, setAi] = useState<LocalAi | null>(null)
  const [writing, setWriting] = useState(false)
  const [text, setText] = useState('')
  const panel = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const nextId = useRef(1)
  const screen = inApp ? section || 'home' : location.pathname
  const smarthy = useSmarthyPose(msgs, { thinking: typing, streaming: writing, listening: text.trim().length > 0 })

  useEffect(() => {
    let alive = true
    loadKb(lang).then(
      (d) => {
        if (!alive) return
        setData(d)
        void loadClassifier(lang).then((m) => alive && setModel(m))
      },
      () => alive && setFailed(true),
    )
    track('assistant_opened', { screen })
    return () => {
      alive = false
    }
  }, [lang, screen])

  useEffect(() => input.current?.focus(), [data])
  // W-151.6: si en esta pantalla acaba de salir un error, el asistente lo explica primero, con la solución.
  useEffect(() => {
    if (!data) return
    const r = errorReply(data.index)
    if (r) return setMsgs((m) => [...m, { id: nextId.current++, role: 'bot', ...r }])
    // W-151.7: con un resultado a la vista, lo que suele venir después (se puede apagar en Ajustes).
    const { result } = screenSnapshot()
    const tools = result && nextStepsEnabled() ? suggestNextSteps(result.kind as ResultKind, result.toolName) : []
    if (tools.length) setMsgs((m) => [...m, { id: nextId.current++, role: 'next', tools }])
  }, [data])
  useEffect(() => {
    let alive = true
    void localAiFor(kbLangFor(lang)).then((a) => alive && setAi(a))
    return () => {
      alive = false
    }
  }, [lang])
  useEffect(() => {
    const el = list.current
    if (el) el.scrollTop = el.scrollHeight
  }, [msgs, typing])

  const context = useMemo(() => pageContext ?? (data && inApp ? contextForRoute(data.index, section, sub) : undefined), [data, inApp, section, sub, pageContext])
  const ui = data?.kb.ui

  /** Con IA del navegador: "escribiendo…", luego el texto en vivo; si falla, la respuesta fija. */
  const writeWithAi = async (localAi: LocalAi, question: string, r: Extract<Reply, { kind: 'answer' }>) => {
    const id = nextId.current++
    let shown = false
    setTyping(true)
    setWriting(true)
    const final = await localAi.rephrase(question, r.entry.a, (partial) => {
      const text = partial.replace(/\*\*|`/g, '')
      if (!shown) {
        shown = true
        setTyping(false)
        setMsgs((m) => [...m, { id, role: 'bot', reply: r, text, ai: 'writing' }])
      } else setMsgs((m) => m.map((x) => (x.id === id && x.role === 'bot' ? { ...x, text } : x)))
    })
    setTyping(false)
    setWriting(false)
    const done: Msg = final ? { id, role: 'bot', reply: r, text: final, ai: 'done' } : { id, role: 'bot', reply: r }
    setMsgs((m) => (shown ? m.map((x) => (x.id === id ? done : x)) : [...m, done]))
    track(final ? 'assistant_ai' : 'assistant_ai_fallback', { answer_id: r.entry.id })
  }

  /** echo: false cuando el mensaje de la persona ya se mostró (mientras pensaba la IA del navegador). */
  const push = (user: string, r: Reply, echo = true) => {
    if (echo) setMsgs((m) => [...m, { id: nextId.current++, role: 'user', text: user }])
    const tool = r.kind === 'answer' && data ? toolOfEntry(data.index, r.entry) : undefined
    if (tool) setLastTool(tool)
    // W-151.18: solo ids (la respuesta, de qué capa salió, cuántas opciones se ofrecieron); nunca lo escrito.
    if (r.kind === 'answer') track('assistant_answer', { answer_id: r.entry.id, layer: r.source ?? 'suggestion' })
    else track('assistant_fallback', { screen, clarify: r.clarify ? r.suggestions.length : 0 })
    if (ai && r.kind === 'answer' && r.entry.id !== 'gracias') {
      void writeWithAi(ai, user, r)
      return
    }
    setTyping(true)
    // Pausa de "escribiendo…": más larga cuanto más larga la respuesta, para que se sienta atendida.
    const length = r.kind === 'answer' ? r.entry.a.length : 120
    window.setTimeout(
      () => {
        setTyping(false)
        // En el "no sé" se guarda la pregunta para ofrecer enviarla a soporte (W-70g).
        setMsgs((m) => [...m, { id: nextId.current++, role: 'bot', reply: r, ...(r.kind === 'fallback' ? { question: user } : {}) }])
      },
      prefersReducedMotion() ? 0 : typingDelay(length),
    )
  }
  /** Pedido que se puede dejar listo (W-151.5): tarjeta con la herramienta, sus opciones y «Hacer / Cambiar». */
  const pushPlan = (user: string, plan: Plan, fromMemory = false, viaAi = false, echo = true) => {
    if (echo) setMsgs((m) => [...m, { id: nextId.current++, role: 'user', text: user }])
    setLastTool((plan.steps?.at(-1) ?? plan).action.tool)
    track('assistant_plan', { tool: plan.action.tool, steps: plan.steps?.length ?? 1, memory: fromMemory ? 1 : 0 })
    setTyping(true)
    window.setTimeout(
      () => {
        setTyping(false)
        setMsgs((m) => [...m, { id: nextId.current++, role: 'bot', reply: { kind: 'answer', entry: plan.entry, related: [] }, plan, ...(viaAi ? { planAi: true } : {}) }])
      },
      prefersReducedMotion() ? 0 : typingDelay(80),
    )
  }
  /**
   * W-151.14: un pedido que nadie entendió se le pasa a la IA del navegador para que proponga una acción
   * del catálogo (validada). Si propone una tarjeta, se muestra marcada; si no, la respuesta de siempre.
   */
  const askAi = async (user: string, request: string, fallback: Reply, localAi: LocalAi) => {
    if (!data) return
    setMsgs((m) => [...m, { id: nextId.current++, role: 'user', text: user }])
    setTyping(true)
    const action = await localAi.planAction(request, aiPlanTools(data.index))
    setTyping(false)
    const plan = action ? planFromAction(data.index, action) : null
    if (plan) pushPlan(user, plan, false, true, false)
    else push(user, fallback, false)
  }
  const ask = () => {
    const said = text.trim()
    if (!said || !data || typing || writing) return
    setText('')
    // W-160.4: «Smarthy, …» solo lo llama; se responde al pedido sin el nombre (en el chat queda lo escrito).
    const q = withoutName(data.index, said)
    // Memoria corta: la última herramienta de la conversación o, si todavía no hay, la de la pantalla.
    const last = lastTool ?? context
    const direct = planFor(data.index, data.kb, q)
    const plan = direct ?? followUpPlan(data.index, q, last, (text) => planFor(data.index, data.kb, text))
    if (plan) return pushPlan(said, plan, !direct)
    const r = rememberReply(data.index, q, reply(data.index, q, context, model), last, (data.kb as { parse?: Lexicon }).parse, (entry): Reply => ({ ...answerFor(data.index, entry), source: 'memory' }))
    // «¿Por qué no me deja?» (o algo que el buscador no sabe) con un error reciente en esta pantalla: se explica ese error.
    const err = r.kind === 'fallback' || asksWhy((data.kb as { parse?: Lexicon }).parse, q) ? errorReply(data.index) : null
    if (err) {
      setMsgs((m) => [...m, { id: nextId.current++, role: 'user', text: said }, { id: nextId.current++, role: 'bot', ...err }])
      track('assistant_screen_error', { answer_id: err.reply.entry.id })
    } else if (r.kind === 'fallback' && ai) void askAi(said, q, r, ai)
    else push(said, r)
  }
  /** «Hacer» deja las opciones puestas; «Cambiar» abre la herramienta sin ellas, para elegirlas a mano. */
  const runPlan = (plan: Plan, withOptions: boolean) => {
    track(withOptions ? 'assistant_plan_do' : 'assistant_plan_change', { tool: plan.action.tool, steps: plan.steps?.length ?? 1 })
    if (withOptions && plan.action.options) setToolOptions(plan.action.tool, plan.action.options)
    const open = plan.entry.actions?.[0]
    // «Con este archivo» (W-151.5): el archivo elegido en esta pantalla viaja a la otra herramienta, como en
    // «¿Y ahora?». Solo dentro de la app: al cargar otra página la memoria se pierde.
    if (withOptions && plan.action.useCurrentFile && inApp && context !== plan.action.tool && screenFiles().length) setChainedFiles(screenFiles())
    // Varios pasos (W-151.8): el plan se guarda y cada paso se abre en la app, donde «Continuar» lleva al siguiente.
    if (withOptions && plan.steps && open?.kind === 'tool') {
      startChain(plan.steps.map((s) => ({ tool: s.action.tool, route: s.entry.actions?.[0]?.kind === 'tool' ? s.entry.actions[0].app : '', ...(s.action.options ? { options: s.action.options } : {}) })))
      if (inApp) return onAction(open)
      location.href = `/app/#/${open.app}`
      return
    }
    // Ya en la herramienta: las opciones le llegan con un evento; basta con cerrar el panel.
    if (context === plan.action.tool || !open) return onClose()
    if (inApp && open.kind === 'tool') return onAction(open)
    location.href = open.href
  }
  const choose = (e: KbEntry) => data && !typing && !writing && push(capitalize(e.q[0]), answerFor(data.index, e))
  /** Opción elegida en «¿Te refieres a…?» (W-151.18): cuál (1 o 2) y a qué respuesta llevó. */
  const chooseClarify = (e: KbEntry, position: number) => {
    track('assistant_clarify_pick', { answer_id: e.id, position })
    choose(e)
  }
  const feedback = (id: number, answerId: string, value: 'up' | 'down') => {
    setMsgs((m) => m.map((x) => (x.id === id && x.role === 'bot' ? { ...x, feedback: value } : x)))
    track('assistant_feedback', { answer_id: answerId, value })
  }
  const clear = () => {
    setLastTool(undefined)
    setMsgs([{ id: nextId.current++, role: 'bot', reply: { kind: 'greeting' } }])
  }

  // Esc cierra y Tab no sale del panel.
  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
      return
    }
    if (e.key !== 'Tab' || !panel.current) return
    const items = [...panel.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled])')]
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const onAction = (a: KbAction, ev?: { preventDefault: () => void }) => {
    track('assistant_action', { kind: a.kind, target: a.kind === 'tool' ? a.app : a.href.startsWith('mailto:') ? 'mail' : a.href })
    // En la app, las herramientas y pantallas se abren sin recargar.
    if (inApp && (a.kind === 'tool' || a.app !== undefined)) {
      ev?.preventDefault()
      const [s, sb] = (a.kind === 'tool' ? a.app : (a.app ?? '')).split('/')
      onClose()
      go(s, sb)
    }
  }

  return (
    <div ref={panel} className={'assistant-panel' + (closing ? ' is-closing' : '')} role="dialog" aria-modal="false" aria-labelledby="assistant-title" onKeyDown={onKeyDown}>
      <header className="assistant-head">
        <span className="assistant-avatar has-smarthy" aria-hidden="true">
          {/* W-153: Smarthy saluda, escucha mientras escribes, piensa y «habla» cuando llega la respuesta. */}
          <img key={smarthy} className="assistant-smarthy" src={smarthySrc(smarthy)} alt="" width={256} height={256} decoding="async" draggable={false} />
          <span className="assistant-online" />
        </span>
        <div className="assistant-head-text">
          <h2 id="assistant-title">{ui?.title ?? 'DocuSmart'}</h2>
          {ui && <small>{ui.privacyNote}</small>}
        </div>
        {ui && (
          <button type="button" className="as-icon-btn" aria-label={ui.clear} title={ui.clear} onClick={clear}>
            <Icon name="reset" />
          </button>
        )}
        <button type="button" className="as-icon-btn" aria-label={ui?.close ?? '×'} title={ui?.close} onClick={onClose}>
          <Icon name="close" />
        </button>
      </header>

      <div ref={list} className="assistant-list" aria-live="polite">
        {!data && !failed && <Typing />}
        {failed && <p className="assistant-bubble bot">{launcherText(lang).offline}</p>}
        {data &&
          msgs.map((m) =>
            m.role === 'next' ? (
              <NextCard key={m.id} tools={m.tools} title={data.kb.ui.nextTitle} onPick={(key) => (screenSnapshot().result?.open(key), onClose())} />
            ) : m.role === 'user' ? (
              <p key={m.id} className="assistant-bubble user">
                {m.text}
              </p>
            ) : (
              m.plan ? (
                <PlanCard key={m.id} plan={m.plan} ai={!!m.planAi} ui={data.kb.ui} lang={data.kb.lang} onRun={runPlan} withFile={!!m.plan.action.useCurrentFile && (context === m.plan.action.tool || (inApp && screenFiles().length > 0))} />
              ) : (
                <BotMessage key={m.id} msg={m} kb={data.kb} index={data.index} context={context} fileTools={fileTools} onChoose={choose} onClarify={chooseClarify} onAction={onAction} onFeedback={feedback} />
              )
            ),
          )}
        {typing && <Typing label={data?.kb.ui.typing} />}
      </div>

      <form
        className="assistant-form"
        onSubmit={(e) => {
          e.preventDefault()
          ask()
        }}
      >
        <input
          ref={input}
          className="as-input"
          type="text"
          value={text}
          placeholder={ui?.placeholder}
          aria-label={ui?.placeholder ?? ''}
          autoComplete="off"
          enterKeyHint="send"
          maxLength={300}
          disabled={!data}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="assistant-send" aria-label={ui?.send ?? ''} title={ui?.send} disabled={!data || !text.trim() || typing || writing}>
          <Icon name="send" />
        </button>
      </form>
    </div>
  )
}

/** Largo de un mensaje del asistente, para saber cuánto «habla» Smarthy. */
function botLength(m: Msg): number {
  if (m.role !== 'bot') return 0
  if (m.text) return m.text.length
  return m.reply.kind === 'answer' ? m.reply.entry.a.length : 80
}

/**
 * Pose de Smarthy en el panel (W-153): saluda al abrir, escucha mientras la persona escribe, piensa con el
 * «escribiendo…» y alterna gestos de hablar cuando llega una respuesta (o mientras la IA la va escribiendo).
 */
function useSmarthyPose(msgs: Msg[], opts: { thinking: boolean; streaming: boolean; listening: boolean }) {
  const [now, setNow] = useState(() => Date.now())
  const [greetUntil] = useState(() => Date.now() + FLASH_MS.wave)
  const [talk, setTalk] = useState<{ from: number; until: number; gesture: Pose | null } | null>(null)
  const seen = useRef(msgs.length)
  // Respuesta nueva: habla un rato según su largo, empezando con el gesto propio de la respuesta (W-160.8).
  useEffect(() => {
    if (msgs.length <= seen.current) return void (seen.current = msgs.length)
    seen.current = msgs.length
    const last = msgs[msgs.length - 1]
    if (last.role !== 'bot' || prefersReducedMotion()) return
    const t = Date.now()
    // La hora del panel se pone al día ya: si no, el gesto esperaría al siguiente paso de los gestos de hablar.
    setNow(t)
    const entryId = last.reply.kind === 'answer' ? last.reply.entry.id : undefined
    setTalk({ from: t, until: t + talkDuration(botLength(last)), gesture: replyGesture({ entryId, plan: !!last.plan }) })
  }, [msgs])
  const talking = opts.streaming || (talk !== null && now < talk.until)
  // Mientras saluda o habla, se vuelve a calcular la pose a cada paso del gesto.
  useEffect(() => {
    if (!talking && now >= greetUntil) return
    const id = window.setInterval(() => setNow(Date.now()), TALK_STEP_MS)
    return () => window.clearInterval(id)
  }, [talking, now, greetUntil])
  const from = talk?.from ?? now
  const gesture = talking && talk ? gestureNow(talk.gesture, talk.from, now) : null
  if (gesture) return gesture
  return panelPose({
    now,
    talk: talking ? { from, until: opts.streaming ? now + 1 : talk!.until } : null,
    thinking: opts.thinking,
    listening: opts.listening,
    greeting: now < greetUntil,
  })
}

/** Lo que suele venir después de la herramienta que acaba de terminar (W-151.7). */
function NextCard({ tools, title, onPick }: { tools: CatalogTool[]; title: string; onPick: (key: string) => void }) {
  return (
    <div className="assistant-bot">
      <p className="assistant-bubble bot">{title}</p>
      <div className="assistant-actions">
        {tools.map((tool, i) => (
          <button key={tool.key} type="button" className={'as-action' + (i === 0 ? ' is-primary' : '')} onClick={() => onPick(tool.key)}>
            {tr(tool.name)}
            <Icon name={tool.icon} />
          </button>
        ))}
      </div>
    </div>
  )
}

/** Tarjeta de un pedido listo para hacer (W-151.5). */
/** withFile: el archivo abierto llega a la herramienta (si no, no se promete). */
/** ai: la propuso la IA del navegador (W-151.14), y así se avisa. */
function PlanCard({ plan, ui, lang, onRun, withFile, ai }: { plan: Plan; ui: Record<string, string>; lang: string; onRun: (p: Plan, withOptions: boolean) => void; withFile: boolean; ai: boolean }) {
  return (
    <div className="assistant-bot">
      <div className="assistant-bubble bot assistant-plan">
        {plan.steps ? (
          <>
            <span>{ui.planSteps.replace('{n}', String(plan.steps.length))}</span>
            <ol>
              {plan.steps.map((s) => (
                <li key={s.action.tool}>
                  <b>{s.entry.q[0]}</b>
                  {planLines(s.action, ui, lang).length > 0 && <small> · {planLines(s.action, ui, lang).join(' · ')}</small>}
                </li>
              ))}
            </ol>
          </>
        ) : (
          <>
            <span>{ui.planIntro}</span>
            <b>{plan.entry.q[0]}</b>
            <ul>
              {planLines(plan.action, ui, lang).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </>
        )}
        {withFile && <small>{ui.planCurrentFile}</small>}
      </div>
      <small className="assistant-ai-badge">{(ai && ui.aiPlanBadge) || ui.sourcePlan}</small>
      <div className="assistant-actions">
        <button type="button" className="as-action is-primary" onClick={() => onRun(plan, true)}>
          {ui.planDo}
          <Icon name="check" />
        </button>
        <button type="button" className="as-action" onClick={() => onRun(plan, false)}>
          {ui.planChange}
          <Icon name="edit" />
        </button>
      </div>
    </div>
  )
}

/** Aviso del error de la pantalla: con solución (`screenError`) o sin una específica (`screenErrorGeneric`). */
type ScreenLead = { key: 'screenError' | 'screenErrorGeneric'; error: string; chainStopped?: boolean }

/** El último error de esta pantalla, explicado con la respuesta de la base que lo resuelve (W-151.6). */
function errorReply(index: Index): { reply: Extract<Reply, { kind: 'answer' }>; lead: ScreenLead } | null {
  const { error } = screenSnapshot()
  if (!error) return null
  const entry = index.byId.get(error.entry ?? 'contacto')
  if (!entry) return null
  return { reply: { kind: 'answer', entry, related: [] }, lead: { key: error.entry ? 'screenError' : 'screenErrorGeneric', error: error.message, ...(error.chainStopped ? { chainStopped: true } : {}) } }
}

/** Tres puntos animados; con label, lo anuncia a los lectores de pantalla («Smarthy está escribiendo…», W-160.2). */
function Typing({ label }: { label?: string }) {
  return (
    <div className="assistant-typing">
      {label && <span className="assistant-sr">{label}</span>}
      <i aria-hidden="true" />
      <i aria-hidden="true" />
      <i aria-hidden="true" />
    </div>
  )
}

function BotMessage({
  msg,
  kb,
  index,
  context,
  fileTools,
  onChoose,
  onClarify,
  onAction,
  onFeedback,
}: {
  msg: Extract<Msg, { role: 'bot' }>
  kb: Kb
  index: Index
  context?: string
  fileTools?: readonly string[]
  onChoose: (e: KbEntry) => void
  onClarify: (e: KbEntry, position: number) => void
  onAction: (a: KbAction, ev?: { preventDefault: () => void }) => void
  onFeedback: (id: number, answerId: string, value: 'up' | 'down') => void
}) {
  const { reply: r } = msg
  const ui = kb.ui
  if (r.kind === 'greeting') {
    return (
      <div className="assistant-bot">
        <p className="assistant-bubble bot">{ui.greeting}</p>
        <Chips title={ui.suggestions} entries={suggestionsFor(index, context, 4, fileTools)} onChoose={onChoose} />
      </div>
    )
  }
  if (r.kind === 'fallback') {
    // "Enviar esta pregunta" (W-70g) reemplaza al correo genérico; Facebook e Instagram siguen.
    const send = msg.question ? questionMail(msg.question, { label: ui.sendQuestion, subject: ui.sendSubject, intro: ui.sendIntro }, FEEDBACK_EMAIL, location.pathname) : null
    const contact = (r.contact?.actions ?? []).filter((a) => !(send && a.href.startsWith('mailto:')))
    const actions = send ? [send, ...contact] : contact
    return (
      <div className="assistant-bot">
        {/* «¿Te refieres a…?» (W-151.12): primero las opciones; si no es ninguna, enviar la pregunta. Justo
            después de publicar, el service worker puede dar una vez la base anterior, sin estos textos. */}
        <p className="assistant-bubble bot">{r.clarify && ui.clarify && ui.clarifyOptions ? `${ui.clarify} ${ui.clarifyOptions}` : ui.fallback}</p>
        {r.clarify && <Chips title={ui.clarifyOptions || ui.suggestions} entries={r.suggestions} onChoose={(e) => onClarify(e, r.suggestions.indexOf(e) + 1)} />}
        {actions.length > 0 && <Actions actions={actions} onAction={onAction} />}
        {send && <small className="assistant-send-note">{ui.sendNote}</small>}
        {!r.clarify && <Chips title={ui.suggestions} entries={r.suggestions} onChoose={onChoose} />}
      </div>
    )
  }
  // Aviso del error de la pantalla (W-151.6): «Vi que salió este aviso: …».
  const lead = msg.lead ? ui[msg.lead.key].replace('{error}', msg.lead.error) + (msg.lead.chainStopped ? ` ${ui.chainStopped}` : '') : null
  return (
    <div className="assistant-bot">
      {lead && <p className="assistant-bubble bot assistant-screen-error">{lead}</p>}
      <p className={'assistant-bubble bot' + (msg.ai === 'writing' ? ' is-writing' : '')}>{msg.text ?? r.entry.a}</p>
      {/* De dónde salió la respuesta (W-151.16): la IA del navegador, el error de la pantalla o la base. */}
      {msg.ai !== 'writing' && r.entry.id !== 'gracias' && r.entry.id !== 'hola' && (
        <small className="assistant-ai-badge">{msg.ai === 'done' ? ui.aiBadge : lead ? ui.sourceScreen : ui.sourceKb}</small>
      )}
      {msg.ai === 'writing' ? null : (
        <>
      {r.entry.actions && <Actions actions={r.entry.actions} onAction={onAction} />}
      {r.entry.id !== 'gracias' && (
        <div className="assistant-feedback">
          {msg.feedback ? (
            <small>{ui.thanks}</small>
          ) : (
            <>
              <small>{ui.helpful}</small>
              <button type="button" aria-label={ui.yes} title={ui.yes} onClick={() => onFeedback(msg.id, r.entry.id, 'up')}>
                👍
              </button>
              <button type="button" aria-label={ui.no} title={ui.no} onClick={() => onFeedback(msg.id, r.entry.id, 'down')}>
                👎
              </button>
            </>
          )}
        </div>
      )}
      {r.related.length > 0 && <Chips title={ui.related} entries={r.related} onChoose={onChoose} />}
        </>
      )}
    </div>
  )
}

function Actions({ actions, onAction }: { actions: KbAction[]; onAction: (a: KbAction, ev?: { preventDefault: () => void }) => void }) {
  return (
    <div className="assistant-actions">
      {actions.map((a, i) => {
        const external = a.kind === 'link' && a.external
        return (
          <a
            key={a.label}
            className={'as-action' + (i === 0 ? ' is-primary' : '')}
            href={a.href}
            onClick={(ev) => onAction(a, ev)}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {a.label}
            <Icon name={external ? 'link' : 'back'} />
          </a>
        )
      })}
    </div>
  )
}

function Chips({ title, entries, onChoose }: { title: string; entries: KbEntry[]; onChoose: (e: KbEntry) => void }) {
  if (!entries.length) return null
  return (
    <div className="assistant-chips" role="group" aria-label={title}>
      {entries.map((e) => (
        <button key={e.id} type="button" onClick={() => onChoose(e)}>
          {capitalize(e.q[0])}
        </button>
      ))}
    </div>
  )
}
