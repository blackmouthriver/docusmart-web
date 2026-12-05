// Lectura de los correos de «Enviar esta pregunta» (W-151.13). Funciones puras: las usa inbox.mjs y
// las prueba tests/unit/ml/assistant-inbox.test.ts.
//
// Los correos llegan con el formato de src/features/assistant/core/sendQuestion.ts:
//   <intro>
//
//   “<la pregunta>”
//
//   — <ruta de la página>

/** Separa un archivo .mbox (exportación de Gmail con Google Takeout) en mensajes; un .eml es uno solo. */
export function splitMessages(text) {
  const src = text.replace(/\r\n/g, '\n')
  if (!/^From \S+.*$/m.test(src.split('\n', 1)[0])) return [src]
  return src.split(/^From \S+.*\n/m).filter((m) => m.trim())
}

/** Encabezados (sin plegar) y cuerpo de un mensaje. */
function headersAndBody(raw) {
  const at = raw.search(/\n\n/)
  const head = (at < 0 ? raw : raw.slice(0, at)).replace(/\n[ \t]+/g, ' ')
  const body = at < 0 ? '' : raw.slice(at + 2)
  const headers = {}
  for (const line of head.split('\n')) {
    const m = /^([\w-]+):\s*(.*)$/.exec(line)
    if (m) headers[m[1].toLowerCase()] = m[2]
  }
  return { headers, body }
}

const bytesToText = (bytes, charset) => {
  try {
    return new TextDecoder(charset || 'utf-8').decode(bytes)
  } catch {
    return new TextDecoder('utf-8').decode(bytes)
  }
}

/** quoted-printable o base64 → texto. */
function decodeBody(body, encoding, charset) {
  const enc = (encoding || '').toLowerCase()
  if (enc === 'base64') return bytesToText(Buffer.from(body.replace(/\s+/g, ''), 'base64'), charset)
  if (enc === 'quoted-printable') {
    const soft = body.replace(/=\n/g, '')
    const bytes = []
    for (let i = 0; i < soft.length; i++) {
      const hex = soft[i] === '=' && /^[0-9A-Fa-f]{2}$/.test(soft.slice(i + 1, i + 3)) ? soft.slice(i + 1, i + 3) : null
      if (hex) {
        bytes.push(parseInt(hex, 16))
        i += 2
      } else bytes.push(...Buffer.from(soft[i], 'utf8'))
    }
    return bytesToText(Uint8Array.from(bytes), charset)
  }
  return body
}

/** Asunto con palabras codificadas (=?utf-8?B?…?= o =?utf-8?Q?…?=) → texto. */
export function decodeHeader(value = '') {
  return value
    .replace(/\?=\s+=\?/g, '?==?')
    .replace(/=\?([^?]+)\?([BbQq])\?([^?]*)\?=/g, (_, charset, kind, data) =>
      kind.toUpperCase() === 'B' ? bytesToText(Buffer.from(data, 'base64'), charset) : decodeBody(data.replace(/_/g, ' '), 'quoted-printable', charset),
    )
}

const charsetOf = (type = '') => /charset="?([^";\s]+)"?/i.exec(type)?.[1]

/** Asunto y texto plano de un mensaje (en uno de varias partes, la primera parte text/plain). */
export function parseMessage(raw) {
  const { headers, body } = headersAndBody(raw.replace(/\r\n/g, '\n'))
  const subject = decodeHeader(headers.subject)
  const type = headers['content-type'] || 'text/plain'
  const boundary = /boundary="?([^";]+)"?/i.exec(type)?.[1]
  if (/^multipart\//i.test(type) && boundary) {
    for (const part of body.split(`--${boundary}`)) {
      const p = parseMessage(part.replace(/^\n/, ''))
      if (p.text) return { subject, text: p.text }
    }
    return { subject, text: '' }
  }
  if (!/^text\/plain/i.test(type)) return { subject, text: '' }
  return { subject, text: decodeBody(body, headers['content-transfer-encoding'], charsetOf(type)) }
}

/** La pregunta (entre “ ”) y la página (la línea «— /ruta») del cuerpo; null si no es uno de estos correos. */
export function extractQuestion(text) {
  const q = /“([^”]{1,600})”/.exec(text)
  if (!q) return null
  const page = /^—\s*(\/\S*)\s*$/m.exec(text)?.[1] ?? ''
  return { question: q[1].trim().replace(/\s+/g, ' '), page }
}

/**
 * Quita lo que puede identificar a alguien: correos, enlaces y números largos (teléfonos, cédulas,
 * cuentas). Devuelve el texto limpio y qué se quitó, para revisarlo con más cuidado.
 */
export function scrub(text) {
  const removed = []
  const sub = (re, label) => (s) =>
    s.replace(re, () => {
      removed.push(label)
      return `[${label}]`
    })
  const out = [
    sub(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, 'correo'),
    sub(/\b(https?:\/\/|www\.)\S+/gi, 'enlace'),
    sub(/\+?\d[\d\s.-]{5,}\d/g, 'número'),
  ].reduce((s, f) => f(s), text)
  return { text: out, removed: [...new Set(removed)] }
}

/** Idioma: por el asunto (cada idioma tiene el suyo) y, si no, por la ruta (/en/…); si no, español. */
export function langFor(subject, page, subjects) {
  const s = (subject || '').trim().toLowerCase()
  for (const [lang, subj] of Object.entries(subjects)) if (subj && s.includes(subj.trim().toLowerCase())) return lang
  const m = /^\/([a-z]{2})(\/|$)/.exec(page || '')
  return m && subjects[m[1]] !== undefined ? m[1] : 'es'
}

/** Minúsculas, sin tildes ni signos: para juntar preguntas repetidas. */
export const sameKey = (text) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()

/**
 * Preguntas de varios archivos, limpias y sin repetir (por idioma), con cuántas veces llegaron.
 * `files`: textos de .eml, .mbox o .txt. `subjects`: asunto de cada idioma (ui.sendSubject).
 */
export function collect(files, subjects) {
  const byKey = new Map()
  for (const file of files) {
    for (const raw of splitMessages(file)) {
      const msg = parseMessage(raw)
      const found = extractQuestion(msg.text || raw)
      if (!found) continue
      const lang = langFor(msg.subject, found.page, subjects)
      const clean = scrub(found.question)
      const key = `${lang}\n${sameKey(clean.text)}`
      const prev = byKey.get(key)
      if (prev) {
        prev.count++
        if (found.page && !prev.pages.includes(found.page)) prev.pages.push(found.page)
        prev.removed = [...new Set([...prev.removed, ...clean.removed])]
      } else byKey.set(key, { lang, question: clean.text, pages: found.page ? [found.page] : [], count: 1, removed: clean.removed })
    }
  }
  return [...byKey.values()].sort((a, b) => a.lang.localeCompare(b.lang) || b.count - a.count)
}
