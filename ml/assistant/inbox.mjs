// Revisión mensual de las preguntas de «Enviar esta pregunta» (W-151.13).
//
// Lee los correos que llegaron a soporte (exportados de Gmail como .eml, o todos juntos en un .mbox
// de Google Takeout, o pegados en un .txt), saca la pregunta y la página, quita correos, enlaces y
// números largos, junta las repetidas y anota qué responde hoy Smarthy a cada una. Escribe una
// hoja de revisión en ml/assistant/inbox/, carpeta que git ignora: el repositorio es público y las
// preguntas de los usuarios nunca se suben.
//
//   node ml/assistant/inbox.mjs <correos.mbox | carpeta | archivos .eml/.txt…> [--out archivo.md]
//
// Qué hacer con la hoja: docs/CHATBOT.md, «Revisión mensual».
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { collect } from './inbox-parse.mjs'

// El código de la app importa sin extensión ('./engine'), como en Vite.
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

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..', '..')
const { buildIndex } = await import('../../src/features/assistant/core/engine.ts')
const { reply } = await import('../../src/features/assistant/core/reply.ts')
const { loadModel } = await import('../../src/features/assistant/core/classifier.ts')

const args = process.argv.slice(2)
const outAt = args.indexOf('--out')
const out = outAt >= 0 ? args.splice(outAt, 2)[1] : join(here, 'inbox', `revision-${new Date().toISOString().slice(0, 7)}.md`)
if (!args.length) {
  console.error('Uso: node ml/assistant/inbox.mjs <correos.mbox | carpeta | archivos .eml/.txt…> [--out archivo.md]')
  process.exit(1)
}

const files = args.flatMap((p) => (statSync(p).isDirectory() ? readdirSync(p).filter((f) => /\.(eml|mbox|txt)$/i.test(f)).map((f) => join(p, f)) : [p]))
const json = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'))
const LANGS = readdirSync(join(root, 'public/assistant')).filter((f) => /^[a-z]{2}\.json$/.test(f)).map((f) => f.slice(0, 2))
const kbs = Object.fromEntries(LANGS.map((l) => [l, json(`public/assistant/${l}.json`)]))
const subjects = Object.fromEntries(LANGS.map((l) => [l, kbs[l].ui.sendSubject]))
const found = collect(files.map((f) => readFileSync(f, 'utf8')), subjects)

const indexes = {}
const models = {}
const answer = (lang, q) => {
  indexes[lang] ??= buildIndex(kbs[lang])
  models[lang] ??= existsSync(join(root, `public/assistant/model/${lang}.json`)) ? loadModel(json(`public/assistant/model/${lang}.json`)) : null
  const r = reply(indexes[lang], q, undefined, models[lang])
  if (r.kind === 'answer') return `${r.entry.id} (${r.source === 'model' ? 'modelo' : 'buscador'})`
  return r.clarify ? `¿Te refieres a…? ${r.suggestions.map((e) => e.id).join(' / ')}` : 'no supo'
}

const cell = (s) => String(s).replace(/[\\|]/g, '\\$&').replace(/\n/g, ' ')
const lines = [
  `# Preguntas de «Enviar esta pregunta» — revisión ${new Date().toISOString().slice(0, 10)}`,
  '',
  'Local: no se sube al repositorio. Correos, enlaces y números largos ya se quitaron; si una pregunta todavía',
  'dice quién la escribió (nombres, empresas, datos de un documento), no la uses.',
  '',
  'Para cada una, escribe la intención correcta y arréglala donde corresponda (docs/CHATBOT.md, «Revisión mensual»):',
  'una variante **con tus palabras** en ml/assistant/variants/<idioma>.mjs, una forma nueva en `q` de la base, o un',
  'tema nuevo. Luego `npm run ml:data`, reentrena con `train.py --export --log "<nota>"` y corre las pruebas.',
  '',
  `Archivos leídos: ${files.length} · preguntas distintas: ${found.length}`,
]
for (const lang of [...new Set(found.map((f) => f.lang))]) {
  const rows = found.filter((f) => f.lang === lang)
  lines.push('', `## ${lang} (${rows.length})`, '', '| # | Veces | Pregunta | Página | Hoy responde | Intención correcta | Nota |', '|---|---|---|---|---|---|---|')
  rows.forEach((f, i) => {
    const note = f.removed.length ? `se quitó: ${f.removed.join(', ')}` : ''
    lines.push(`| ${i + 1} | ${f.count} | ${cell(f.question)} | ${cell(f.pages.join(', '))} | ${cell(answer(lang, f.question))} |  | ${note} |`)
  })
}
mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, lines.join('\n') + '\n')
console.log(`${found.length} preguntas distintas de ${files.length} archivos → ${relative(process.cwd(), out)}`)
