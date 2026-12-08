// Acabados de interfaz de la auditoría del 2026-12-05 (W-168).
import { Buffer } from 'node:buffer'
import { expect, test, upload } from './helpers'

/** PNG de 1×1 (69 B): no hay forma de hacerlo más liviano. */
const TINY_PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR42mM4IScHAAK2AQUKW6YGAAAAAElFTkSuQmCC', 'base64')

test.describe('aviso de cookies', () => {
  test.use({ presetConsent: 'none' })

  test('en la primera visita ningún botón recibe el foco; al reabrirlo, el foco va al aviso', async ({ page }) => {
    await page.goto('/unir-pdf')
    const banner = page.locator('.ds-consent')
    await expect(banner).toBeVisible()
    // Aceptar no queda a un solo Enter de distancia.
    expect(await page.evaluate(() => !!document.activeElement?.closest('.ds-consent'))).toBe(false)
    await banner.getByRole('button').first().click()
    await expect(banner).toHaveCount(0)

    await page.locator('[data-consent-open]').first().click()
    await expect(page.locator('.ds-consent')).toBeFocused()
  })
})

test('«Saltar al contenido» es la primera parada del teclado y lleva a la herramienta', async ({ page, browserName }) => {
  await page.goto('/unir-pdf')
  // Safari en Mac solo se detiene en los enlaces con Opción+Tab (con Tab solo pasa por los campos de formulario).
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab')
  const skip = page.getByRole('link', { name: 'Saltar al contenido' })
  await expect(skip).toBeFocused()
  await expect(skip).toBeInViewport()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#tool$/)
})

test('Comprimir imagen avisa cuando la imagen ya estaba optimizada (sin "0 % menos")', async ({ page }) => {
  await page.goto('/comprimir-imagen')
  await upload(page, [{ name: 'icono.png', mimeType: 'image/png', buffer: TINY_PNG }])
  await page.locator('#tool').getByRole('button', { name: 'Comprimir', exact: true }).click()
  await expect(page.getByText('Esta imagen ya estaba optimizada: no se pudo reducir más.')).toBeVisible({ timeout: 30_000 })
  await expect(page.getByText(/0 % menos/)).toHaveCount(0)
})

test('Crear código QR: la descarga principal dice PNG y va antes que los otros formatos', async ({ page }) => {
  await page.goto('/app/#/qr/crear')
  await page.getByRole('radio', { name: 'WhatsApp' }).click()
  await page.getByLabel('Teléfono').fill('300 123 4567')
  await page.getByRole('button', { name: 'Crear QR' }).click()
  const png = page.getByRole('button', { name: 'Descargar PNG', exact: true })
  const svg = page.getByRole('button', { name: 'Descargar SVG', exact: true })
  await expect(png).toBeVisible()
  const [a, b] = [await png.boundingBox(), await svg.boundingBox()]
  expect(a!.y).toBeLessThan(b!.y)
})
