// «Borrar todos mis datos de este navegador» (W-174): en un computador compartido, Ajustes deja el
// navegador limpio (hoja de vida, cobros, firma, QR con claves Wi-Fi, notas y Estudio) y conserva
// solo el idioma, la apariencia y la elección de cookies.
import { expect, test } from './helpers'

const PERSONAL = ['ds-cv-autosave-v1', 'ds-billing-clients', 'ds-signature-v1', 'ds-qr-history', 'ds-notes', 'ds-study-history']

test('Ajustes borra los datos personales del navegador, con confirmación @movil', async ({ page }) => {
  await page.goto('/app/')
  await page.evaluate(async (keys) => {
    for (const k of keys) localStorage.setItem(k, '{"dato":"privado"}')
    localStorage.setItem('ds-appearance', '{"theme":"dark"}')
    await new Promise<void>((resolve, reject) => {
      const req = indexedDB.open('docusmart-study', 2)
      req.onupgradeneeded = () => req.result.createObjectStore('files')
      req.onsuccess = () => {
        req.result.close()
        resolve()
      }
      req.onerror = () => reject(req.error)
    })
  }, PERSONAL)

  await page.getByRole('button', { name: 'Idioma y apariencia' }).first().click()
  const panel = page.getByRole('dialog', { name: 'Ajustes' })
  await expect(panel.getByText('¿Usas un computador compartido o público?')).toBeVisible()

  // Cancelar no borra nada.
  await panel.getByRole('button', { name: 'Borrar todos mis datos de este navegador' }).click()
  await expect(panel.getByText(/¿Borrar todo\? .*No se puede deshacer/)).toBeVisible()
  await panel.getByRole('button', { name: 'Cancelar' }).click()
  expect(await page.evaluate(() => localStorage.getItem('ds-notes'))).not.toBeNull()

  // Confirmar borra, recarga y vuelve a abrir Ajustes con el «Listo».
  await panel.getByRole('button', { name: 'Borrar todos mis datos de este navegador' }).click()
  await panel.getByRole('button', { name: 'Sí, borrar todo' }).click()
  await expect(page.getByRole('dialog', { name: 'Ajustes' }).getByText('Listo: se borraron tus datos de este navegador.')).toBeInViewport()

  const left = await page.evaluate(async () => ({
    keys: Object.keys(localStorage),
    dbs: typeof indexedDB.databases === 'function' ? (await indexedDB.databases()).map((d) => d.name) : [],
  }))
  for (const k of PERSONAL) expect(left.keys).not.toContain(k)
  expect(left.keys).toContain('ds-appearance')
  expect(left.dbs).not.toContain('docusmart-study')

  // El «Listo» sale una sola vez.
  await page.reload()
  await expect(page.getByText('Listo: se borraron tus datos de este navegador.')).toHaveCount(0)
})
