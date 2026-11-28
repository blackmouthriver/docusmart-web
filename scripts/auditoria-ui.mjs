// Auditoría de interfaz (W-154): recorre las pantallas principales del sitio ya compilado en tres
// anchos (escritorio, tableta y celular), tema claro y oscuro, y guarda una captura de página
// completa de cada una más chequeos automáticos de diseño que axe no cubre:
//   - desborde horizontal (la página se puede mover de lado);
//   - elementos que se salen de la pantalla por la derecha;
//   - botones y enlaces más chicos que 44 × 44 px en el celular (objetivo táctil);
//   - texto cortado (con overflow oculto y más ancho que su caja);
//   - palabras partidas a la mitad (una línea de 1 a 3 letras dentro de una palabra).
//
// Uso (después de `npm run build`):
//   node scripts/auditoria-ui.mjs <carpeta de salida>
// Escribe <salida>/<pantalla>-<ancho>-<tema>.jpg y <salida>/hallazgos.json.
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = resolve(process.argv[2] ?? join(root, 'auditoria-ui'))
const PORT = 5496
const BASE = `http://localhost:${PORT}`

const SCREENS = [
  ['portada', '/'],
  ['portada-de', '/de/'],
  ['herramientas', '/herramientas'],
  ['herramienta-unir', '/unir-pdf'],
  ['guias', '/guias'],
  ['guia', '/guias/quitar-el-fondo-de-una-foto'],
  ['privacidad', '/privacidad'],
  ['app-inicio', '/app/'],
  ['app-inicio-de', '/de/app/'],
  ['app-herramientas', '/app/#/herramientas'],
  ['app-categoria', '/app/#/herramientas/editar'],
  ['app-unir', '/app/#/pdf/unir'],
  ['app-convertir', '/app/#/convertir'],
  ['app-fondo', '/app/#/imagen/fondo'],
  ['app-video', '/app/#/multimedia/comprimir'],
  ['app-cv', '/app/#/documentos/cv'],
  ['app-estudio', '/app/#/estudio'],
  ['app-qr', '/app/#/qr/crear'],
]
const WIDTHS = { escritorio: [1280, 900], tableta: [768, 1024], celular: [375, 812] }
const THEMES = ['light', 'dark']

function startPreview() {
  const vite = join(root, 'node_modules', 'vite', 'bin', 'vite.js')
  const child = spawn(process.execPath, [vite, 'preview', '--port', String(PORT), '--strictPort'], { cwd: root, stdio: 'pipe' })
  return new Promise((ok, fail) => {
    const timer = setTimeout(() => fail(new Error('vite preview no arrancó')), 30_000)
    child.stdout.on('data', (d) => String(d).includes(String(PORT)) && (clearTimeout(timer), ok(child)))
    child.on('exit', (code) => fail(new Error(`vite preview terminó (${code})`)))
  })
}

/** Chequeos dentro de la página (devuelve textos cortos y legibles). */
function checks(mobile) {
  const out = []
  const vw = document.documentElement.clientWidth
  const name = (el) => {
    const t = (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || '').trim().replace(/\s+/g, ' ').slice(0, 40)
    const cls = typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : ''
    return `${el.tagName.toLowerCase()}${cls}${t ? ` «${t}»` : ''}`
  }
  const visible = (el) => {
    const s = getComputedStyle(el)
    const r = el.getBoundingClientRect()
    return s.visibility !== 'hidden' && s.display !== 'none' && r.width > 0 && r.height > 0 && !el.closest('[aria-hidden="true"], .sr-only, [hidden]')
  }
  if (document.documentElement.scrollWidth > vw + 1) out.push(`desborde horizontal: la página mide ${document.documentElement.scrollWidth} px en una pantalla de ${vw} px`)
  const all = [...document.querySelectorAll('body *')]
  const wide = all.filter((el) => visible(el) && el.getBoundingClientRect().right > vw + 2 && !el.closest('.tools-jump, .th-jump, .marquee, [class*="marquee"], [class*="track"]'))
  // Solo los de más afuera (si el padre ya se sale, no se repiten los hijos).
  for (const el of wide.filter((el) => !wide.includes(el.parentElement)).slice(0, 5)) out.push(`se sale por la derecha: ${name(el)} (${Math.round(el.getBoundingClientRect().right)} px)`)
  if (mobile) {
    const small = [...document.querySelectorAll('button, a[href], [role="button"], input[type="checkbox"], input[type="radio"], select')]
      .filter((el) => visible(el) && !el.closest('p, li > p, .gd-article p, .tp-faq p, footer'))
      .filter((el) => {
        const r = el.getBoundingClientRect()
        return r.width < 44 || r.height < 44
      })
      .filter((el) => !el.closest('nav.tools-jump, .th-jump'))
    for (const el of small.slice(0, 8)) {
      const r = el.getBoundingClientRect()
      out.push(`objetivo táctil chico: ${name(el)} ${Math.round(r.width)}×${Math.round(r.height)} px`)
    }
    if (small.length > 8) out.push(`… y ${small.length - 8} objetivos táctiles chicos más`)
  }
  for (const el of all) {
    if (!visible(el) || !el.childNodes.length) continue
    const s = getComputedStyle(el)
    if ((s.overflow === 'hidden' || s.textOverflow === 'ellipsis') && el.scrollWidth > el.clientWidth + 2 && el.innerText.trim() && el.children.length === 0) out.push(`texto cortado: ${name(el)}`)
  }
  // Palabras partidas: un texto que ocupa varias líneas con un renglón de 1 a 3 letras que no es una palabra completa.
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent
    if (!text || text.trim().length < 4 || !node.parentElement || !visible(node.parentElement)) continue
    for (const m of text.matchAll(/\p{L}{5,}/gu)) {
      range.setStart(node, m.index)
      range.setEnd(node, m.index + m[0].length)
      const rects = [...range.getClientRects()].filter((r) => r.width > 0)
      if (rects.length > 1) {
        out.push(`palabra partida: «${m[0]}» en ${name(node.parentElement)}`)
        break
      }
    }
  }
  return [...new Set(out)]
}

mkdirSync(OUT, { recursive: true })
const server = await startPreview()
const browser = await chromium.launch(process.env.CI ? {} : { channel: 'chrome' })
const report = {}
try {
  for (const [w, [width, height]] of Object.entries(WIDTHS)) {
    for (const theme of THEMES) {
      const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme, reducedMotion: 'reduce', deviceScaleFactor: 1, isMobile: w === 'celular', hasTouch: w === 'celular' })
      await context.addInitScript(() => {
        try {
          localStorage.setItem('ds-consent', 'denied')
          localStorage.setItem('ds-consent-scope', 'ads')
          sessionStorage.setItem('ds-assistant-seen', '1')
        } catch {
          /* sin almacenamiento */
        }
      })
      for (const [id, path] of SCREENS) {
        const page = await context.newPage()
        const key = `${id}-${w}-${theme}`
        try {
          await page.goto(BASE + path, { waitUntil: 'networkidle' })
          await page.evaluate(() => document.fonts.ready)
          await page.waitForTimeout(700)
          await page.screenshot({ path: join(OUT, `${key}.jpg`), fullPage: true, quality: 70, type: 'jpeg' })
          report[key] = await page.evaluate(checks, w === 'celular')
        } catch (e) {
          report[key] = [`no se pudo revisar: ${e instanceof Error ? e.message.split('\n')[0] : e}`]
        } finally {
          await page.close()
        }
        console.log(`${key}: ${report[key].length} hallazgos`)
      }
      await context.close()
    }
  }
} finally {
  await browser.close()
  server.kill()
  writeFileSync(join(OUT, 'hallazgos.json'), JSON.stringify(report, null, 2) + '\n')
}
