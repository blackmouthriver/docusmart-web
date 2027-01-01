// Visor de la web a la par con el de la app (W-179).
import AxeBuilder from '@axe-core/playwright'
import { Buffer } from 'node:buffer'
import { readFile } from 'node:fs/promises'
import type { Page } from '@playwright/test'
import { PDFDocument, PDFHexString, PDFName } from 'pdf-lib'
import { expect, makePdf, PNG, test } from './helpers'
import { writeXlsx } from '../../src/features/convert/core/pdfExcel'
import { writeDocx } from '../../src/features/convert/core/pdfWord'

const open = (page: Page, name: string, buffer: Buffer, mimeType = '') => page.locator('.content input[type=file]').first().setInputFiles({ name, mimeType, buffer })
const pdf = (pages: number, name = 'informe.pdf') => ({ name, buffer: makePdf(pages) })
const drawn = (page: Page, n: number) => page.locator(`[data-page="${n}"] canvas`)
const goPage = async (page: Page, n: number) => {
  await page.getByLabel('Ir a la página').fill(String(n))
  await page.getByLabel('Ir a la página').press('Enter')
}

test('PDF largo: solo dibuja lo cercano, va a una página, marca y retoma donde quedó @movil', async ({ page }) => {
  await page.goto('/app/#/ver')
  const f = pdf(60)
  await open(page, f.name, f.buffer)
  await expect(drawn(page, 1)).toBeVisible()
  await expect(page.locator('[data-page]')).toHaveCount(60)
  expect(await page.locator('.vw-draw canvas').count()).toBeLessThan(8)

  await goPage(page, 40)
  await expect(drawn(page, 40)).toBeVisible()
  await expect(page.getByLabel('Ir a la página')).toHaveValue('40')
  await expect(drawn(page, 1)).toHaveCount(0)
  await page.getByRole('button', { name: 'Marcar esta página' }).click()
  await expect(page.getByRole('button', { name: 'Quitar el marcador' })).toBeVisible()
  await expect.poll(() => page.evaluate(() => localStorage.getItem('ds-viewer'))).toContain('"marks":[40]')
  expect(await page.evaluate(() => localStorage.getItem('ds-viewer'))).not.toContain('informe')

  // Nada se desborda a lo ancho.
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)

  await page.reload()
  await open(page, f.name, f.buffer)
  await expect(page.getByText('Sigues en la página 40')).toBeVisible()
  await expect(drawn(page, 40)).toBeInViewport()
  await goPage(page, 2)
  await goPage(page, 20)
  await page.getByRole('button', { name: 'Índice y marcadores' }).click()
  // El panel se abre junto a la barra, a la vista aunque se haya bajado.
  await expect(page.getByRole('button', { name: 'Página 40' })).toBeInViewport()
  await page.getByRole('button', { name: 'Página 40' }).click()
  await expect(drawn(page, 40)).toBeInViewport()
})

test('buscar: Ctrl+F, siguiente, anterior y sin resultados', async ({ page }) => {
  await page.goto('/app/#/ver')
  const f = pdf(30)
  await open(page, f.name, f.buffer)
  await expect(drawn(page, 1)).toBeVisible()
  await page.keyboard.press('Control+f')
  const box = page.getByRole('searchbox', { name: 'Buscar en el documento' })
  await expect(box).toBeFocused()
  await box.fill('PÁGINA 2')
  const status = page.locator('.vw-search [role=status]')
  await expect(status).toHaveText('1 de 11') // 2 y 20 a 29
  await expect(page.locator('[data-page="2"] .vw-hit.is-active')).toBeInViewport()
  await box.press('Enter')
  await expect(status).toHaveText('2 de 11')
  await expect(page.locator('[data-page="20"] .vw-hit.is-active')).toBeInViewport()
  await box.press('Shift+Enter')
  await box.press('Shift+Enter')
  await expect(status).toHaveText('11 de 11')
  await box.fill('no está')
  await expect(status).toHaveText('Sin resultados')
  await box.press('Escape')
  await expect(box).toHaveCount(0)
})

test('el resaltado cae sobre la palabra y el texto se puede seleccionar', async ({ page }) => {
  await page.goto('/app/#/ver')
  await open(page, 'uno.pdf', makePdf(1))
  const span = page.locator('.vw-text span', { hasText: 'Pagina 1' })
  await expect(span).toBeVisible()
  await page.keyboard.press('Control+f')
  await page.getByRole('searchbox').last().fill('pagina 1')
  const hit = await page.locator('.vw-hit').boundingBox()
  const word = await span.boundingBox()
  expect(Math.abs(hit!.x - word!.x)).toBeLessThan(4)
  expect(Math.abs(hit!.width - word!.width)).toBeLessThan(8)
  expect(Math.abs(hit!.y + hit!.height / 2 - (word!.y + word!.height / 2))).toBeLessThan(10)
  await span.selectText()
  expect(await page.evaluate(() => getSelection()?.toString())).toBe('Pagina 1')
})

test('PDF con contraseña: la pide, avisa si es incorrecta y no la guarda', async ({ page }) => {
  await page.goto('/app/#/pdf/proteger')
  await open(page, 'secreto.pdf', makePdf(2), 'application/pdf')
  for (const input of await page.locator('input[type=password]').all()) await input.fill('Clave-123')
  await page.getByRole('button', { name: 'Proteger PDF', exact: true }).last().click()
  const wait = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Descargar', exact: true }).first().click()
  const bytes = await readFile((await (await wait).path())!)

  await page.goto('/app/#/ver')
  await open(page, 'secreto.pdf', bytes)
  const key = page.getByLabel('Contraseña del PDF')
  await key.fill('otra')
  await key.press('Enter')
  await expect(page.getByText('Contraseña incorrecta.')).toBeVisible()
  await key.fill('Clave-123')
  await key.press('Enter')
  await expect(drawn(page, 1)).toBeVisible()
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }))).not.toContain('Clave-123')
})

test('Word, Excel y PowerPoint se ven; los formatos antiguos se explican', async ({ page }) => {
  await page.goto('/app/#/ver')
  const docx = Buffer.from(writeDocx({
    page: { width: 612, height: 792 },
    margins: { top: 72, right: 72, bottom: 72, left: 72 },
    bodySize: 11,
    bodyFamily: 'serif',
    bodyFont: 'Times New Roman',
    blocks: [{ kind: 'para', runs: [{ text: 'Carta de prueba', bold: false, italic: false, size: 11, family: 'serif' }], align: 'left', heading: 0, bullet: false, indent: 0 }],
  }))
  await open(page, 'carta.docx', docx)
  await expect(drawn(page, 1)).toBeVisible({ timeout: 30_000 })
  await expect(page.getByText('Vista aproximada')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Word a PDF' })).toBeVisible()
  const close = page.getByRole('button', { name: 'Cerrar', exact: true })
  await close.click()
  await open(page, 'cuentas.xlsx', Buffer.from(writeXlsx([{ name: 'Gastos', rows: [[{ v: 'Arriendo' }, { v: 900 }]] }])))
  await expect(page.locator('.vw-text')).toContainText('Arriendo', { timeout: 30_000 })
  await close.click()
  await open(page, 'charla.pptx', await readFile('tests/fixtures/office/presentacion.pptx'))
  await expect(drawn(page, 1)).toBeVisible({ timeout: 30_000 })
  await close.click()
  await open(page, 'viejo.doc', Buffer.from('x'))
  await expect(page.getByText('versión antigua de Office')).toBeVisible()
})

test('zoom, páginas oscuras, atajos y pasar a Firmar con el mismo archivo', async ({ page }) => {
  await page.goto('/app/#/')
  await page.getByRole('link', { name: 'Visor' }).first().click()
  await open(page, 'a.pdf', makePdf(5))
  await expect(drawn(page, 1)).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByLabel('Ir a la página')).toHaveValue('2')
  await page.keyboard.press('+')
  await expect(page.locator('.vw-zoom')).toHaveText('125%')
  await expect(page.getByLabel('Ir a la página')).toHaveValue('2')
  await page.getByRole('button', { name: 'Páginas oscuras' }).click()
  await expect(page.locator('.vw')).toHaveClass(/is-dark/)
  const wait = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Descargar', exact: true }).click()
  expect((await wait).suggestedFilename()).toBe('a.pdf')
  await page.getByRole('button', { name: 'Firmar PDF' }).click()
  await expect(page).toHaveURL(/#\/pdf\/firmar/)
  await expect(page.getByText('a.pdf').first()).toBeVisible()
})

test('índice del PDF: lleva a su página', async ({ page }) => {
  const doc = await PDFDocument.load(makePdf(12))
  const ctx = doc.context
  const root = ctx.nextRef()
  const item = ctx.register(ctx.obj({ Title: PDFHexString.fromText('Capítulo final'), Parent: root, Dest: [doc.getPage(9).ref, 'Fit'] }))
  ctx.assign(root, ctx.obj({ Type: 'Outlines', First: item, Last: item, Count: 1 }))
  doc.catalog.set(PDFName.of('Outlines'), root)
  await page.goto('/app/#/ver')
  await open(page, 'libro.pdf', Buffer.from(await doc.save()))
  await page.getByRole('button', { name: 'Índice y marcadores' }).click()
  await page.getByRole('button', { name: 'Capítulo final' }).click()
  await expect(drawn(page, 10)).toBeInViewport()
})

test('imagen con zoom y texto', async ({ page }) => {
  await page.goto('/app/#/ver')
  await open(page, 'foto.png', PNG, 'image/png')
  await expect(page.getByRole('img', { name: 'foto.png' })).toBeVisible()
  await page.getByRole('button', { name: 'Acercar' }).click()
  await expect(page.locator('.vw-zoom')).toHaveText('150%')
  await page.getByRole('button', { name: 'Cerrar', exact: true }).click()
  await open(page, 'nota.txt', Buffer.from('hola visor'), 'text/plain')
  await expect(page.locator('.text-view')).toHaveText('hola visor')
})

test('sin problemas de accesibilidad con un PDF abierto, la búsqueda y el panel @movil', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/app/#/ver')
  await open(page, 'a.pdf', makePdf(3))
  await expect(drawn(page, 1)).toBeVisible()
  await page.getByRole('button', { name: 'Marcar esta página' }).click()
  await page.getByRole('button', { name: 'Buscar en el documento' }).click()
  await page.getByRole('searchbox', { name: 'Buscar en el documento' }).fill('pagina')
  await expect(page.locator('.vw-search [role=status]')).toHaveText('1 de 3')
  await page.getByRole('button', { name: 'Índice y marcadores' }).click()
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
  expect(violations.map((v) => `${v.id}: ${v.nodes[0].target.join(' ')}`)).toEqual([])
})

test('«Abrir con» ofrece verlo en el visor', async ({ page }) => {
  await page.goto('/app/#/ver')
  await open(page, 'a.pdf', makePdf(3))
  await page.getByRole('button', { name: 'Más herramientas' }).click()
  await page.getByRole('button', { name: 'Ver documento' }).click()
  await expect(drawn(page, 1)).toBeVisible()
})
