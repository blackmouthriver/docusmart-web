/**
 * Clasificador del asistente (capa 3, W-151.12): el modelo lineal que entrena ml/assistant/train.py
 * (n-gramas de caracteres y de palabras con TF-IDF + regresión logística), calculado aquí igual que
 * en scikit-learn. Lee public/assistant/model/<idioma>.json, sin enviar nada a ningún servidor.
 *
 * La prueba tests/unit/features/assistant/classifier.test.ts comprueba que da los mismos resultados
 * que Python con las preguntas de la evaluación.
 */

type Terms = { analyzer: 'char' | 'char_wb' | 'word'; ngram: [number, number]; terms: Array<[term: string, idf: number, weights: number[]]> }

/** El modelo tal como lo publica train.py --export. */
export type ModelJson = {
  v: 1
  lang: string
  classes: string[]
  scale: number
  bias: number[]
  rule: Rule
  chars: Terms
  words: Terms
}

/**
 * Cuándo responde cada capa (ver combine). Ventajas: cuántas veces más probable es la primera intención
 * que la segunda. ask: probabilidad que deben sumar las dos primeras para preguntar «¿Te refieres a…?»
 * en vez de no responder (ver clarify).
 */
export type Rule = { hi: number; lo: number; dis: number; ask?: number }

type Vectorizer = { analyzer: Terms['analyzer']; ngram: [number, number]; index: Map<string, number>; idf: Float64Array; weights: number[][] }

export type Model = { lang: string; classes: string[]; known: ReadonlySet<string>; scale: number; bias: number[]; rule: Rule; chars: Vectorizer; words: Vectorizer }

export function loadModel(json: ModelJson): Model {
  const vectorizer = (t: Terms): Vectorizer => ({
    analyzer: t.analyzer,
    ngram: t.ngram,
    index: new Map(t.terms.map(([term], i) => [term, i])),
    idf: Float64Array.from(t.terms, ([, idf]) => idf),
    weights: t.terms.map(([, , w]) => w),
  })
  return { lang: json.lang, classes: json.classes, known: new Set(json.classes), scale: json.scale, bias: json.bias, rule: json.rule, chars: vectorizer(json.chars), words: vectorizer(json.words) }
}

/** Igual que normalize() de train.py: sin tildes latinas, en minúsculas, solo letras y números separados por un espacio. */
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+|_/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .join(' ')
}

/** n-gramas como los analizadores de scikit-learn (por puntos de código, no por unidades UTF-16). */
export function ngrams(text: string, analyzer: Terms['analyzer'], [min, max]: [number, number]): string[] {
  const out: string[] = []
  if (analyzer === 'word') {
    const words = text ? text.split(' ') : []
    for (let n = min; n <= max; n++) for (let i = 0; i + n <= words.length; i++) out.push(words.slice(i, i + n).join(' '))
    return out
  }
  if (analyzer === 'char') {
    const chars = Array.from(text)
    for (let n = min; n <= max; n++) for (let i = 0; i + n <= chars.length; i++) out.push(chars.slice(i, i + n).join(''))
    return out
  }
  // char_wb: n-gramas dentro de cada palabra rodeada de espacios; si la palabra es más corta que n, va entera una vez.
  for (const word of text ? text.split(' ') : []) {
    const w = Array.from(` ${word} `)
    for (let n = min; n <= max; n++) {
      let offset = 0
      out.push(w.slice(offset, offset + n).join(''))
      while (offset + n < w.length) {
        offset++
        out.push(w.slice(offset, offset + n).join(''))
      }
      if (offset === 0) break
    }
  }
  return out
}

/** Suma al vector de logits la parte de un vectorizador (TF sublineal × IDF, normalizado L2). */
function addFeatures(v: Vectorizer, text: string, logits: Float64Array, scale: number): void {
  const counts = new Map<number, number>()
  for (const g of ngrams(text, v.analyzer, v.ngram)) {
    const i = v.index.get(g)
    if (i !== undefined) counts.set(i, (counts.get(i) ?? 0) + 1)
  }
  let norm = 0
  const values: Array<[number, number]> = []
  for (const [i, c] of counts) {
    const x = (1 + Math.log(c)) * v.idf[i]
    values.push([i, x])
    norm += x * x
  }
  if (!norm) return
  norm = Math.sqrt(norm)
  for (const [i, x] of values) {
    const w = v.weights[i]
    for (let k = 0; k < w.length; k += 2) logits[w[k]] += (x / norm) * w[k + 1] * scale
  }
}

export type Classified = { intent: string; ratio: number; second: string; p1: number; p2: number }

/** Las dos intenciones más probables, sus probabilidades y la ventaja de la primera (cuántas veces más probable). */
export function classify(model: Model, query: string): Classified {
  const text = normalizeText(query)
  const logits = Float64Array.from(model.bias)
  addFeatures(model.chars, text, logits, model.scale)
  addFeatures(model.words, text, logits, model.scale)
  let a = 0
  let b = 1
  if (logits[b] > logits[a]) [a, b] = [b, a]
  for (let k = 2; k < logits.length; k++) {
    if (logits[k] > logits[a]) [a, b] = [k, a]
    else if (logits[k] > logits[b]) b = k
  }
  // Softmax: p(k) = e^(zk − za) / Σ e^(zj − za); así p(a) / p(b) = e^(za − zb).
  let sum = 0
  for (const z of logits) sum += Math.exp(z - logits[a])
  const p2 = Math.exp(logits[b] - logits[a]) / sum
  return { intent: model.classes[a], ratio: Math.exp(logits[a] - logits[b]), second: model.classes[b], p1: 1 / sum, p2 }
}

/** Intención del clasificador que corresponde a una entrada de la base (como to_intent de train.py). */
export function intentOf(entryId: string, classes: ReadonlySet<string>): string | undefined {
  const id = entryId.replace(/^(tool:[^:]+):faq\d+$/, '$1')
  if (id === 'hash') return 'tool:calcular-hash'
  if (classes.has(id)) return id
  return classes.has(`tool:${id}`) ? `tool:${id}` : undefined
}

export type Decision = { layer: 1; id: string } | { layer: 3; id: string } | null

/**
 * Las dos capas juntas (regla elegida en ml/assistant/README.md):
 *  1. la capa 3 muy segura (ventaja ≥ hi) responde;
 *  2. si no, la capa 1 segura responde, salvo que la capa 3 apunte a otra intención con ventaja ≥ dis
 *     (se contradicen: mejor no responder que equivocarse);
 *  3. si no, la capa 3 responde con ventaja ≥ lo.
 * null: no responde (el panel muestra sugerencias y «Enviar esta pregunta»).
 */
export function combine(layer1: { id?: string; confident: boolean }, layer3: { intent: string; ratio: number }, rule: Rule, classes: ReadonlySet<string>): Decision {
  if (layer3.ratio >= rule.hi) return { layer: 3, id: layer3.intent }
  if (layer1.confident && layer1.id) {
    if (intentOf(layer1.id, classes) !== layer3.intent && layer3.ratio >= rule.dis) return null
    return { layer: 1, id: layer1.id }
  }
  return layer3.ratio >= rule.lo ? { layer: 3, id: layer3.intent } : null
}

/** Probabilidad que deben sumar las dos primeras intenciones para preguntar (ml/assistant/README.md). */
export const ASK = 0.3

/**
 * Charla con Smarthy (saludos y preguntas sobre sí mismo, W-160.3): nunca se ofrecen en «¿Te refieres a…?».
 * Son frases cortas que la búsqueda ya reconoce cuando de verdad se dicen; como opción solo aparecían ante
 * preguntas ajenas («¿quién es el presidente…?» → «¿Quién eres?»).
 */
/** «Eso no es mi tema» (W-160.10): la respuesta a preguntas ajenas a DocuSmart. */
export const OFF_TOPIC = 'fuera-de-tema'

const SMALL_TALK: ReadonlySet<string> = new Set(['hola', 'gracias', 'adios', 'quien-eres', 'eres-ia', 'quien-te-creo', 'me-recuerdas', OFF_TOPIC])

/**
 * Cuando ninguna capa responde: hasta dos opciones para preguntar «¿Te refieres a…?» (la del buscador y
 * la del modelo), si el modelo reparte al menos `ask` de probabilidad entre sus dos primeras. Con las
 * preguntas de la evaluación pregunta en la mitad de los «no sé», la buena está entre las opciones 3 de
 * cada 4 veces y nunca pregunta ante algo fuera de tema. Devuelve ids de la base (o vacío).
 */
export function clarify(layer1Id: string | undefined, layer3: Classified, rule: Rule, classes: ReadonlySet<string>): string[] {
  if (layer3.p1 + layer3.p2 < (rule.ask ?? ASK)) return []
  const out: string[] = []
  const seen = new Set<string>()
  for (const id of [layer1Id, layer3.intent]) {
    if (!id || SMALL_TALK.has(id)) continue
    const intent = intentOf(id, classes) ?? id
    if (seen.has(intent)) continue
    seen.add(intent)
    out.push(id)
  }
  return out
}
