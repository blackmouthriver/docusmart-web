// Empaqueta la app web para la app de iPhone con Capacitor (W-149.5). Uso, después de `vite build`:
//   node scripts/build-ios.mjs
// Copia dist/ a dist-ios/ con solo lo que la app necesita: la app (/app/ pasa a ser la página de inicio) y sus
// recursos (wasm, fuentes, pdf.js, datos del OCR, modelos). Deja fuera la portada, las páginas SEO de cada
// herramienta, las guías y sus imágenes, los otros idiomas del sitio y lo que solo sirve en la web (service
// worker, manifest, robots, sitemap, ads.txt, verificaciones de buscadores).
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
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

/**
 * CSP de la app (W-149.9). Las cabeceras de firebase.json no existen dentro de la app, así que la misma política
 * va en un <meta> del HTML empaquetado, con tres diferencias:
 *  - Solo el propio origen (capacitor://localhost): sin Google Tag Manager, Analytics web, AdSense, Drive ni
 *    Dropbox. Todo lo que la app usa va empaquetado. Los anuncios en la app serían de AdMob (W-149.16).
 *  - Sin las directivas que un <meta> no admite (frame-ancestors, report-uri, sandbox) ni
 *    upgrade-insecure-requests (la app no se sirve por http).
 *  - Sin iframes de terceros: frame-src 'none'.
 *  - Trusted Types se exige igual que en la web, pero solo con la política propia `default`: las de Firebase
 *    (`firebase-js-sdk-policy`) y AdSense (`goog#html`) no hacen falta, porque la analítica web y AdSense no
 *    corren dentro de la app (W-173).
 */
const META_FORBIDDEN = new Set(['frame-ancestors', 'report-uri', 'report-to', 'sandbox', 'upgrade-insecure-requests'])
const KEEP_TOKENS = /^('[^']*'|data:|blob:|\*)$/

export function appCsp(webCsp) {
  const out = []
  for (const part of webCsp.split(';')) {
    const [name, ...values] = part.trim().split(/\s+/)
    if (!name || META_FORBIDDEN.has(name)) continue
    if (name === 'require-trusted-types-for') {
      out.push([name, ...values].join(' '))
      continue
    }
    if (name === 'trusted-types') {
      out.push('trusted-types default')
      continue
    }
    if (name === 'frame-src') {
      out.push("frame-src 'none'")
      continue
    }
    const kept = values.filter((v) => KEEP_TOKENS.test(v))
    out.push([name, ...(kept.length ? kept : ["'none'"])].join(' '))
  }
  return out.join('; ')
}

/** La CSP de todo el sitio, tal como la sirve Firebase Hosting. */
export function webCspFrom(firebaseJson) {
  for (const h of firebaseJson.hosting.headers) {
    if (h.source !== '**') continue
    const csp = h.headers.find((x) => x.key === 'Content-Security-Policy')
    if (csp) return csp.value
  }
  throw new Error('firebase.json no tiene Content-Security-Policy para **')
}

/** El HTML de la app con su CSP como primer elemento del <head> y sin enlaces que solo sirven en la web. */
export function appIndexHtml(html, csp) {
  const meta = `<meta http-equiv="Content-Security-Policy" content="${csp.replace(/"/g, '&quot;')}">`
  if (!/<meta charset="utf-8">/i.test(html)) throw new Error('El HTML de la app no tiene <meta charset="utf-8">')
  return html
    .replace(/<meta charset="utf-8">/i, (m) => `${m}\n${meta}`)
    .replace(/<link rel="(manifest|canonical)"[^>]*>\n?/g, '')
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
  const csp = appCsp(webCspFrom(JSON.parse(readFileSync(join(root, 'firebase.json'), 'utf8'))))
  writeFileSync(join(out, 'index.html'), appIndexHtml(readFileSync(join(dist, 'app', 'index.html'), 'utf8'), csp))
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
