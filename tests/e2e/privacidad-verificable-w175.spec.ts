// Privacidad verificable (W-175): «Probar sin conexión» descarga las herramientas, pide quitar la red y
// confirma cuando el resultado sale sin conexión. Y la página que enseña a comprobarlo.
import { expect, makePdf, test, upload } from './helpers'

// Sin red, el navegador informa las peticiones fallidas como errores: aquí se esperan.
test.use({ allowConsoleErrors: true })

const pdf = (name: string) => ({ name, mimeType: 'application/pdf', buffer: makePdf(1) })

test('Unir PDF funciona sin conexión y lo confirma', async ({ page, context }) => {
  // Visita en frío: la herramienta todavía no usó pdf-lib (se descarga al procesar, W-169).
  await page.goto('/unir-pdf')
  const box = page.getByTestId('offline-test')
  await box.getByRole('button', { name: 'Probar sin conexión' }).click()
  await expect(box.getByText(/^Lista\. Ahora activa el modo avión/)).toBeVisible({ timeout: 60_000 })

  await context.setOffline(true)
  await expect(box.getByText('Estás sin conexión. Elige tu archivo y úsala como siempre.')).toBeVisible()
  await upload(page, [pdf('a.pdf'), pdf('b.pdf')])
  await page.getByRole('button', { name: 'Unir 2 PDFs' }).click()
  await expect(box.getByText('Hecho sin conexión: tu archivo nunca salió de este equipo.')).toBeVisible({ timeout: 30_000 })
  await context.setOffline(false)
})

test('volver a conectarse antes de usarla deja la prueba en espera', async ({ page, context }) => {
  await page.goto('/unir-pdf')
  const box = page.getByTestId('offline-test')
  await box.getByRole('button', { name: 'Probar sin conexión' }).click()
  await expect(box.getByText(/^Lista\./)).toBeVisible({ timeout: 60_000 })
  await context.setOffline(true)
  await expect(box.getByText(/^Estás sin conexión/)).toBeVisible()
  await context.setOffline(false)
  await expect(box.getByText(/^Lista\./)).toBeVisible()
})

test('«Cómo comprobarlo» lleva a la página que lo explica, en el idioma de la herramienta @movil', async ({ page }) => {
  await page.goto('/en/merge-pdf')
  await page.getByTestId('offline-test').getByRole('link', { name: 'How to check' }).click()
  await expect(page).toHaveURL(/\/en\/verify-privacy(\.html)?$/)
  await expect(page.getByRole('heading', { level: 1, name: "Check for yourself that your files aren't uploaded" })).toBeVisible()
  await expect(page.locator('code', { hasText: 'method:POST' })).toBeVisible()

  await page.goto('/comprobar-privacidad')
  await expect(page.getByRole('heading', { name: 'Prueba 1: sin conexión (la más fácil)' })).toBeVisible()
  await page.locator('main').getByRole('link', { name: 'política de privacidad' }).click()
  await expect(page).toHaveURL(/\/privacidad/)
})

test('Ajustes de la app enlaza a la página', async ({ page }) => {
  await page.goto('/app/')
  await page.getByRole('button', { name: 'Idioma y apariencia' }).first().click()
  await expect(page.getByRole('dialog', { name: 'Ajustes' }).getByRole('link', { name: 'Cómo comprobarlo' })).toHaveAttribute('href', /\/comprobar-privacidad/)
})
