// Página 404 propia (W-167) y aviso de sección inexistente en /app.
import { expect, test } from './helpers'

test('la 404 muestra el texto en español, a Smarthy y los accesos', async ({ page }) => {
  await page.goto('/404.html')
  await expect(page).toHaveTitle('Página no encontrada | DocuSmart')
  const es = page.locator('.nf-lang[lang="es"]')
  await expect(es.getByRole('heading', { name: 'No encontramos esta página' })).toBeVisible()
  await expect(es.locator('.nf-smarthy')).toBeVisible()
  await expect(es.getByRole('link', { name: 'Ir al inicio' })).toHaveAttribute('href', '/')
  await expect(es.getByRole('link', { name: 'Ver todas las herramientas' })).toBeVisible()
  await expect(es.locator('.nf-tool')).toHaveCount(6)
  await expect(page.locator('.nf-lang[lang="en"]')).toBeHidden()
})

test('la 404 sigue el idioma del navegador', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'de-DE' })
  const page = await context.newPage()
  await page.goto('/404.html')
  await expect(page.locator('html')).toHaveAttribute('lang', 'de')
  await expect(page.getByRole('heading', { name: 'Diese Seite haben wir nicht gefunden' })).toBeVisible()
  await expect(page.locator('.nf-lang[lang="es"]')).toBeHidden()
  await context.close()
})

test('una sección que no existe en /app avisa y muestra el inicio', async ({ page }) => {
  await page.goto('/app/#/no-existe')
  await expect(page.getByText('Esa sección no existe. Te mostramos el inicio.')).toBeVisible()
  await expect(page).toHaveURL(/\/app\/$/)
})
