// Capturas de DocuSmart Desktop para la Microsoft Store y el manifiesto (W-150.12): abre /app/ del
// sitio ya compilado en una ventana de 1280 × 800 (el tamaño que pide la tienda), en tema claro y
// sin anuncios, aviso de cookies ni asistente, y guarda public/img/store/<id>.png.
//
// Uso (después de `npm run build`):
//   node scripts/store-screenshots.mjs
import { spawn } from 'node:child_process'
import { mkdirSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(root, 'public', 'img', 'store')
const PORT = 5494
const BASE = `http://localhost:${PORT}`
export const STORE_SIZE = { width: 1280, height: 800 }

/** Qué se captura: la portada de la app y las secciones principales (las mismas de los accesos directos). */
export const STORE_SHOTS = [
  { id: 'inicio', hash: '' },
  { id: 'pdf', hash: '#/pdf' },
  { id: 'convertir', hash: '#/convertir' },
  { id: 'qr', hash: '#/qr' },
  { id: 'estudio', hash: '#/estudio' },
]

const HIDE = `
  .assistant-root, .ds-consent, .ds-ad, ins.adsbygoogle, [data-ad-slot], .toast-wrap { display: none !important; }
  *, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; }
`

function startPreview() {
  const vite = join(root, 'node_modules', 'vite', 'bin', 'vite.js')
  const child = spawn(process.execPath, [vite, 'preview', '--port', String(PORT), '--strictPort'], { cwd: root, stdio: 'pipe' })
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('vite preview no arrancó')), 30_000)
    child.stdout.on('data', (d) => {
      if (String(d).includes(String(PORT))) {
        clearTimeout(timer)
        resolve(child)
      }
    })
    child.on('exit', (code) => reject(new Error(`vite preview terminó (${code})`)))
  })
}

async function main() {
  mkdirSync(OUT, { recursive: true })
  const server = await startPreview()
  // En local, el Chrome instalado (como scripts/screenshots.mjs); en el CI, el de Playwright.
  const browser = await chromium.launch(process.env.CI ? {} : { channel: 'chrome' })
  try {
    const context = await browser.newContext({ viewport: STORE_SIZE, locale: 'es-CO', colorScheme: 'light', reducedMotion: 'reduce' })
    await context.addInitScript(() => {
      try {
        localStorage.setItem('ds-consent', 'denied')
        localStorage.setItem('ds-consent-scope', 'ads')
        sessionStorage.setItem('ds-assistant-seen', '1')
      } catch {
        /* sin almacenamiento */
      }
    })
    const page = await context.newPage()
    for (const shot of STORE_SHOTS) {
      await page.goto(`${BASE}/app/${shot.hash}`)
      await page.addStyleTag({ content: HIDE })
      await page.waitForLoadState('networkidle')
      await page.waitForTimeout(800)
      const file = join(OUT, `${shot.id}.png`)
      await page.screenshot({ path: file })
      console.log(`${shot.id}.png  ${Math.round(statSync(file).size / 1024)} KB`)
    }
  } finally {
    await browser.close()
    server.kill()
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((e) => {
    console.error(e)
    process.exit(1)
  })
}
