// Exporta a JSON, para que train.py mida el clasificador con las mismas preguntas que la capa 1:
//   - la evaluación del asistente (W-151.1, tests/unit/features/assistant/eval), y
//   - qué responde la capa 1 (el buscador de src/features/assistant/core/engine.ts) a cada una de
//     esas preguntas y a las variantes apartadas para evaluar, para medir las dos capas juntas.
// No se guarda en el repositorio: train.py lo pide cada vez.
//
//   node ml/assistant/export-eval.mjs > evaluacion.json
import { readFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// El código de la app y los casos importan sin extensión ('./cases'), como en Vite.
registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context)
    } catch (err) {
      if (specifier.startsWith('.') && !/\.\w+$/.test(specifier)) return next(`${specifier}.ts`, context)
      throw err
    }
  },
})

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const evalDir = '../../tests/unit/features/assistant/eval/'
const { EVAL_ES, EVAL_EN, CONTROL_ES, CONTROL_EN, CONTROL_OTHER, CONTROL_ERRORES } = await import(`${evalDir}cases.ts`)
const { EVAL_OTHER } = await import(`${evalDir}cases-otros.ts`)
const { buildIndex, search } = await import('../../src/features/assistant/core/engine.ts')

const sets = { es: EVAL_ES, en: EVAL_EN, ...EVAL_OTHER, 'control-es': CONTROL_ES, 'control-en': CONTROL_EN }
for (const [lang, cases] of Object.entries(CONTROL_OTHER)) sets[`control-${lang}`] = cases
for (const [lang, cases] of Object.entries(CONTROL_ERRORES)) sets[`control-errores-${lang}`] = cases

const langOf = (set) => set.replace(/^(control-(errores-)?|variantes-)/, '')
const indexes = {}
const index = (lang) => (indexes[lang] ??= buildIndex(JSON.parse(readFileSync(join(root, 'public', 'assistant', `${lang}.json`), 'utf8'))))

// Variantes apartadas: aceptada solo su intención.
for (const lang of new Set(Object.keys(sets).map(langOf))) {
  const rows = readFileSync(join(root, 'ml', 'assistant', 'data', `${lang}.jsonl`), 'utf8').trim().split('\n').map((l) => JSON.parse(l))
  const held = rows.filter((r) => r.split === 'eval').map((r) => [r.text, [r.intent], 'variante'])
  if (held.length) sets[`variantes-${lang}`] = held
}

/** Primera respuesta de la capa 1 para cada pregunta: [id o null, ¿con confianza?]. */
const layer1 = {}
for (const [set, cases] of Object.entries(sets)) {
  layer1[set] = cases.map(([q]) => {
    const out = search(index(langOf(set)), q, { limit: 1 })
    return [out.results[0]?.entry.id ?? null, out.confident]
  })
}
process.stdout.write(JSON.stringify({ sets, layer1 }))
