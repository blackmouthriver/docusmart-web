// Guías (W-19): índice, una guía y sus enlaces a las herramientas.
import { expect, makePdf, test } from './helpers'
import { guidesIn } from '../../tools/guides/index.mjs'

// Las guías en español: las por herramienta y las de trámites (W-176) crecen con el tiempo.
const ES_GUIDES = guidesIn('es').length

test('el índice de guías muestra todas las guías en español @movil', async ({ page }) => {
  await page.goto('/guias')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Guías paso a paso')
  await expect(page.locator('.gd-cards > li')).toHaveCount(ES_GUIDES)
})

test('una guía lleva a su herramienta y a otras guías', async ({ page }) => {
  await page.goto('/guias/unir-pdf-en-el-celular')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cómo unir PDF en el celular sin subir tus archivos')
  expect(await page.locator('script[type="application/ld+json"]').textContent()).toContain('"@type": "HowTo"')
  await expect(page.locator('.tp-related a[href^="/guias/"]')).toHaveCount(ES_GUIDES - 1)
  const toTool = page.locator('.gd-article').getByRole('link', { name: 'Unir PDF', exact: true }).first()
  await expect(toTool).toHaveAttribute('href', '/unir-pdf')
  await page.goto('/unir-pdf')
  await expect(page.locator('a[href="/guias/unir-pdf-en-el-celular"]')).toHaveCount(1)
})

test('las páginas enlazan a las guías de su idioma', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('footer a[href="/guias"]')).toHaveCount(1)
  await page.goto('/en/')
  await expect(page.locator('footer a[href="/en/guides"]')).toHaveCount(1)
  await page.goto('/en/merge-pdf')
  await expect(page.locator('a[href="/en/guides/merge-pdf-on-your-phone"]')).toHaveCount(1)
  await page.goto('/fr/')
  await expect(page.locator('footer a[href="/fr/guides"]')).toHaveCount(1)
  await page.goto('/ja/merge-pdf')
  await expect(page.locator('a[href="/ja/guides/merge-pdf-on-your-phone"]')).toHaveCount(1)
})

test('una guía en inglés enlaza a las herramientas en inglés y ofrece las otras versiones', async ({ page }) => {
  await page.goto('/en/guides/merge-pdf-on-your-phone')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('.gd-article a[href="/en/merge-pdf"]').first()).toBeVisible()
  await expect(page.locator('.gd-article a[href="/unir-pdf"]')).toHaveCount(0)
  await expect(page.locator('link[rel="alternate"][hreflang="pt"]')).toHaveAttribute('href', 'https://docusmart.online/pt/guias/juntar-pdf-no-celular')
  await page.goto('/pt/guias')
  // Las 6 de W-19 y las 41 por herramienta (W-101, lotes 1 a 5), ya traducidas.
  await expect(page.locator('.gd-cards > li')).toHaveCount(55)
})

test('las guías muestran capturas de la herramienta, en su idioma y sin mover la página (W-100) @movil', async ({ page }) => {
  await page.goto('/guias/unir-pdf-en-el-celular')
  const shots = page.locator('.gd-shot img')
  await expect(shots).toHaveCount(2)
  const first = shots.first()
  await expect(first).toHaveAttribute('alt', /^Unir PDF con tres archivos en la lista/)
  await expect(first).toHaveAttribute('loading', 'lazy')
  await expect(first).toHaveAttribute('width', /^\d+$/)
  await expect(first).toHaveAttribute('height', /^\d+$/)
  await first.scrollIntoViewIfNeeded()
  // Carga la del ancho de la pantalla (celular o escritorio).
  await expect.poll(() => first.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0)
  const wide = (page.viewportSize()?.width ?? 1280) > 600
  expect(await first.evaluate((img: HTMLImageElement) => img.currentSrc)).toMatch(wide ? /\/img\/guides\/es\/unir-pdf\/lista-1280\.webp$/ : /\/img\/guides\/es\/unir-pdf\/lista-390\.webp$/)
  // La caja ya tiene la proporción de la imagen antes de cargarla (sin saltos).
  const box = await first.boundingBox()
  const ratio = await first.evaluate((img: HTMLImageElement) => img.naturalHeight / img.naturalWidth)
  expect(Math.abs(box!.height / box!.width - ratio)).toBeLessThan(0.02)

  await page.goto('/ja/guides/merge-pdf-on-your-phone')
  await expect(page.locator('.gd-shot img').first()).toHaveAttribute('src', '/img/guides/ja/unir-pdf/lista-1280.webp')
  // Todas las guías traen al menos una captura.
  for (const path of ['/guias/pasar-fotos-a-pdf', '/guias/reducir-tamano-pdf', '/guias/firmar-pdf-sin-imprimir', '/guias/escanear-documentos-con-el-celular', '/guias/proteger-pdf-con-contrasena']) {
    await page.goto(path)
    expect(await page.locator('.gd-shot img').count()).toBeGreaterThan(0)
  }
})

test('en el celular, la lista de unir PDF deja ver el nombre y dice "1 página" @movil', async ({ page }) => {
  await page.goto('/unir-pdf')
  const tool = page.locator('#tool')
  await tool.locator('input[type=file]').first().setInputFiles([
    { name: 'contrato.pdf', mimeType: 'application/pdf', buffer: makePdf(3) },
    { name: 'recibo.pdf', mimeType: 'application/pdf', buffer: makePdf(1) },
  ])
  const rows = tool.locator('.file-item')
  await expect(rows.nth(1)).toContainText('1 página')
  await expect(rows.nth(1)).not.toContainText('1 páginas')
  await expect(rows.first()).toContainText('3 páginas')
  // El nombre entra completo (antes quedaba en "c…" con los datos uno por renglón).
  const name = rows.first().locator('.file-meta b')
  expect(await name.evaluate((b) => b.scrollWidth <= b.clientWidth)).toBe(true)
  const meta = await rows.first().locator('.file-meta').boundingBox()
  expect(meta!.width).toBeGreaterThan(100)
})

test('una guía por herramienta traducida (W-101): sus capturas en el idioma y enlaces entre idiomas', async ({ page }) => {
  await page.goto('/guias/tapar-datos-personales-en-un-pdf')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cómo tapar datos personales en un PDF (de verdad)')
  const shot = page.locator('.gd-shot img').first()
  await expect(shot).toHaveAttribute('src', '/img/guides/es/censurar-pdf/zonas-1280.webp')
  await expect(shot).toHaveAttribute('alt', /^Censurar PDF con el buscador/)
  await shot.scrollIntoViewIfNeeded()
  await expect.poll(() => shot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  // Traducida: hreflang a los otros idiomas y el menú de idioma los ofrece todos.
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'https://docusmart.online/en/guides/redact-personal-data-in-pdf')
  await expect(page.locator('.tp-lang a[hreflang]')).toHaveCount(12)
  // En inglés: su captura en inglés y la herramienta en inglés, que enlaza a su guía.
  await page.goto('/en/guides/redact-personal-data-in-pdf')
  await expect(page.locator('.gd-shot img').first()).toHaveAttribute('src', '/img/guides/en/censurar-pdf/zonas-1280.webp')
  await expect(page.locator('.gd-article a[href="/en/redact-pdf"]').first()).toBeVisible()
  await page.goto('/en/redact-pdf')
  await expect(page.locator('a[href="/en/guides/redact-personal-data-in-pdf"]')).toHaveCount(1)
})

test('una guía del lote 2 en ruso: captura en ruso y enlaces en ruso (W-101)', async ({ page }) => {
  await page.goto('/guias/reparar-un-pdf-que-no-abre')
  await expect(page.locator('.tp-lang a[hreflang]')).toHaveCount(12)
  const ru = await page.locator('link[rel="alternate"][hreflang="ru"]').getAttribute('href')
  await page.goto(ru!.replace('https://docusmart.online', ''))
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
  await expect(page.locator('.gd-shot img').first()).toHaveAttribute('src', '/img/guides/ru/reparar-pdf/resultado-1280.webp')
  await expect(page.locator('.gd-article a[href="/reparar-pdf"]')).toHaveCount(0)
  await page.goto('/en/guides')
  // En inglés también el lote 5 (W-101): 39 + 8.
  await expect(page.locator('.gd-cards > li')).toHaveCount(55)
  await page.goto('/en/guides/reduce-the-size-of-a-photo')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('h1')).toHaveText('How to reduce the file size of a photo')
  await expect(page.locator('.gd-shot img').first()).toHaveAttribute('src', '/img/guides/en/comprimir-imagen/opciones-1280.webp')
  await expect(page.locator('.gd-article a[href="/en/compress-image"]').first()).toBeVisible()
  // Y en japonés, con su captura y la muestra en japonés (lote 5 en los 12 idiomas).
  await page.goto('/ja/guides/fill-in-pdf-form')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja')
  await expect(page.locator('h1')).toHaveText('PDFフォームに印刷せずに入力する方法')
  await expect(page.locator('.gd-shot img').first()).toHaveAttribute('src', '/img/guides/ja/llenar-formulario-pdf/campos-1280.webp')
})


test('al compartir una guía se ve su propia imagen, servida como JPEG (W-102)', async ({ page, request }) => {
  await page.goto('/guias/firmar-pdf-sin-imprimir')
  const url = await page.locator('meta[property="og:image"]').getAttribute('content')
  expect(url).toBe('https://docusmart.online/img/og/guias/es/firmar-pdf-sin-imprimir.jpg')
  const res = await request.get(new URL(url!).pathname)
  expect(res.status()).toBe(200)
  expect(res.headers()['content-type']).toContain('image/jpeg')
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', 'Cómo firmar un PDF sin imprimirlo')
})

test('una guía del lote 3 (W-101): captura y enlaces en cada idioma', async ({ page }) => {
  await page.goto('/guias/hacer-una-cuenta-de-cobro')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cómo hacer una cuenta de cobro en PDF')
  await expect(page.locator('.gd-shot img').first()).toHaveAttribute('src', '/img/guides/es/cuenta-de-cobro/conceptos-1280.webp')
  await expect(page.locator('.gd-article a[href="/cuenta-de-cobro"]').first()).toBeVisible()
  // En inglés: su captura en inglés y el enlace a la herramienta con la ruta inglesa.
  const en = await page.locator('link[rel="alternate"][hreflang="en"]').getAttribute('href')
  await page.goto(en!.replace('https://docusmart.online', ''))
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('.gd-shot img').first()).toHaveAttribute('src', '/img/guides/en/cuenta-de-cobro/conceptos-1280.webp')
  await expect(page.locator('.gd-article a[href="/en/invoice-generator"]').first()).toBeVisible()
  await expect(page.locator('.gd-article a[href="/cuenta-de-cobro"]')).toHaveCount(0)
})

test('una guía del lote 4 (W-101) en japonés: captura y enlaces del idioma', async ({ page }) => {
  await page.goto('/guias/abrir-un-csv-en-excel')
  const ja = await page.locator('link[rel="alternate"][hreflang="ja"]').getAttribute('href')
  await page.goto(ja!.replace('https://docusmart.online', ''))
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja')
  await expect(page.locator('.gd-shot img').first()).toHaveAttribute('src', '/img/guides/ja/csv-a-excel/resultado-1280.webp')
  await expect(page.locator('.gd-article a[href="/ja/csv-to-excel"]').first()).toBeVisible()
  await expect(page.locator('.gd-article a[href="/csv-a-excel"]')).toHaveCount(0)
})
