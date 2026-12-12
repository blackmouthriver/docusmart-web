// Página de trámites (W-176): solo en español, generada desde la portada sin cambiarla.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { TRAMITES } from '../../../../tools/tramites.mjs'

const page = readFileSync('site/tramites.html', 'utf8')
const home = readFileSync('site/index.html', 'utf8')

describe('página de trámites', () => {
  it('tiene sus textos, su dirección y sin alternativas por idioma', () => {
    expect(page).toContain(`<title>${TRAMITES.title}</title>`)
    expect(page).toContain('<link rel="canonical" href="https://docusmart.online/tramites">')
    expect(page).not.toContain('hreflang="en" href')
    expect(page).toContain(TRAMITES.lead)
  })
  it('las 6 tareas enlazan a su herramienta y luego van todas las categorías', () => {
    for (const t of TRAMITES.tasks) expect(page).toContain(`href="/${t.slug}" data-track="tramites_task"`)
    expect(page.indexOf('id="tramites"')).toBeLessThan(page.indexOf('id="herramientas"'))
    expect(page).toContain('href="/herramientas#cat-organizar"')
    expect(page).not.toContain('id="planes"')
  })
  it('el menú lleva a las secciones de la portada', () => {
    expect(page).toContain('href="/#funciones"')
    expect(page).not.toContain('href="#funciones"')
  })
  it('la portada no cambia: solo suma el enlace del pie, y solo en español', () => {
    expect(home).toContain('<h1 aria-label="Tus documentos, en un solo lugar.">')
    expect(home).toContain('<a href="/tramites" data-track="tramites_footer">Trámites</a>')
    expect(readFileSync('site/en/index.html', 'utf8')).not.toContain('/tramites')
  })
  it('enlaza la guía de SECOP II, que existe solo en español', () => {
    expect(page).toContain('href="/guias/preparar-un-pdf-para-secop-ii" data-track="tramites_guide"')
    expect(readFileSync('site/guias/preparar-un-pdf-para-secop-ii.html', 'utf8')).toContain('Cómo preparar un PDF para cargarlo en SECOP II')
  })
  it('enlaza la guía de la cédula en una hoja', () => {
    expect(page).toContain('href="/guias/cedula-por-ambas-caras-en-una-hoja" data-track="tramites_guide"')
    expect(readFileSync('site/guias/cedula-por-ambas-caras-en-una-hoja.html', 'utf8')).toContain('Cómo poner la cédula por ambas caras en una sola hoja')
  })
  it('enlaza la guía de cuenta de cobro que ya existía', () => {
    expect(page).toContain('href="/guias/hacer-una-cuenta-de-cobro" data-track="tramites_guide"')
  })
  it('enlaza la guía del correo', () => {
    expect(page).toContain('href="/guias/enviar-documentos-por-correo-sin-que-reboten" data-track="tramites_guide"')
  })
  it('enlaza la guía del arriendo', () => {
    expect(page).toContain('href="/guias/documentos-para-arriendo-en-un-solo-pdf" data-track="tramites_guide"')
  })
  it('enlaza la guía de legalizar gastos', () => {
    expect(page).toContain('href="/guias/legalizar-gastos-con-recibos-en-un-pdf" data-track="tramites_guide"')
  })
  it('enlaza la guía de los soportes de la hoja de vida', () => {
    expect(page).toContain('href="/guias/soportes-de-la-hoja-de-vida-para-una-convocatoria" data-track="tramites_guide"')
  })
  it('enlaza la guía de los certificados para la declaración de renta', () => {
    expect(page).toContain('href="/guias/certificados-para-la-declaracion-de-renta-en-un-pdf" data-track="tramites_guide"')
  })
  it('enlaza la guía de los documentos para una solicitud de visa', () => {
    expect(page).toContain('href="/guias/documentos-para-una-solicitud-de-visa-en-pdf" data-track="tramites_guide"')
  })
  it('enlaza la guía para enviar una incapacidad médica', () => {
    expect(page).toContain('href="/guias/enviar-una-incapacidad-medica-en-pdf" data-track="tramites_guide"')
  })
  it('enlaza la guía de los documentos para una matrícula', () => {
    expect(page).toContain('href="/guias/documentos-para-la-matricula-en-pdf" data-track="tramites_guide"')
  })
  it('está en el sitemap', () => {
    expect(readFileSync('public/sitemap.xml', 'utf8')).toContain('<loc>https://docusmart.online/tramites</loc>')
  })
})
