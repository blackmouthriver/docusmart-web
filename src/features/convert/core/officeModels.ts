/**
 * Excel al modelo de officePdf.ts (read-excel-file entrega las filas de cada hoja) y lectura del
 * tamaño de imágenes PNG/JPEG (también para Word, en docxRead.ts).
 */
import type { OBlock } from './officePdf'
import { tr } from '../../../shared/i18n/translate'

/** Ancho y alto en pixeles de un PNG o JPEG (lee el encabezado). */
export function imageSize(b: Uint8Array): { width: number; height: number; type: 'png' | 'jpg' } | null {
  if (b[0] === 0x89 && b[1] === 0x50 && b.length >= 24) {
    const v = new DataView(b.buffer, b.byteOffset)
    return { width: v.getUint32(16), height: v.getUint32(20), type: 'png' }
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null
      const marker = b[i + 1]
      const len = (b[i + 2] << 8) | b[i + 3]
      // SOF0..SOF15 (menos DHT/JPG/DAC) traen el tamaño.
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { height: (b[i + 5] << 8) | b[i + 6], width: (b[i + 7] << 8) | b[i + 8], type: 'jpg' }
      }
      i += 2 + len
    }
  }
  return null
}

/* ───────────── Excel ───────────── */

/**
 * Una hoja: sus valores y, si se conocen (xlsxRead.ts), el formato de número de cada celda y si
 * está oculta.
 */
export type SheetData = { sheet: string; data: unknown[][]; formats?: (string | undefined)[][]; hidden?: boolean }

/**
 * Las partes de un formato de número de Excel, en una sola pasada: lo de afuera (`bare`), los
 * textos entre comillas o escapados con "\" (`quoted`) y lo que va entre corchetes (`brackets`).
 */
export function formatParts(code: string): { bare: string; quoted: string[]; brackets: string[] } {
  let bare = ''
  const quoted: string[] = []
  const brackets: string[] = []
  let i = 0
  while (i < code.length) {
    const ch = code[i]
    if (ch === '\\' && i + 1 < code.length) {
      quoted.push(code[i + 1])
      i += 2
    } else if (ch === '"' || ch === '[') {
      const close = code.indexOf(ch === '"' ? '"' : ']', i + 1)
      const end = close < 0 ? code.length : close
      ;(ch === '"' ? quoted : brackets).push(code.slice(i + 1, end))
      i = end + 1
    } else {
      bare += ch
      i++
    }
  }
  return { bare, quoted, brackets }
}

/** Decimales de un formato: los "0" se muestran siempre y los "#" solo si hacen falta ("0.00" → 2 y 2; "0.##" → 0 y 2). null si no los fija. */
function decimalsOf(fmt: string): { min: number; max: number } | null {
  const section = formatParts(fmt.split(';')[0]).bare
  if (!/[0#]/.test(section)) return null
  const m = /\.([0#]+)/.exec(section)
  return m ? { min: m[1].replace(/#/g, '').length, max: m[1].length } : { min: 0, max: 0 }
}

/** Monedas que se reconocen dentro de un formato. */
const MONEY_IN_FORMAT = /[$€£¥￥₩₽₹円元원]|руб|\b(?:EUR|GBP|JPY|CNY|KRW|RUB)\b/

/** Símbolo de moneda de un formato ("$", "€", "[$US$-409]"…) y si va antes del número. */
function currencyOf(fmt: string): { symbol: string; before: boolean } | null {
  const section = fmt.split(';')[0]
  const parts = formatParts(section)
  // "[$US$-409]": el símbolo va antes del guion.
  const bracket = parts.brackets.find((b) => b.startsWith('$'))
  const symbol = bracket?.slice(1).split('-')[0] || parts.quoted.find((q) => MONEY_IN_FORMAT.test(q))?.trim() || MONEY_IN_FORMAT.exec(parts.bare)?.[0]
  if (!symbol) return null
  const at = section.indexOf(bracket !== undefined ? `[${bracket}]` : symbol)
  const digit = section.search(/[0#]/)
  return { symbol, before: digit < 0 || at < digit }
}

/** En el PDF, los espacios especiales de miles ("1 234") se escriben como un espacio normal. */
const plainSpaces = (s: string) => s.replace(/[\u00a0\u202f]/g, ' ')
/** Idiomas que escriben el símbolo pegado al número ("$5.00", "12,000円"). */
const TIGHT_MONEY = /^(?:en|ja|ko|zh)\b/

/**
 * Valor de celda como texto, en la variante regional dada: números y fechas como se escriben ahí y, si
 * se conoce el formato de Excel, porcentaje, moneda y decimales (W-146.7).
 */
export function cellText(v: unknown, fmt?: string, locale = 'es-CO'): string {
  if (v === null || v === undefined) return ''
  if (typeof v === 'number') {
    const write = (n: number, opts: Intl.NumberFormatOptions) => plainSpaces(n.toLocaleString(locale, { useGrouping: true, ...opts }))
    if (!fmt) return write(v, { maximumFractionDigits: 2 })
    const dec = decimalsOf(fmt)
    const opts = dec === null ? { maximumFractionDigits: 2 } : { minimumFractionDigits: dec.min, maximumFractionDigits: dec.max }
    const section = formatParts(fmt.split(';')[0]).bare
    // En español el porcentaje va separado, como en el resto de la web; en los demás, como en cada idioma.
    if (section.includes('%')) return locale.startsWith('es') ? `${write(v * 100, opts)} %` : write(v, { ...opts, style: 'percent' })
    const money = currencyOf(fmt)
    const n = write(Math.abs(v), opts)
    const sign = v < 0 ? '-' : ''
    if (money) {
      const gap = TIGHT_MONEY.test(locale) && !/[A-Za-zа-я]$/.test(money.symbol) ? '' : ' '
      return money.before ? `${sign}${money.symbol}${gap}${n}` : `${sign}${n}${gap}${money.symbol}`
    }
    return sign + n
  }
  if (typeof v === 'boolean') return tr(v ? 'conv.yes' : 'conv.no')
  if (v instanceof Date) return plainSpaces(v.toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }))
  return String(v)
}

/** Letra de una columna de Excel: 0 → A, 26 → AA. */
export function columnLetter(n: number): string {
  let s = ''
  for (let i = n + 1; i > 0; i = Math.floor((i - 1) / 26)) s = String.fromCharCode(65 + ((i - 1) % 26)) + s
  return s
}

/**
 * Agrupa las columnas para que cada grupo quepa a lo ancho (`maxChars`, en caracteres): cada
 * columna ocupa su palabra más larga más 2 de margen. Así no se parten palabras: lo que no cabe
 * sigue en otra página, como al imprimir en Excel.
 */
export function columnGroups(rows: string[][], cols: number, maxChars: number): Array<[number, number]> {
  const need = Array.from({ length: cols }, (_, c) => Math.max(3, ...rows.map((r) => Math.max(0, ...(r[c] ?? '').split(/\s+/).map((w) => w.length)))) + 2)
  const groups: Array<[number, number]> = []
  let start = 0
  let used = 0
  need.forEach((w, c) => {
    if (c > start && used + w > maxChars) {
      groups.push([start, c])
      start = c
      used = 0
    }
    used += w
  })
  groups.push([start, cols])
  return groups
}

/**
 * Una tabla por hoja (sin filas y columnas vacías al final), con un salto de página entre hojas.
 * Las hojas ocultas no se imprimen, como en Excel, y una hoja muy ancha sigue en otra página con
 * las columnas que no caben (W-146.7).
 */
export function fromSheets(all: SheetData[], maxChars = Infinity, locale?: string): { blocks: OBlock[]; maxColumns: number } {
  const blocks: OBlock[] = []
  let maxColumns = 0
  const sheets = all.filter((s) => !s.hidden)
  sheets.forEach((s) => {
    const rows = s.data.map((r, ri) => r.map((v, ci) => cellText(v, s.formats?.[ri]?.[ci], locale)))
    while (rows.length && rows[rows.length - 1].every((c) => !c)) rows.pop()
    const cols = Math.max(0, ...rows.map((r) => r.reduce((last, c, j) => (c ? j + 1 : last), 0)))
    if (!rows.length || !cols) return
    maxColumns = Math.max(maxColumns, cols)
    const groups = columnGroups(rows, cols, maxChars)
    for (const [from, to] of groups) {
      if (blocks.length) blocks.push({ kind: 'pagebreak' })
      const range = groups.length > 1 ? `${columnLetter(from)}–${columnLetter(to - 1)}` : ''
      blocks.push({
        kind: 'table',
        title: [sheets.length > 1 ? s.sheet : '', range].filter(Boolean).join(' · ') || undefined,
        header: true,
        rows: rows.map((r, ri) =>
          Array.from({ length: to - from }, (_, k) => {
            const c = from + k
            return [{ kind: 'para' as const, runs: [{ text: r[c] ?? '', bold: ri === 0 }], align: typeof s.data[ri]?.[c] === 'number' ? ('right' as const) : ('left' as const) }]
          }),
        ),
      })
    }
  })
  return { blocks, maxColumns }
}
