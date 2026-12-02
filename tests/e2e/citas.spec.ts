// Citas en APA 7 e IEEE (W-134): se arman a partir de los datos, se juntan en una lista y se descargan.
import { readFile } from 'node:fs/promises'
import { expect, test } from './helpers'

test('un libro y un artículo en APA 7 e IEEE, lista ordenada y TXT @movil', async ({ page }) => {
  await page.goto('/app/#/estudio/citas')
  const card = page.locator('.card', { has: page.getByRole('heading', { name: 'Citas', level: 3 }) })
  await expect(card.getByText('Escribe al menos el título', { exact: false })).toBeVisible()

  // Libro.
  await card.getByLabel('Autores').fill('García Márquez, Gabriel')
  await card.getByLabel('Título').fill('Cien años de soledad')
  await card.getByLabel('Año').fill('1967')
  await card.getByLabel('Editorial').fill('Editorial Sudamericana')
  await expect(card.locator('.cite-row').first()).toContainText('García Márquez, G. (1967). Cien años de soledad. Editorial Sudamericana.')
  await expect(card.locator('.cite-row').first().locator('i')).toHaveText('Cien años de soledad')
  await expect(card.locator('.cite-row').nth(1)).toContainText('[1] G. García Márquez, Cien años de soledad. Editorial Sudamericana, 1967.')
  await card.getByRole('button', { name: 'Agregar a la lista' }).click()

  // Artículo.
  await card.getByRole('button', { name: 'Artículo' }).click()
  await card.getByLabel('Autores').fill('Alba, Ana\nZapata, Luis')
  await card.getByLabel('Título').fill('Aprender con tarjetas')
  await card.getByLabel('Año').fill('2021')
  await card.getByLabel('Revista').fill('Revista de Educación')
  await card.getByLabel('Volumen').fill('12')
  await card.getByLabel('Número').fill('3')
  await card.getByLabel('Páginas').fill('45-60')
  await expect(card.locator('.cite-row').first()).toContainText('Alba, A., y Zapata, L. (2021). Aprender con tarjetas. Revista de Educación, 12(3), 45–60.')
  await card.getByRole('button', { name: 'Agregar a la lista' }).click()

  // La lista: APA en orden alfabético; IEEE en el orden en que se agregaron.
  const list = card.locator('.cite-list')
  await expect(list.getByText('Lista de referencias (2)')).toBeVisible()
  await expect(list.locator('li').first()).toContainText('Alba, A.')
  await list.getByRole('button', { name: 'IEEE' }).click()
  await expect(list.locator('li').first()).toContainText('[1] G. García Márquez')
  const wait = page.waitForEvent('download')
  await list.getByRole('button', { name: 'Descargar TXT' }).click()
  const file = await wait
  expect(file.suggestedFilename()).toBe('referencias-ieee.txt')
  const text = (await readFile((await file.path())!)).toString('utf-8')
  expect(text).toContain('[2] A. Alba and L. Zapata, “Aprender con tarjetas,” Revista de Educación, vol. 12, no. 3, pp. 45–60, 2021.')
  await list.getByRole('button', { name: 'Vaciar' }).click()
  await expect(card.locator('.cite-list')).toHaveCount(0)
})
