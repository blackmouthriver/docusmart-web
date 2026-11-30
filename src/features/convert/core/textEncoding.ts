/**
 * Codificación de un archivo de texto (CSV). Además de UTF-8 y UTF-16 con marca, reconoce las que
 * usa Excel al guardar el «CSV delimitado» en cada idioma: Windows-1252 (Europa occidental),
 * Windows-1251 (ruso), Shift_JIS (japonés), EUC-KR (coreano), GB18030 y Big5 (chino).
 *
 * No hay una marca que diga cuál es: se prueba cada una y gana la que da el texto más creíble. El
 * idioma de la app solo desempata, porque algunos textos cortos son válidos en dos codificaciones.
 */
const CANDIDATES = ['windows-1252', 'windows-1251', 'shift_jis', 'euc-kr', 'gb18030', 'big5'] as const
export type LegacyEncoding = (typeof CANDIDATES)[number]

const HINTS: Record<string, readonly LegacyEncoding[]> = { ru: ['windows-1251'], ja: ['shift_jis'], ko: ['euc-kr'], zh: ['gb18030', 'big5'] }
/** Cuánto suma coincidir con el idioma de la app: desempata, no decide. */
const HINT_BONUS = 0.2
/** Con esta muestra basta para decidir y no se decodifica un archivo enorme seis veces. */
const SAMPLE = 64 * 1024

const WESTERN = /[à-öø-ÿÀ-ÖØ-ßœŒšŠžŽŸ¿¡«»–—‘’“”…€£¥°ºª·§©®™²³¹¼½¾±× ]/
const CYRILLIC = /[Ѐ-ӿ]/
const LATIN = /[A-Za-z]/
const KANA = /[ぁ-ヿㇰ-ㇿ]/
const HALF_KANA = /[｡-ﾟ]/
const HAN = /[㐀-鿿]/
const HANGUL = /[가-힣]/
const BAD = /[�-\u0080-\u009f]/
/** Puntuación y signos de ancho completo: aparecen en los textos asiáticos. */
const WIDE = /[　-〿！-｠￠-￦]/

/** Bytes iniciales de los caracteres frecuentes (los menos usados van después en las tablas). */
const COMMON_LEAD: Partial<Record<LegacyEncoding, readonly [number, number]>> = { shift_jis: [0x81, 0x97], 'euc-kr': [0xa1, 0xc8], gb18030: [0xb0, 0xd7], big5: [0xa4, 0xc6] }

/** Qué tan frecuentes son los caracteres según el byte con que empiezan (0 a 1). */
function commonShare(bytes: Uint8Array, [from, to]: readonly [number, number]): number {
  let total = 0
  let common = 0
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] < 0x81) continue
    total++
    if (bytes[i] >= from && bytes[i] <= to) common++
    i++
  }
  return total ? common / total : 0
}

/** De −1 a 1: qué tan creíble es el texto que sale con esa codificación. */
function plausibility(text: string, encoding: LegacyEncoding, bytes: Uint8Array): number {
  let points = 0
  let total = 0
  const chars = Array.from(text)
  chars.forEach((c, i) => {
    if (c.charCodeAt(0) < 0x80) return
    total++
    if (BAD.test(c)) points -= 2
    else if (encoding === 'windows-1252') {
      // Una tilde va suelta entre letras sin tilde: tres seguidas son otro alfabeto mal leído.
      const run = [chars[i - 1], chars[i + 1]].filter((x) => x && x.charCodeAt(0) >= 0x80 && !/[«»–—‘’“”… ]/.test(x)).length
      points += WESTERN.test(c) ? (run === 0 ? 1 : run === 1 ? 0.3 : -1) : -1
    } else if (encoding === 'windows-1251') {
      const mixed = [chars[i - 1], chars[i + 1]].some((x) => x && LATIN.test(x))
      points += CYRILLIC.test(c) ? (mixed ? -1 : 1) : /[«»–—„“”…№ €]/.test(c) ? 0.5 : -1
    } else if (encoding === 'shift_jis') points += KANA.test(c) ? 1.2 : HAN.test(c) || WIDE.test(c) ? 0.8 : HALF_KANA.test(c) ? -1 : -0.5
    else if (encoding === 'euc-kr') points += HANGUL.test(c) ? 1 : WIDE.test(c) ? 0.5 : -0.6
    else points += HAN.test(c) || WIDE.test(c) ? 1 : -0.6
  })
  if (!total) return -1
  const lead = COMMON_LEAD[encoding]
  // Casi todo el texto real son caracteres frecuentes; si no, es otra codificación.
  return points / total - (lead ? (1 - commonShare(bytes, lead)) * 1.2 : 0)
}

/** La codificación más probable de un texto que no es UTF-8. */
export function detectLegacyEncoding(bytes: Uint8Array, lang = ''): LegacyEncoding {
  const sample = bytes.subarray(0, SAMPLE)
  const hints = HINTS[lang.slice(0, 2)] ?? []
  let best: LegacyEncoding = 'windows-1252'
  let bestScore = -Infinity
  for (const encoding of CANDIDATES) {
    let text: string
    try {
      // `stream`: la muestra puede cortar un carácter de dos bytes por la mitad.
      text = new TextDecoder(encoding, { fatal: true }).decode(sample, { stream: sample.length < bytes.length })
    } catch {
      continue
    }
    const score = plausibility(text, encoding, sample) + (hints.includes(encoding) ? HINT_BONUS : 0)
    if (score > bestScore) {
      best = encoding
      bestScore = score
    }
  }
  return best
}

const stripBom = (s: string) => (s.charCodeAt(0) === 0xfeff ? s.slice(1) : s)

/** El texto en su codificación: UTF-16 con marca, UTF-8 o, si no es UTF-8 válido, la más probable. */
export function decodeText(bytes: Uint8Array, lang = ''): string {
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder('utf-16le').decode(bytes.subarray(2))
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder('utf-16be').decode(bytes.subarray(2))
  try {
    return stripBom(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
  } catch {
    return new TextDecoder(detectLegacyEncoding(bytes, lang)).decode(bytes)
  }
}
