// Exporta la evaluación del asistente (W-151.1, tests/unit/features/assistant/eval) a JSON para
// que train.py mida el clasificador con las mismas preguntas que la capa 1. No se guarda en el
// repositorio: train.py lo pide cada vez.
//
//   node ml/assistant/export-eval.mjs > evaluacion.json
import { registerHooks } from 'node:module'

// Los casos importan sin extensión ('./cases'), como en Vitest.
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

const base = '../../tests/unit/features/assistant/eval/'
const { EVAL_ES, EVAL_EN, CONTROL_ES, CONTROL_EN, CONTROL_OTHER, CONTROL_ERRORES } = await import(`${base}cases.ts`)
const { EVAL_OTHER } = await import(`${base}cases-otros.ts`)

const sets = { es: EVAL_ES, en: EVAL_EN, ...EVAL_OTHER, 'control-es': CONTROL_ES, 'control-en': CONTROL_EN }
for (const [lang, cases] of Object.entries(CONTROL_OTHER)) sets[`control-${lang}`] = cases
for (const [lang, cases] of Object.entries(CONTROL_ERRORES)) sets[`control-errores-${lang}`] = cases
process.stdout.write(JSON.stringify(sets))
