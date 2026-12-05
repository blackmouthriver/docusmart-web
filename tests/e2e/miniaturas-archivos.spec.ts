// W-163: miniatura de cada archivo en su fila y «Ver N más» / «Ver menos» en la vista previa de varios archivos.
import { expect, makePdf, test, upload } from './helpers'

test('Unir PDF muestra la miniatura de cada archivo y deja ver los que no caben', async ({ page }) => {
  await page.goto('/app/#/pdf/unir')
  const files = Array.from({ length: 13 }, (_, i) => ({ name: `doc-${String(i + 1).padStart(2, '0')}.pdf`, mimeType: 'application/pdf', buffer: makePdf(1) }))
  await upload(page, files)
  await expect(page.locator('.file-item')).toHaveCount(13)
  // La primera fila (a la vista) cambia el ícono por la miniatura de su primera página.
  await expect(page.locator('.file-item').first().locator('.file-thumb img')).toBeVisible({ timeout: 20_000 })

  const tiles = page.locator('.file-tiles li')
  await expect(tiles).toHaveCount(12)
  const more = page.getByRole('button', { name: 'Ver 1 más' })
  await expect(more).toHaveAttribute('aria-expanded', 'false')
  await more.click()
  await expect(tiles).toHaveCount(13)
  const less = page.getByRole('button', { name: 'Ver menos' })
  await expect(less).toHaveAttribute('aria-expanded', 'true')
  // Con el teclado: Safari en Mac no le da el foco a un botón al hacerle clic, y lo que se comprueba es que quien
  // navega con teclado no lo pierde al cambiar el botón.
  await less.focus()
  await page.keyboard.press('Enter')
  await expect(tiles).toHaveCount(12)
  await expect(page.getByRole('button', { name: 'Ver 1 más' })).toBeFocused()
})
