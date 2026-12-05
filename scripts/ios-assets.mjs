// Ícono y pantalla de inicio de la app de iPhone (W-149.5) a partir de public/img/icon.svg. Uso:
//   node scripts/ios-assets.mjs
// - AppIcon 1024×1024 sin transparencia (App Store lo exige); iOS redondea las esquinas solo.
// - Pantalla de inicio 2732×2732 (la que trae Capacitor): fondo de la app con el ícono al centro.
import { chromium } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(fileURLToPath(import.meta.url), '..', '..')
const svg = readFileSync(join(root, 'public', 'img', 'icon.svg'), 'utf8')
const assets = join(root, 'ios', 'App', 'App', 'Assets.xcassets')
const BG = '#F7F7F5' // background_color del manifest

// El Chrome instalado en el equipo (como las pruebas locales); en el CI no se usa.
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage()
  const shoot = async (size, html, file) => {
    await page.setViewportSize({ width: size, height: size })
    await page.setContent(`<!doctype html><html><body style="margin:0">${html}</body></html>`)
    await page.screenshot({ path: file, omitBackground: false, type: 'png' })
  }
  const icon = (px, radius = 0) => svg.replace('<svg ', `<svg style="display:block;width:${px}px;height:${px}px;border-radius:${radius}px" `)
  await shoot(1024, icon(1024), join(assets, 'AppIcon.appiconset', 'AppIcon-512@2x.png'))
  const splash = `<div style="width:2732px;height:2732px;background:${BG};display:grid;place-items:center">${icon(640, 144)}</div>`
  for (const name of ['splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png']) {
    await shoot(2732, splash, join(assets, 'Splash.imageset', name))
  }
  console.log('Ícono y pantalla de inicio listos')
} finally {
  await browser.close()
}
