/**
 * Citas para trabajos (W-134): referencias en APA 7 y en IEEE a partir de los datos de un libro, un
 * artículo de revista o una página web. Lógica pura; no se guarda nada ni se consulta ningún servicio.
 *
 * APA 7 se adapta al idioma (el «&» entre autores y «s. f.» sin fecha vienen de `labels`); IEEE usa sus
 * abreviaturas en inglés (vol., no., pp., Accessed, Available), como pide el propio estilo.
 */

export type SourceType = 'book' | 'article' | 'web'
export type Author = { family: string; given: string }
export type Source = {
  type: SourceType
  authors: Author[]
  year: string
  title: string
  /** Libro: editorial. Web: nombre del sitio. */
  publisher?: string
  /** Artículo: revista, volumen, número y páginas («12-30»). */
  journal?: string
  volume?: string
  issue?: string
  pages?: string
  doi?: string
  url?: string
  /** Web: fecha de consulta (AAAA-MM-DD), para IEEE. */
  accessed?: string
}

/** Textos de APA que cambian con el idioma. */
export type ApaLabels = { and: string; noDate: string }
/** Una cita con su texto plano y con la cursiva marcada (para mostrar o copiar con formato). */
export type Formatted = { text: string; html: string }

const clean = (s?: string) => (s ?? '').replace(/\s+/g, ' ').trim()
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** «Apellido, Nombre» o «Nombre Apellido», una persona por línea. */
export function parseAuthors(text: string): Author[] {
  return text
    .split(/\n|;/)
    .map((l) => clean(l))
    .filter(Boolean)
    .map((l) => {
      if (l.includes(',')) {
        const [family, ...rest] = l.split(',')
        return { family: clean(family), given: clean(rest.join(' ')) }
      }
      const parts = l.split(' ')
      return parts.length === 1 ? { family: parts[0], given: '' } : { family: parts.at(-1)!, given: parts.slice(0, -1).join(' ') }
    })
}

/** Iniciales con punto: «Ana María» → «A. M.»; «Jean-Paul» → «J.-P.». */
export function initials(given: string): string {
  return clean(given)
    .split(' ')
    .filter(Boolean)
    .map((name) =>
      name
        .split('-')
        .map((p) => (p ? `${p[0].toUpperCase()}.` : ''))
        .join('-'),
    )
    .join(' ')
}

/** Termina en punto (sin duplicarlo si ya acaba en . ? o !). */
const dot = (s: string) => (/[.?!]$/.test(s) ? s : `${s}.`)
const doiUrl = (doi?: string) => {
  const d = clean(doi).replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').replace(/^doi:\s*/i, '')
  return d ? `https://doi.org/${d}` : ''
}

/* ───────────── APA 7 ───────────── */

function apaAuthors(authors: Author[], labels: ApaLabels): string {
  const names = authors.map((a) => (a.given ? `${a.family}, ${initials(a.given)}` : a.family))
  if (names.length <= 1) return names[0] ?? ''
  // Hasta 20 autores; con más, los 19 primeros, «…» y el último.
  const list = names.length > 20 ? [...names.slice(0, 19), '…', names.at(-1)!] : names
  if (list.length === 2) return `${list[0]}, ${labels.and} ${list[1]}`
  return `${list.slice(0, -1).join(', ')}, ${labels.and} ${list.at(-1)}`
}

export function apa(source: Source, labels: ApaLabels): Formatted {
  const s = { ...source, title: clean(source.title) }
  const year = clean(s.year) || labels.noDate
  const who = apaAuthors(s.authors, labels)
  const link = doiUrl(s.doi) || clean(s.url)
  const parts: Array<[string, string]> = [] // [texto, html]
  const push = (text: string, html = esc(text)) => parts.push([text, html])
  // Sin autor, el título ocupa su lugar.
  const titleItalic = s.type !== 'article'
  if (who) {
    push(`${dot(who)} (${year}).`)
    if (titleItalic) push(dot(s.title), `<i>${esc(s.title)}</i>${/[.?!]$/.test(s.title) ? '' : '.'}`)
    else push(dot(s.title))
  } else {
    if (titleItalic) push(dot(s.title), `<i>${esc(s.title)}</i>${/[.?!]$/.test(s.title) ? '' : '.'}`)
    else push(dot(s.title))
    push(`(${year}).`)
  }
  if (s.type === 'book' && clean(s.publisher)) push(dot(clean(s.publisher)))
  if (s.type === 'web' && clean(s.publisher)) push(dot(clean(s.publisher)))
  if (s.type === 'article' && clean(s.journal)) {
    const journal = clean(s.journal)
    const vol = clean(s.volume)
    const issue = clean(s.issue)
    const pages = clean(s.pages).replace(/-/g, '–')
    const tail = `${issue ? `(${issue})` : ''}${pages ? `, ${pages}` : ''}.`
    push(`${journal}${vol ? `, ${vol}` : ''}${tail}`, `<i>${esc(journal)}</i>${vol ? `, <i>${esc(vol)}</i>` : ''}${esc(tail)}`)
  }
  if (link) push(link)
  return { text: parts.map(([t]) => t).join(' '), html: parts.map(([, h]) => h).join(' ') }
}

/** Lista de referencias APA: en orden alfabético por el primer elemento (autor o título). */
export function apaList(sources: Source[], labels: ApaLabels): Formatted[] {
  return sources.map((s) => apa(s, labels)).sort((a, b) => a.text.localeCompare(b.text, undefined, { sensitivity: 'base' }))
}

/* ───────────── IEEE ───────────── */

const MONTHS = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.']

function ieeeAuthors(authors: Author[]): string {
  const names = authors.map((a) => (a.given ? `${initials(a.given)} ${a.family}` : a.family))
  if (names.length > 6) return `${names[0]} et al.`
  if (names.length <= 1) return names[0] ?? ''
  if (names.length === 2) return `${names[0]} and ${names[1]}`
  return `${names.slice(0, -1).join(', ')}, and ${names.at(-1)}`
}

const ieeeDate = (iso?: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(clean(iso))
  return m ? `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}` : ''
}

export function ieee(source: Source, n: number): Formatted {
  const s = { ...source, title: clean(source.title) }
  const who = ieeeAuthors(s.authors)
  const year = clean(s.year)
  const lead = `[${n}] ${who ? `${who}, ` : ''}`
  const plain: string[] = []
  const rich: string[] = []
  const add = (t: string, h = esc(t)) => (plain.push(t), rich.push(h))
  if (s.type === 'book') {
    add(`${lead}`, esc(lead))
    add(`${s.title}.`, `<i>${esc(s.title)}</i>.`)
    const pub = [clean(s.publisher), year].filter(Boolean).join(', ')
    if (pub) add(` ${pub}.`)
  } else if (s.type === 'article') {
    add(`${lead}“${s.title},” `)
    const journal = clean(s.journal)
    if (journal) add(`${journal}`, `<i>${esc(journal)}</i>`)
    const bits = [clean(s.volume) && `vol. ${clean(s.volume)}`, clean(s.issue) && `no. ${clean(s.issue)}`, clean(s.pages) && `pp. ${clean(s.pages).replace(/-/g, '–')}`, year].filter(Boolean)
    add(`${journal && bits.length ? ', ' : ''}${bits.join(', ')}`)
    const d = doiUrl(s.doi).replace('https://doi.org/', '')
    add(d ? `, doi: ${d}.` : '.')
  } else {
    add(`${lead}“${s.title},” `)
    const site = clean(s.publisher)
    if (site) add(`${site}. `, `<i>${esc(site)}</i>. `)
    const acc = ieeeDate(s.accessed)
    if (acc) add(`Accessed: ${acc}. `)
    const url = clean(s.url)
    add(url ? `[Online]. Available: ${url}` : year ? `${year}.` : '')
  }
  const text = plain.join('').replace(/\s+/g, ' ').trim()
  const html = rich.join('').replace(/\s+/g, ' ').trim()
  return { text, html }
}

/** Lista de referencias IEEE: en el orden en que se agregaron, numeradas desde 1. */
export const ieeeList = (sources: Source[]): Formatted[] => sources.map((s, i) => ieee(s, i + 1))

/** ¿Tiene lo mínimo para citar? (título y, en un artículo, la revista; en una web, la URL). */
export function isComplete(s: Source): boolean {
  if (!clean(s.title)) return false
  if (s.type === 'article') return !!clean(s.journal)
  if (s.type === 'web') return !!clean(s.url)
  return true
}
