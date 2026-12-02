/**
 * Carga la base de conocimiento del asistente (W-70c): el JSON estático del idioma
 * (public/assistant/<idioma>.json), solo al abrir el chat, una vez por idioma.
 */
import { loadModel, type Model, type ModelJson } from '../core/classifier'
import { buildIndex, type Index, type Kb } from '../core/engine'
import { kbLangFor } from '../core/reply'

const cache = new Map<string, Promise<{ kb: Kb; index: Index }>>()

export function loadKb(lang: string): Promise<{ kb: Kb; index: Index }> {
  const kbLang = kbLangFor(lang)
  let p = cache.get(kbLang)
  if (!p) {
    p = fetch(`/assistant/${kbLang}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`assistant ${kbLang}: ${r.status}`)
        return r.json() as Promise<Kb>
      })
      .then((kb) => ({ kb, index: buildIndex(kb) }))
    // Si falla (sin conexión), se reintenta la próxima vez.
    p.catch(() => cache.delete(kbLang))
    cache.set(kbLang, p)
  }
  return p
}

const models = new Map<string, Promise<Model | null>>()

/**
 * Clasificador entrenado del idioma (W-151.12, public/assistant/model/<idioma>.json, unos 120 KB
 * comprimido): se pide al abrir el asistente, después de la base. Si no llega, el asistente sigue
 * con el buscador solo (null) y se reintenta la próxima vez.
 */
export function loadClassifier(lang: string): Promise<Model | null> {
  const kbLang = kbLangFor(lang)
  let p = models.get(kbLang)
  if (!p) {
    p = fetch(`/assistant/model/${kbLang}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`assistant model ${kbLang}: ${r.status}`)
        return r.json() as Promise<ModelJson>
      })
      .then(loadModel)
      .catch(() => {
        models.delete(kbLang)
        return null
      })
    models.set(kbLang, p)
  }
  return p
}
