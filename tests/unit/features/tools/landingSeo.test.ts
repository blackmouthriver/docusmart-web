import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { infoPath } from '../../../../tools/info/index.mjs'
import { privacyPath } from '../../../../tools/privacy/index.mjs'
import { PAGES_UPDATED, PRIVACY_UPDATED, pages } from '../../../../tools/pages.mjs'
import { LANGS } from '../../../../tools/locales/index.mjs'

const root = resolve(__dirname, '../../../..')
const read = (p: string) => readFileSync(resolve(root, p), 'utf-8')
const landingFile = (lang: string) => (lang === 'es' ? 'site/index.html' : `site/${lang}/index.html`)

describe('SEO de la portada', () => {
  it.each(LANGS.map((l) => l.lang))('portada %s: título y descripción con largo apto para buscadores', (lang) => {
    const html = read(landingFile(lang))
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''
    const description = html.match(/<meta name="description" content="([^"]*)">/)?.[1] ?? ''
    expect(title).toMatch(/PDF/)
    expect(title.length).toBeLessThanOrEqual(60)
    expect(description).toMatch(/PDF/)
    expect(description.length).toBeLessThanOrEqual(160)
  })

  it.each(LANGS.map((l) => l.lang))('portada %s: datos estructurados válidos en su idioma', (lang) => {
    const html = read(landingFile(lang))
    const raw = html.match(/<script type="application\/ld\+json">\n([\s\S]*?)\n<\/script>/)?.[1]
    expect(raw).toBeDefined()
    const ld = JSON.parse(raw ?? '{}') as { '@graph': { '@type': string; inLanguage?: string; installUrl?: string }[] }
    const types = ld['@graph'].map((n) => n['@type'])
    expect(types).toEqual(['Organization', 'WebSite', 'MobileApplication', 'WebApplication'])
    const app = ld['@graph'].find((n) => n['@type'] === 'MobileApplication')
    expect(app?.inLanguage).toBe(lang)
    expect(app?.installUrl).toContain('id=com.docsmart')
    // Sin valoraciones inventadas.
    expect(raw).not.toContain('aggregateRating')
  })

  it('todas las URL del sitemap tienen <lastmod>', () => {
    const sitemap = read('public/sitemap.xml')
    const urls = sitemap.match(/<url>[\s\S]*?<\/url>/g) ?? []
    expect(urls.length).toBeGreaterThan(0)
    for (const u of urls) expect(u).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/)
    expect(sitemap).toContain(`<lastmod>${PAGES_UPDATED}</lastmod>`)
    expect(/\/privacidad<\/loc>[\s\S]*?<lastmod>([^<]+)</.exec(sitemap)?.[1]).toBe(PRIVACY_UPDATED)
  })

  it('Términos de uso: la fecha visible es la del sitemap', () => {
    const iso = /\/terminos<\/loc>[\s\S]*?<lastmod>(\d{4})-(\d{2})-(\d{2})</.exec(read('public/sitemap.xml'))
    expect(iso).not.toBeNull()
    const [, y, m, d] = iso ?? []
    const month = new Date(Number(y), Number(m) - 1, 1).toLocaleDateString('es', { month: 'long' })
    expect(read('site/terminos.html')).toContain(`Última actualización: ${Number(d)} de ${month} de ${y}`)
  })

  it.each(LANGS.map((l) => l.lang))('privacidad en %s: enlazada, con su fecha, su índice y sin español suelto', (lang) => {
    const path = privacyPath(lang)
    const html = read(`site${path}.html`)
    expect(read(landingFile(lang))).toContain(`href="${path}"`)
    expect(html).toContain(`<html lang="${lang}">`)
    expect(html).toContain('id="sitio-web"')
    // El índice repite los títulos de las secciones.
    const titles = [...html.matchAll(/<h2 id="[\w-]+">(\d+\. [^<]*)</g)].map((m) => m[1])
    const toc = [...html.matchAll(/<li><a href="#[\w-]+">([^<]*)</g)].map((m) => m[1])
    expect(titles).toHaveLength(12)
    expect(toc).toEqual(titles)
    expect(html.includes('class="pv-notice"')).toBe(lang !== 'es')
    if (lang !== 'es') expect(html).not.toMatch(/Última actualización: |Términos de uso<|almacenamiento local/)
  })

  // W-156: el pie de cada idioma lleva a sus propias páginas, y la traducción avisa que vale el original.
  it.each(LANGS.map((l) => l.lang))('Términos, Acerca de y Contacto en %s: enlazados desde el pie del idioma', (lang) => {
    const home = read(landingFile(lang))
    const foot = home.slice(home.indexOf('<footer'))
    const { terms, about, contact } = { terms: infoPath('terms', lang), about: infoPath('about', lang), contact: infoPath('contact', lang) }
    for (const path of [terms, about, contact]) {
      expect(foot).toContain(`href="${path}"`)
      const html = read(`site${path}.html`)
      expect(html).toContain(`<html lang="${lang}">`)
      expect(html.match(/hreflang="x-default"/g)).toHaveLength(1)
      // Ninguna marca sin reemplazar.
      expect(html).not.toMatch(/\{[a-z]+\}/)
    }
    expect(read(`site${terms}.html`).includes('class="pv-notice"')).toBe(lang !== 'es')
  })

  it.each(LANGS.map((l) => l.lang))('portada %s: dice cuántas herramientas hay (el número real)', (lang) => {
    const html = read(landingFile(lang))
    const n = String(pages.length)
    for (const kind of ['chip', 'title']) {
      const text = html.match(new RegExp(String.raw`data-tool-count="${kind}">(?:<svg[^>]*>[\s\S]*?</svg>)?([^<]*)<`))?.[1] ?? ''
      expect(text, kind).toContain(n)
    }
  })
})
