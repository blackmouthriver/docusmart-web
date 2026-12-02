/**
 * Tarjetas de repaso y cuestionarios del Modo Estudio (W-134): mazos guardados solo en este navegador,
 * tarjetas a mano o sugeridas a partir de un texto, un PDF o una nota, repaso espaciado y cuestionario de
 * opción múltiple. Nada sale del equipo.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { useApp } from '../../../app/state'
import { Icon } from '../../../shared/ui/Icon'
import { Notice } from '../../../shared/ui/ui'
import { kindOf } from '../../../shared/files/files'
import { closePdf, extractPagesText, openPdf } from '../../../shared/pdf/pdf'
import { track } from '../../../shared/platform/analytics'
import { tr } from '../../../shared/i18n/translate'
import { useT } from '../../../shared/i18n/I18n'
import { MAX_CARDS, MAX_DECKS, QUIZ_MIN_CARDS, buildQuiz, dueCards, generateCards, newCard, newId, parseDecks, review, type Card, type Deck, type Generated, type Grade, type Question } from '../core/cards'
import { parseNotes } from '../core/notes'

export const CARDS_KEY = 'ds-study-cards'
const readDecks = (): Deck[] => {
  try {
    return parseDecks(localStorage.getItem(CARDS_KEY))
  } catch {
    return []
  }
}

type View = { kind: 'list' } | { kind: 'create' } | { kind: 'deck'; id: string } | { kind: 'review'; id: string } | { kind: 'quiz'; id: string }

/** Cantidad de tarjetas para repasar ahora en un mazo (para el menú). */
export const dueCount = (decks: Deck[], now = Date.now()) => decks.reduce((n, d) => n + dueCards(d, now).length, 0)

export function Cards({ onStatus }: { onStatus?: (status: string) => void }) {
  const [decks, setDecks] = useState<Deck[]>(readDecks)
  const [view, setView] = useState<View>({ kind: 'list' })
  const [storageOk, setStorageOk] = useState(true)

  useEffect(() => {
    try {
      localStorage.setItem(CARDS_KEY, JSON.stringify(decks))
      setStorageOk(true)
    } catch {
      setStorageOk(false)
    }
    const due = dueCount(decks)
    onStatus?.(due ? tr('study.cardsDue', { n: due }) : '')
  }, [decks, onStatus])

  const deck = 'id' in view ? decks.find((d) => d.id === view.id) : undefined
  const update = (d: Deck) => setDecks((all) => all.map((x) => (x.id === d.id ? { ...d, updatedAt: Date.now() } : x)))
  const add = (title: string, cards: Card[]) => {
    const now = Date.now()
    const d: Deck = { id: newId(), title: title.trim() || tr('study.cardsUntitled'), cards: cards.slice(0, MAX_CARDS), createdAt: now, updatedAt: now }
    setDecks((all) => [d, ...all].slice(0, MAX_DECKS))
    setView({ kind: 'deck', id: d.id })
    track('cards_deck_created', { cards: d.cards.length })
  }

  return (
    <div className="card stack">
      <h3>{tr('study.cards')}</h3>
      {!storageOk && <Notice kind="error">{tr('study.noStorage')}</Notice>}
      {view.kind === 'list' && <DeckList decks={decks} onOpen={(id) => setView({ kind: 'deck', id })} onCreate={() => setView({ kind: 'create' })} onNew={(title) => add(title, [])} full={decks.length >= MAX_DECKS} />}
      {view.kind === 'create' && <CreateFromText onSave={add} onCancel={() => setView({ kind: 'list' })} />}
      {view.kind === 'deck' && deck && (
        <DeckView
          deck={deck}
          onChange={update}
          onDelete={() => (setDecks((all) => all.filter((d) => d.id !== deck.id)), setView({ kind: 'list' }))}
          onBack={() => setView({ kind: 'list' })}
          onReview={() => setView({ kind: 'review', id: deck.id })}
          onQuiz={() => setView({ kind: 'quiz', id: deck.id })}
        />
      )}
      {view.kind === 'review' && deck && <Review deck={deck} onChange={update} onBack={() => setView({ kind: 'deck', id: deck.id })} />}
      {view.kind === 'quiz' && deck && <Quiz deck={deck} onBack={() => setView({ kind: 'deck', id: deck.id })} />}
      <span className="faint">{tr('study.localOnly')}</span>
    </div>
  )
}

function DeckList({ decks, onOpen, onCreate, onNew, full }: { decks: Deck[]; onOpen: (id: string) => void; onCreate: () => void; onNew: (title: string) => void; full: boolean }) {
  const [title, setTitle] = useState('')
  const now = Date.now()
  return (
    <>
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
        <label className="field" style={{ flex: '1 1 220px' }}>
          <span className="sr-only">{tr('study.cardsDeckTitle')}</span>
          <input className="input" value={title} maxLength={120} placeholder={tr('study.cardsDeckTitlePh')} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <button type="button" className="btn btn-primary" disabled={full} onClick={() => (onNew(title), setTitle(''))}>
          <Icon name="plus" /> {tr('study.cardsNewDeck')}
        </button>
        <button type="button" className="btn btn-soft" disabled={full} onClick={onCreate}>
          <Icon name="text" /> {tr('study.cardsFromText')}
        </button>
      </div>
      {decks.length === 0 ? (
        <p className="faint">{tr('study.cardsEmpty')}</p>
      ) : (
        <ul className="cards-decks">
          {decks.map((d) => {
            const due = dueCards(d, now).length
            return (
              <li key={d.id}>
                <button type="button" className="tool-card" onClick={() => onOpen(d.id)}>
                  <b>{d.title}</b>
                  <small>
                    {tr('study.cardsCount', { n: d.cards.length })}
                    {due > 0 && <> · <span className="study-live">{tr('study.cardsDue', { n: due })}</span></>}
                  </small>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}

type Suggestion = Generated & { keep: boolean }

function CreateFromText({ onSave, onCancel }: { onSave: (title: string, cards: Card[]) => void; onCancel: () => void }) {
  const { toast } = useApp()
  const { lang } = useT()
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [suggested, setSuggested] = useState<Suggestion[] | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const notes = useMemo(() => {
    try {
      return parseNotes(localStorage.getItem('ds-notes')).filter((n) => n.text.trim())
    } catch {
      return []
    }
  }, [])

  const loadFile = async (file?: File) => {
    if (!file) return
    setLoading(true)
    try {
      if (kindOf(file) === 'pdf') {
        const doc = await openPdf(await file.arrayBuffer())
        try {
          setText((await extractPagesText(doc)).join('\n'))
        } finally {
          await closePdf(doc)
        }
      } else setText(await file.text())
      if (!title) setTitle(file.name.replace(/\.[^.]+$/, ''))
    } catch {
      toast(tr('study.cantRead'))
    } finally {
      setLoading(false)
    }
  }
  const suggest = () => {
    const cards = generateCards(text, lang, tr('study.cardsWhatIs'))
    setSuggested(cards.map((c) => ({ ...c, keep: true })))
    track('cards_suggested', { cards: cards.length })
  }
  const edit = (i: number, patch: Partial<Suggestion>) => setSuggested((s) => s && s.map((c, j) => (j === i ? { ...c, ...patch } : c)))
  const kept = (suggested ?? []).filter((c) => c.keep && c.front.trim() && c.back.trim())

  return (
    <div className="stack">
      <label className="field">
        <span>{tr('study.cardsDeckTitle')}</span>
        <input className="input" value={title} maxLength={120} placeholder={tr('study.cardsDeckTitlePh')} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label className="field">
        <span className="sr-only">{tr('study.cardsFromText')}</span>
        <textarea className="textarea" style={{ minHeight: 140 }} value={text} placeholder={tr('study.cardsTextPh')} onChange={(e) => (setText(e.target.value), setSuggested(null))} />
      </label>
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-soft btn-sm" disabled={loading} onClick={() => fileInput.current?.click()}>
          {loading ? <span className="spinner" /> : <Icon name="upload" />} {tr('study.cardsLoadFile')}
        </button>
        <input ref={fileInput} type="file" hidden accept="application/pdf,.pdf,text/plain,.txt,.md" onChange={(e) => { void loadFile(e.target.files?.[0]); e.target.value = '' }} />
        {notes.length > 0 && (
          <label className="field" style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <span className="faint">{tr('study.cardsUseNote')}</span>
            <select className="input" value="" onChange={(e) => { const n = notes.find((x) => x.id === e.target.value); if (n) (setText(n.text), setSuggested(null), !title && setTitle(n.title)) }}>
              <option value="">—</option>
              {notes.map((n) => (
                <option key={n.id} value={n.id}>{n.title || n.text.slice(0, 40)}</option>
              ))}
            </select>
          </label>
        )}
        <button type="button" className="btn btn-primary btn-sm" disabled={!text.trim()} onClick={suggest}>
          <Icon name="flash" /> {tr('study.cardsSuggest')}
        </button>
      </div>
      {suggested && suggested.length === 0 && <Notice kind="info">{tr('study.cardsNoneFound')}</Notice>}
      {suggested && suggested.length > 0 && (
        <>
          <b>{tr('study.cardsSuggested', { n: suggested.length })}</b>
          <ul className="cards-edit">
            {suggested.map((c, i) => (
              <li key={i} className={c.keep ? '' : 'is-off'}>
                <label className="row" style={{ gap: 6 }}>
                  <input type="checkbox" checked={c.keep} onChange={(e) => edit(i, { keep: e.target.checked })} />
                  <span className="sr-only">{tr('study.cardsKeep')}</span>
                </label>
                <input className="input" aria-label={tr('study.cardsFront')} value={c.front} onChange={(e) => edit(i, { front: e.target.value })} />
                <input className="input" aria-label={tr('study.cardsBack')} value={c.back} onChange={(e) => edit(i, { back: e.target.value })} />
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="row" style={{ justifyContent: 'flex-end', gap: 8 }}>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>{tr('study.cancel')}</button>
        <button type="button" className="btn btn-primary" disabled={!kept.length} onClick={() => onSave(title, kept.map((c) => newCard(c.front, c.back)))}>
          <Icon name="check" /> {tr('study.cardsSaveDeck')}
        </button>
      </div>
    </div>
  )
}

function DeckView({ deck, onChange, onDelete, onBack, onReview, onQuiz }: { deck: Deck; onChange: (d: Deck) => void; onDelete: () => void; onBack: () => void; onReview: () => void; onQuiz: () => void }) {
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const due = dueCards(deck).length
  const canQuiz = new Set(deck.cards.map((c) => c.back.trim())).size >= QUIZ_MIN_CARDS
  const addCard = () => {
    if (!front.trim() || !back.trim() || deck.cards.length >= MAX_CARDS) return
    onChange({ ...deck, cards: [...deck.cards, newCard(front, back)] })
    setFront('')
    setBack('')
  }
  return (
    <div className="stack">
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onBack}><Icon name="back" /> {tr('study.cardsMyDecks')}</button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onDelete}><Icon name="trash" /> {tr('study.cardsDeleteDeck')}</button>
      </div>
      <h4>{deck.title}</h4>
      <p className="faint">{tr('study.cardsCount', { n: deck.cards.length })}{due > 0 ? ` · ${tr('study.cardsDue', { n: due })}` : ''}</p>
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-primary" disabled={!due} onClick={onReview}><Icon name="reset" /> {tr('study.cardsReview')}</button>
        <button type="button" className="btn btn-soft" disabled={!canQuiz} onClick={onQuiz}><Icon name="check" /> {tr('study.cardsQuiz')}</button>
      </div>
      {!canQuiz && deck.cards.length > 0 && <small className="faint">{tr('study.cardsQuizNeeds', { n: QUIZ_MIN_CARDS })}</small>}
      <div className="cards-add">
        <input className="input" value={front} maxLength={500} placeholder={tr('study.cardsFront')} aria-label={tr('study.cardsFront')} onChange={(e) => setFront(e.target.value)} />
        <input className="input" value={back} maxLength={500} placeholder={tr('study.cardsBack')} aria-label={tr('study.cardsBack')} onChange={(e) => setBack(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addCard()} />
        <button type="button" className="btn btn-soft" disabled={!front.trim() || !back.trim()} onClick={addCard}><Icon name="plus" /> {tr('study.cardsAddCard')}</button>
      </div>
      <ul className="cards-list">
        {deck.cards.map((c) => (
          <li key={c.id}>
            <span><b>{c.front}</b><small>{c.back}</small></span>
            <button type="button" className="icon-btn" aria-label={tr('study.cardsDeleteCard')} onClick={() => onChange({ ...deck, cards: deck.cards.filter((x) => x.id !== c.id) })}>
              <Icon name="close" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Review({ deck, onChange, onBack }: { deck: Deck; onChange: (d: Deck) => void; onBack: () => void }) {
  // La sesión parte de las tarjetas pendientes al abrirla; «Otra vez» la vuelve a poner al final.
  const [queue, setQueue] = useState<string[]>(() => dueCards(deck).map((c) => c.id))
  const [shown, setShown] = useState(false)
  const card = deck.cards.find((c) => c.id === queue[0])
  const grade = (g: Grade) => {
    if (!card) return
    onChange({ ...deck, cards: deck.cards.map((c) => (c.id === card.id ? review(c, g) : c)) })
    setQueue((q) => (g === 'again' ? [...q.slice(1), card.id] : q.slice(1)))
    setShown(false)
    track('cards_reviewed', { grade: g })
  }
  return (
    <div className="stack">
      <button type="button" className="btn btn-ghost btn-sm" style={{ justifySelf: 'start' }} onClick={onBack}><Icon name="back" /> {deck.title}</button>
      {!card ? (
        <Notice kind="success">{tr('study.cardsDoneToday')}</Notice>
      ) : (
        <>
          <small className="faint" aria-live="polite">{tr('study.cardsLeft', { n: queue.length })}</small>
          <div className="flashcard" aria-live="polite">
            <p className="flashcard-front">{card.front}</p>
            {shown && <p className="flashcard-back">{card.back}</p>}
          </div>
          {!shown ? (
            <button type="button" className="btn btn-primary" onClick={() => setShown(true)}>{tr('study.cardsShowAnswer')}</button>
          ) : (
            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-outline" onClick={() => grade('again')}>{tr('study.cardsAgain')}</button>
              <button type="button" className="btn btn-primary" onClick={() => grade('good')}>{tr('study.cardsGood')}</button>
              <button type="button" className="btn btn-soft" onClick={() => grade('easy')}>{tr('study.cardsEasy')}</button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function Quiz({ deck, onBack }: { deck: Deck; onBack: () => void }) {
  const [round, setRound] = useState(0)
  // Una ronda nueva baraja otra vez; las tarjetas de la ronda no cambian mientras se responde.
  const questions: Question[] = useMemo(() => buildQuiz(deck), [deck.id, round])
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const q = questions[i]
  const restart = () => (setRound((r) => r + 1), setI(0), setPicked(null), setScore(0))
  const pick = (k: number) => {
    if (picked !== null || !q) return
    setPicked(k)
    if (k === q.answer) setScore((s) => s + 1)
  }
  const done = i >= questions.length
  useEffect(() => {
    if (done && questions.length) track('cards_quiz_done', { total: questions.length, correct: score })
  }, [done])
  return (
    <div className="stack">
      <button type="button" className="btn btn-ghost btn-sm" style={{ justifySelf: 'start' }} onClick={onBack}><Icon name="back" /> {deck.title}</button>
      {done ? (
        <>
          <Notice kind="success">{tr('study.cardsScore', { n: score, total: questions.length })}</Notice>
          <button type="button" className="btn btn-primary" onClick={restart}><Icon name="reset" /> {tr('study.cardsRetryQuiz')}</button>
        </>
      ) : (
        q && (
          <>
            <small className="faint">{tr('study.cardsQuestionOf', { n: i + 1, total: questions.length })}</small>
            <p className="flashcard-front">{q.card.front}</p>
            <div className="quiz-options" role="group" aria-label={q.card.front}>
              {q.options.map((o, k) => (
                <button
                  key={k}
                  type="button"
                  className={'btn btn-outline quiz-option' + (picked !== null && k === q.answer ? ' is-right' : picked === k ? ' is-wrong' : '')}
                  aria-pressed={picked === k}
                  disabled={picked !== null}
                  onClick={() => pick(k)}
                >
                  {o}
                </button>
              ))}
            </div>
            {picked !== null && (
              <>
                <p aria-live="polite">{picked === q.answer ? tr('study.cardsCorrect') : tr('study.cardsWrong', { answer: q.options[q.answer] })}</p>
                <button type="button" className="btn btn-primary" onClick={() => (setI((n) => n + 1), setPicked(null))}>{tr('study.cardsNext')}</button>
              </>
            )}
          </>
        )
      )}
    </div>
  )
}
