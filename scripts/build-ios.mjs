// Empaqueta la app web para la app de iPhone con Capacitor (W-149.5). Uso, después de `vite build`:
//   node scripts/build-ios.mjs
// Copia dist/ a dist-ios/ con solo lo que la app necesita: la app (/app/ pasa a ser la página de inicio) y sus
// recursos (wasm, fuentes, pdf.js, datos del OCR, modelos). Deja fuera la portada, las páginas SEO de cada
// herramienta, las guías y sus imágenes, los otros idiomas del sitio y lo que solo sirve en la web (service
// worker, manifest, robots, sitemap, ads.txt, verificaciones de buscadores).
import { cpSync, existsSync, readdirSync, rmSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const LANG_DIRS = ['ca', 'de', 'en', 'eu', 'fr', 'it', 'ja', 'ko', 'pt', 'ru', 'zh']
const WEB_ONLY_FILES = ['sw.js', 'manifest.webmanifest', 'robots.txt', 'sitemap.xml', 'ads.txt', 'app-ads.txt', 'BingSiteAuth.xml', 'oauth.js']
const WEB_ONLY_DIRS = ['guias', 'img/guides', 'img/og', ...LANG_DIRS]

/** ¿Va dentro de la app? `rel` es la ruta relativa a dist/ con barras normales. */
export function shipsInApp(rel) {
  if (rel === 'app' || rel.startsWith('app/')) return false // se copia aparte como index.html
  if (!rel.includes('/')) {
    if (rel.endsWith('.html')) return false // portada y páginas SEO
    if (WEB_ONLY_FILES.includes(rel)) return false
    if (/^[0-9a-f]{32}\.txt$/i.test(rel)) return false // verificación de buscadores
  }
  return !WEB_ONLY_DIRS.some((d) => rel === d || rel.startsWith(d + '/'))
}

export function buildIos(root) {
  const dist = join(root, 'dist')
  const out = join(root, 'dist-ios')
  if (!existsSync(join(dist, 'app', 'index.html'))) throw new Error('Falta dist/app/index.html: corre antes `npm run build`.')
  rmSync(out, { recursive: true, force: true })
  cpSync(dist, out, {
    recursive: true,
    filter: (src) => {
      const rel = relative(dist, src).split(sep).join('/')
      return rel === '' || shipsInApp(rel)
    },
  })
  // La app abre directo en su Inicio: /app/index.html pasa a ser la página raíz (sus rutas ya son absolutas).
  cpSync(join(dist, 'app', 'index.html'), join(out, 'index.html'))
  return out
}

function sizeOf(dir) {
  let n = 0
  for (const e of readdirSync(dir, { withFileTypes: true })) n += e.isDirectory() ? sizeOf(join(dir, e.name)) : statSync(join(dir, e.name)).size
  return n
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = join(fileURLToPath(import.meta.url), '..', '..')
  const out = buildIos(root)
  console.log(`dist-ios listo: ${(sizeOf(out) / 1024 / 1024).toFixed(1)} MB`)
}
