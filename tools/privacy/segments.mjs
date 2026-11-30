// La política de privacidad se escribe a mano en español (site/privacidad.html) y se traduce por
// fragmentos: cada texto visible, en orden, con sus etiquetas en línea (strong, em, code, a).
// tools/privacy/<idioma>.mjs trae la misma lista traducida.
import { createHash } from 'node:crypto'

/** Íconos, el enlace "Volver", el índice y las etiquetas de bloque separan los fragmentos; las de línea, no. */
const SPLIT = /(<!-- langs:start -->[\s\S]*?<!-- langs:end -->|<svg[\s\S]*?<\/svg>|<a class="pv-back"[\s\S]*?<\/a>|<nav class="pv-toc"[\s\S]*?<\/nav>|<(?!\/?(?:strong|em|code|a)\b)[^>]+>)/
const clean = (s) => s.replace(/\s+/g, ' ').trim()
/** Lo que no se traduce: la marca, el correo y la fecha (que se formatea en cada idioma). */
const isFixed = (s) => {
  const text = clean(s.split(/<[^>]*>/).join(''))
  return !/\p{L}/u.test(text) || text === 'DocuSmart' || /^[\w.]+@[\w.]+$/.test(text) || text.startsWith('Última actualización: ')
}

/** Recorre el cuerpo (hasta el pie) y reemplaza cada fragmento por lo que devuelva `fn`. */
export function mapSegments(html, fn) {
  const start = html.indexOf('<body>')
  const end = html.indexOf('<!-- footer:start -->')
  const body = html
    .slice(start, end)
    .split(SPLIT)
    .map((t, i) => {
      const s = clean(t)
      if (i % 2 || !s || isFixed(s)) return t
      return `${/^\s*/.exec(t)[0]}${fn(s)}${/\s*$/.exec(t)[0]}`
    })
    .join('')
  return html.slice(0, start) + body + html.slice(end)
}

const pick = (html, rx) => rx.exec(html)[1]
/** Los textos que hay que traducir, en orden: cabecera, índice, botón de subir y el cuerpo. */
export function sourceSegments(html) {
  const list = [
    pick(html, /<title>(.*?)<\/title>/),
    pick(html, /<meta name="description" content="(.*?)">/),
    pick(html, /class="pv-toc" aria-label="(.*?)"/),
    pick(html, /class="pv-toc-title">(.*?)</),
    pick(html, /class="pv-top" aria-label="(.*?)"/),
  ]
  mapSegments(html, (s) => {
    list.push(s)
    return s
  })
  return list
}
/** Huella del español: si cambia, las traducciones quedan pendientes de revisar. */
export const sourceHash = (html) => createHash('sha256').update(JSON.stringify(sourceSegments(html))).digest('hex').slice(0, 12)

const tagsOf = (s) => (s.match(/<[^>]+>/g) ?? []).sort().join('|')
const codesOf = (s) => (s.match(/<code>.*?<\/code>/g) ?? []).sort().join('|')
/** Problemas de una traducción frente al español (vacío si está bien). */
export function checkTranslation(source, segments) {
  if (!Array.isArray(segments) || segments.length !== source.length) return [`tiene ${segments?.length} fragmentos (en español, ${source.length})`]
  return source.flatMap((s, i) => {
    const t = segments[i]
    if (!t?.trim()) return [`fragmento ${i}: vacío`]
    if (tagsOf(t) !== tagsOf(s)) return [`fragmento ${i}: etiquetas o enlaces distintos`]
    if (codesOf(t) !== codesOf(s)) return [`fragmento ${i}: cambió un <code>`]
    if (/^\d+\. /.test(s) && t.split('. ')[0] !== s.split('. ')[0]) return [`fragmento ${i}: falta el número del título`]
    return []
  })
}
