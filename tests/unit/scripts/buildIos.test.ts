import { describe, expect, it } from 'vitest'
import { shipsInApp } from '../../../scripts/build-ios.mjs'

describe('qué va dentro de la app de iPhone (W-149.5)', () => {
  it('lleva lo que la app necesita para funcionar sin conexión', () => {
    for (const rel of ['assets/app-abc.js', 'pdfjs/pdf.worker.mjs', 'ocr/spa.traineddata', 'ocr-worker.js', 'models/x.onnx', '7z/7zz.wasm', 'pdf-fonts/Carlito-Regular.ttf', 'img/icon.svg', 'img/pwa/icon-192.png', 'smarthy/idle.webp'])
      expect(shipsInApp(rel), rel).toBe(true)
  })

  it('deja fuera las páginas del sitio, las guías y lo que solo sirve en la web', () => {
    for (const rel of ['index.html', 'unir-pdf.html', 'app', 'app/index.html', 'en', 'en/merge-pdf.html', 'zh', 'guias', 'guias/unir-pdf.html', 'img/guides/es/x.webp', 'img/og/es.jpg', 'sw.js', 'manifest.webmanifest', 'robots.txt', 'sitemap.xml', 'ads.txt', 'app-ads.txt', 'BingSiteAuth.xml', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.txt'])
      expect(shipsInApp(rel), rel).toBe(false)
  })
})
