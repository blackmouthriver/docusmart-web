// Tarjetas de repaso y cuestionarios del Modo Estudio (W-134): crear desde un texto, repasar y cuestionario.
import { expect, test } from './helpers'

const APUNTES = [
  'Fotosíntesis: proceso por el que las plantas convierten la luz en energía química.',
  'La mitocondria es el orgánulo que produce la energía de la célula.',
  'El núcleo es la parte de la célula que guarda el material genético.',
  'Ósmosis: paso del agua a través de una membrana semipermeable.',
  'La Revolución Francesa comenzó en 1789 y cambió la historia política de Europa.',
].join('\n')

test('crear un mazo desde apuntes, repasarlo y hacer el cuestionario @movil', async ({ page }) => {
  await page.goto('/app/#/estudio/tarjetas')
  const cards = page.locator('.card', { has: page.getByRole('heading', { name: 'Tarjetas', level: 3 }) })
  await expect(cards.getByText('Todavía no tienes mazos', { exact: false })).toBeVisible()

  // Crear desde un texto: sugiere tarjetas que se pueden revisar antes de guardar.
  await cards.getByRole('button', { name: 'Crear desde un texto' }).click()
  await cards.getByPlaceholder('Por ejemplo: Biología, tema 3').fill('Biología')
  await cards.getByPlaceholder('Pega aquí tus apuntes', { exact: false }).fill(APUNTES)
  await cards.getByRole('button', { name: 'Sugerir tarjetas' }).click()
  await expect(cards.getByText('5 tarjetas sugeridas', { exact: false })).toBeVisible()
  await expect(cards.getByRole('textbox', { name: 'Pregunta' }).first()).toHaveValue('¿Qué es Fotosíntesis?')
  // Una se quita antes de guardar.
  await cards.getByRole('checkbox').last().uncheck()
  await cards.getByRole('button', { name: 'Guardar mazo' }).click()
  await expect(cards.getByText('4 tarjetas · 4 para repasar hoy')).toBeVisible()

  // Repaso: «Bien» la manda a mañana; «Otra vez» la deja en la sesión.
  await cards.getByRole('button', { name: 'Repasar' }).click()
  await expect(cards.getByText('Quedan 4')).toBeVisible()
  await cards.getByRole('button', { name: 'Mostrar respuesta' }).click()
  await cards.getByRole('button', { name: 'Bien' }).click()
  await expect(cards.getByText('Quedan 3')).toBeVisible()
  await cards.getByRole('button', { name: 'Mostrar respuesta' }).click()
  await cards.getByRole('button', { name: 'Otra vez' }).click()
  await expect(cards.getByText('Quedan 3')).toBeVisible()
  for (let i = 0; i < 3; i++) {
    await cards.getByRole('button', { name: 'Mostrar respuesta' }).click()
    await cards.getByRole('button', { name: 'Fácil' }).click()
  }
  await expect(cards.getByText('¡Listo por hoy!', { exact: false })).toBeVisible()

  // Se guarda: al recargar, el mazo sigue con su avance.
  await page.reload()
  const after = page.locator('.card', { has: page.getByRole('heading', { name: 'Tarjetas', level: 3 }) })
  await after.getByRole('button', { name: /Biología/ }).click()
  await expect(after.getByText('4 tarjetas', { exact: false })).toBeVisible()

  // Cuestionario: 4 opciones, y al responder dice si estuvo bien.
  await after.getByRole('button', { name: 'Cuestionario' }).click()
  await expect(after.getByText('Pregunta 1 de 4')).toBeVisible()
  await expect(after.locator('.quiz-option')).toHaveCount(4)
  await after.locator('.quiz-option').first().click()
  await expect(after.getByText(/¡Correcto!|La respuesta era:/)).toBeVisible()
  for (let i = 0; i < 3; i++) {
    await after.getByRole('button', { name: 'Siguiente' }).click()
    await after.locator('.quiz-option').first().click()
  }
  await after.getByRole('button', { name: 'Siguiente' }).click()
  await expect(after.getByText(/Acertaste \d de 4/)).toBeVisible()
})
