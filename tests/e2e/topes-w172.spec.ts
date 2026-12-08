// Topes de entrada (W-172): una "ZIP bomba" disfrazada de Word o una imagen gigante ya no cierran la
// pestaña: se cortan antes de reservar memoria, con un mensaje claro.
import { Buffer } from 'node:buffer'
import { strToU8, zipSync } from 'fflate'
import { expect, test } from './helpers'

const TOO_BIG = 'Este archivo es demasiado grande para abrirlo en el navegador, o está dañado.'
const DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'

/** Un .docx de pocos bytes cuyo document.xml dice medir 2 GB (lo que hace una ZIP bomba). */
function bombDocx(): Buffer {
  const zip = zipSync({ 'word/document.xml': strToU8('<w:document/>') })
  const view = new DataView(zip.buffer)
  for (let i = 0; i + 4 <= zip.length; i++) {
    const sig = view.getUint32(i, true)
    if (sig === 0x04034b50) view.setUint32(i + 22, 0x7fffffff, true) // cabecera local
    if (sig === 0x02014b50) view.setUint32(i + 24, 0x7fffffff, true) // directorio central
  }
  return Buffer.from(zip)
}

/** Solo la cabecera de un PNG de 60.000 × 60.000 px (3.600 Mpx). */
function giantPng(): Buffer {
  const b = Buffer.alloc(256)
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13]).copy(b)
  b.write('IHDR', 12, 'ascii')
  b.writeUInt32BE(60000, 16)
  b.writeUInt32BE(60000, 20)
  return b
}

test('Word a PDF: una ZIP bomba se corta con un mensaje claro, sin cerrar la pestaña', async ({ page }) => {
  await page.goto('/word-a-pdf')
  const tool = page.locator('#tool')
  await tool.locator('input[type=file]').first().setInputFiles({ name: 'bomba.docx', mimeType: DOCX, buffer: bombDocx() })
  await tool.getByRole('button', { name: 'Convertir', exact: true }).click()
  await expect(tool.getByText(TOO_BIG)).toBeVisible()
})

test('Quitar metadatos: la misma ZIP bomba se corta al leer el archivo', async ({ page }) => {
  await page.goto('/quitar-metadatos')
  const tool = page.locator('#tool')
  await tool.locator('input[type=file]').first().setInputFiles({ name: 'bomba.docx', mimeType: DOCX, buffer: bombDocx() })
  await expect(tool.getByText(TOO_BIG)).toBeVisible()
})

test('una imagen de 60.000 × 60.000 px se rechaza al elegirla, antes de decodificarla', async ({ page }) => {
  await page.goto('/comprimir-imagen')
  const tool = page.locator('#tool')
  await tool.locator('input[type=file]').first().setInputFiles({ name: 'gigante.png', mimeType: 'image/png', buffer: giantPng() })
  await expect(tool.getByText(/gigante\.png: La imagen tiene demasiados píxeles/)).toBeVisible()
  await expect(tool.getByRole('button', { name: 'Comprimir', exact: true })).toBeDisabled()
})
