/**
 * Citas para trabajos (W-134): referencias en APA 7 e IEEE de un libro, un artículo o una página web.
 * No se guardan ni se envían: la lista dura mientras la página está abierta.
 */
import { Fragment, useMemo, useState } from 'react'
import { useApp } from '../../../app/state'
import { Icon } from '../../../shared/ui/Icon'
import { Segmented } from '../../../shared/ui/ui'
import { download } from '../../../shared/files/files'
import { track } from '../../../shared/platform/analytics'
import { tr } from '../../../shared/i18n/translate'
import { apa, apaList, ieee, ieeeList, isComplete, parseAuthors, type Formatted, type Source, type SourceType } from '../core/citations'

/** La cita con su cursiva, sin insertar HTML: solo hay <i>…</i> y entidades escapadas. */
function Cite({ c }: { c: Formatted }) {
  const unescape = (s: string) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  return (
    <>
      {c.html.split(/(<i>[^<]*<\/i>)/).map((part, i) => {
        const m = /^<i>([^<]*)<\/i>$/.exec(part)
        return <Fragment key={i}>{m ? <i>{unescape(m[1])}</i> : unescape(part)}</Fragment>
      })}
    </>
  )
}

/** Copia con formato (cursiva) donde el navegador lo permite; si no, solo el texto. */
async function copyFormatted(items: Formatted[]): Promise<void> {
  const text = items.map((c) => c.text).join('\n')
  const html = items.map((c) => `<p>${c.html}</p>`).join('')
  try {
    if (typeof ClipboardItem !== 'undefined' && navigator.clipboard.write) {
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': new Blob([text], { type: 'text/plain' }), 'text/html': new Blob([html], { type: 'text/html' }) })])
      return
    }
  } catch {
    /* sin permiso para HTML: se copia el texto */
  }
  await navigator.clipboard.writeText(text)
}

const today = () => new Date().toISOString().slice(0, 10)

export function Citations() {
  const { toast } = useApp()
  const [type, setType] = useState<SourceType>('book')
  const [authors, setAuthors] = useState('')
  const [f, setF] = useState({ year: '', title: '', publisher: '', journal: '', volume: '', issue: '', pages: '', doi: '', url: '', accessed: today() })
  const [list, setList] = useState<Source[]>([])
  const [style, setStyle] = useState<'apa' | 'ieee'>('apa')
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }))

  const labels = { and: tr('study.citeAnd'), noDate: tr('study.citeNoDate') }
  const source: Source = useMemo(() => ({ type, authors: parseAuthors(authors), ...f }), [type, authors, f])
  const ready = isComplete(source)
  const current = ready ? { apa: apa(source, labels), ieee: ieee(source, list.length + 1) } : null
  const listed = style === 'apa' ? apaList(list, labels) : ieeeList(list)

  const copy = (items: Formatted[]) =>
    void copyFormatted(items)
      .then(() => toast(tr('study.citeCopied')))
      .catch(() => toast(tr('study.cantRead')))
  const add = () => {
    if (!ready) return
    setList((l) => [...l, source])
    setAuthors('')
    setF((x) => ({ ...x, year: '', title: '', publisher: '', journal: '', volume: '', issue: '', pages: '', doi: '', url: '' }))
    track('citation_added', { type })
  }
  const field = (k: keyof typeof f, label: string, props: { placeholder?: string; type?: string; inputMode?: 'numeric' } = {}) => (
    <label className="field">
      <span>{label}</span>
      <input className="input" value={f[k]} onChange={set(k)} {...props} />
    </label>
  )

  return (
    <div className="card stack">
      <h3>{tr('study.cite')}</h3>
      <div className="field">
        <span aria-hidden="true">{tr('study.citeType')}</span>
        <Segmented label={tr('study.citeType')} value={type} onChange={setType} options={[{ value: 'book', label: tr('study.citeBook') }, { value: 'article', label: tr('study.citeArticle') }, { value: 'web', label: tr('study.citeWeb') }]} />
      </div>
      <label className="field">
        <span>{tr('study.citeAuthors')}</span>
        <textarea className="textarea" style={{ minHeight: 64 }} value={authors} placeholder={tr('study.citeAuthorsPh')} onChange={(e) => setAuthors(e.target.value)} />
      </label>
      <div className="cite-grid">
        {field('title', tr('study.citeTitle'))}
        {field('year', tr('study.citeYear'), { inputMode: 'numeric', placeholder: '2026' })}
        {type === 'book' && field('publisher', tr('study.citePublisher'))}
        {type === 'web' && field('publisher', tr('study.citeSite'))}
        {type === 'article' && (
          <>
            {field('journal', tr('study.citeJournal'))}
            {field('volume', tr('study.citeVolume'), { inputMode: 'numeric' })}
            {field('issue', tr('study.citeIssue'), { inputMode: 'numeric' })}
            {field('pages', tr('study.citePages'), { placeholder: '45-60' })}
            {field('doi', 'DOI', { placeholder: '10.1234/…' })}
          </>
        )}
        {field('url', tr('study.citeUrl'), { type: 'url', placeholder: 'https://' })}
        {type === 'web' && field('accessed', tr('study.citeAccessed'), { type: 'date' })}
      </div>
      {!current ? (
        <small className="faint">{tr('study.citeNeeds')}</small>
      ) : (
        <div className="cite-out" aria-live="polite">
          {(['apa', 'ieee'] as const).map((s) => (
            <div key={s} className="cite-row">
              <b>{s === 'apa' ? 'APA 7' : 'IEEE'}</b>
              <p><Cite c={current[s]} /></p>
              <button type="button" className="btn btn-soft btn-sm" onClick={() => copy([current[s]])}><Icon name="copy" /> {tr('study.citeCopy')}</button>
            </div>
          ))}
          <button type="button" className="btn btn-primary" style={{ justifySelf: 'start' }} onClick={add}><Icon name="plus" /> {tr('study.citeAdd')}</button>
        </div>
      )}
      {list.length > 0 && (
        <section className="cite-list" aria-label={tr('study.citeList', { n: list.length })}>
          <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <b>{tr('study.citeList', { n: list.length })}</b>
            <Segmented label={tr('study.citeList', { n: list.length })} value={style} onChange={setStyle} options={[{ value: 'apa', label: 'APA 7' }, { value: 'ieee', label: 'IEEE' }]} />
          </div>
          <ol className={style === 'ieee' ? 'cite-ieee' : ''}>
            {listed.map((c, i) => (
              <li key={i}><Cite c={c} /></li>
            ))}
          </ol>
          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-soft btn-sm" onClick={() => copy(listed)}><Icon name="copy" /> {tr('study.citeCopyList')}</button>
            <button type="button" className="btn btn-soft btn-sm" onClick={() => download(new Blob([listed.map((c) => c.text).join('\n\n') + '\n'], { type: 'text/plain' }), `${tr('study.citeFile')}-${style}.txt`, 'text/plain')}>
              <Icon name="download" /> {tr('study.citeDownload')}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setList([])}><Icon name="trash" /> {tr('study.citeClear')}</button>
          </div>
          <small className="faint">{tr('study.citeNotSaved')}</small>
        </section>
      )}
    </div>
  )
}
