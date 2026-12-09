import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { appCsp, appIndexHtml, shipsInApp, webCspFrom } from '../../../scripts/build-ios.mjs'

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

describe('seguridad dentro de la app (W-149.9)', () => {
  const firebase = JSON.parse(readFileSync(resolve(__dirname, '../../../firebase.json'), 'utf8'))
  const web = webCspFrom(firebase)
  const csp = appCsp(web)
  const directive = (name: string) => csp.split('; ').find((d) => d.startsWith(name + ' '))

  it('solo permite el propio origen: sin Google, AdSense, Drive ni Dropbox', () => {
    expect(csp).not.toMatch(/https?:/)
    expect(directive('script-src')).toBe("script-src 'self' 'wasm-unsafe-eval'")
    expect(directive('connect-src')).toBe("connect-src 'self' data: blob:")
    expect(directive('frame-src')).toBe("frame-src 'none'")
    expect(directive('object-src')).toBe("object-src 'none'")
  })

  it('exige Trusted Types como la web, solo con la política propia (sin Firebase ni AdSense, W-173)', () => {
    expect(directive('require-trusted-types-for')).toBe("require-trusted-types-for 'script'")
    expect(directive('trusted-types')).toBe('trusted-types default')
    expect(web).toContain('firebase-js-sdk-policy')
  })

  it('no lleva directivas que un <meta> no admite', () => {
    for (const d of ['frame-ancestors', 'report-uri', 'sandbox', 'upgrade-insecure-requests']) expect(csp).not.toContain(d)
  })

  it('va como primer elemento del <head>, antes de cualquier script, y sin enlaces solo de la web', () => {
    const html = '<!doctype html><html><head>\n<meta charset="utf-8">\n<link rel="canonical" href="https://docusmart.online/app/">\n<link rel="manifest" href="/manifest.webmanifest">\n<script type="module" src="/assets/app.js"></script></head></html>'
    const out = appIndexHtml(html, csp)
    expect(out.indexOf('http-equiv="Content-Security-Policy"')).toBeLessThan(out.indexOf('<script'))
    expect(out.indexOf('<meta charset="utf-8">')).toBeLessThan(out.indexOf('http-equiv'))
    expect(out).not.toContain('rel="canonical"')
    expect(out).not.toContain('rel="manifest"')
    expect(() => appIndexHtml('<html><head></head></html>', csp)).toThrow()
  })
})
